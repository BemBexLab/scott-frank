import { spawn } from "node:child_process";

import { chromium } from "@playwright/test";

const providedUrl = process.env.PLAYWRIGHT_URL;
const url = providedUrl || "http://127.0.0.1:3100";
const topTolerancePx = 2;
const sampleCount = 520;
const sampleIntervalMs = 50;

async function waitForServer() {
  const deadline = Date.now() + 30000;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { method: "HEAD" });

      if (response.ok) {
        return;
      }
    } catch {
      await new Promise((resolve) => {
        setTimeout(resolve, 500);
      });
    }
  }

  throw new Error(`Timed out waiting for ${url}`);
}

async function startServer() {
  if (providedUrl) {
    return null;
  }

  const server = spawn("npm.cmd run start -- --hostname 127.0.0.1 --port 3100", {
    cwd: process.cwd(),
    shell: true,
    stdio: "ignore",
    windowsHide: true,
  });

  await waitForServer();
  return server;
}

async function main() {
  const server = await startServer();
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage({ viewport: { width: 1365, height: 768 } });
    await page.goto(url, { waitUntil: "networkidle" });

  const violations = [];
  const topPops = [];
  let capturedTopPop = false;

  for (let sample = 0; sample < sampleCount; sample += 1) {
    const states = await page.evaluate((tolerance) => {
      return [...document.querySelectorAll("[data-bubble-track]")].map((track, index) => {
        const bubble = track.querySelector("[data-bubble]");
        const core = track.querySelector("[data-bubble-core]");
        const burst = track.querySelector("[data-bubble-burst]");
        const bubbleRect = bubble.getBoundingClientRect();
        const trackOpacity = Number.parseFloat(getComputedStyle(track).opacity || "0");
        const coreStyles = getComputedStyle(core);
        const coreOpacity = Number.parseFloat(coreStyles.opacity || "0");
        const burstOpacity = Number.parseFloat(getComputedStyle(burst).opacity || "0");
        const isBursting = burstOpacity > 0.05;
        const isPopping = trackOpacity > 0.05 && (isBursting || coreOpacity < 0.96);

        return {
          index,
          top: bubbleRect.top,
          trackOpacity,
          coreOpacity,
          burstOpacity,
          isBursting,
          isPopping,
          isTopPop: isPopping && bubbleRect.top <= tolerance,
          isViolation: isPopping && bubbleRect.top > tolerance,
        };
      });
    }, topTolerancePx);

    for (const state of states) {
      if (state.isViolation) {
        violations.push({ sample, ...state });
      }

      if (state.isTopPop) {
        topPops.push({ sample, ...state });
      }
    }

    if (!capturedTopPop && states.some((state) => state.isTopPop)) {
      await page.screenshot({ path: "playwright-bubble-top-pop.png", fullPage: false });
      capturedTopPop = true;
    }

    if (violations.length > 0) {
      break;
    }

    await page.waitForTimeout(sampleIntervalMs);
  }

  await page.screenshot({ path: "playwright-bubble-verification.png", fullPage: false });

  if (violations.length > 0) {
    throw new Error(`Bubble burst happened before reaching the top: ${JSON.stringify(violations[0])}`);
  }

  if (topPops.length === 0) {
    throw new Error("No bubble pop was observed at the top during verification.");
  }

  await page.reload({ waitUntil: "networkidle" });

  const clickTarget = await page.evaluate(() => {
    const candidates = [...document.querySelectorAll("[data-bubble-track]")]
      .map((track) => {
        const bubble = track.querySelector("[data-bubble]");
        const rect = bubble.getBoundingClientRect();
        const trackStyle = getComputedStyle(track);
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const topElement = document.elementFromPoint(x, y);
        return {
          index: Number(track.getAttribute("data-bubble-index")),
          x,
          y,
          top: rect.top,
          bottom: rect.bottom,
          opacity: Number.parseFloat(trackStyle.opacity || "0"),
          isClickableAtCenter: Boolean(topElement?.closest("[data-bubble]")),
        };
      })
      .filter(
        (candidate) =>
          candidate.opacity > 0.5 &&
          candidate.top > 80 &&
          candidate.bottom < window.innerHeight - 40 &&
          candidate.isClickableAtCenter,
      );

    return candidates[0] ?? null;
  });

  if (!clickTarget) {
    throw new Error("No visible mid-screen bubble was available for click verification.");
  }

  await page.mouse.click(clickTarget.x, clickTarget.y);
  await page.waitForTimeout(140);

  const clickPopState = await page.evaluate((clickedIndex) => {
    return [...document.querySelectorAll("[data-bubble-track]")].map((track) => {
      const burst = track.querySelector("[data-bubble-burst]");
      return {
        index: Number(track.getAttribute("data-bubble-index")),
        isClicked: Number(track.getAttribute("data-bubble-index")) === clickedIndex,
        isClickPopping: track.getAttribute("data-click-popping") === "true",
        burstOpacity: Number.parseFloat(getComputedStyle(burst).opacity || "0"),
      };
    });
  }, clickTarget.index);

  const clickedBubble = clickPopState.find((state) => state.isClicked);
  const otherClickedBubbles = clickPopState.filter((state) => !state.isClicked && state.isClickPopping);

  if (!clickedBubble?.isClickPopping || clickedBubble.burstOpacity <= 0.05) {
    throw new Error(`Clicked bubble did not start its pop animation: ${JSON.stringify(clickedBubble)}`);
  }

  if (otherClickedBubbles.length > 0) {
    throw new Error(`A non-clicked bubble entered the clicked-pop state: ${JSON.stringify(otherClickedBubbles[0])}`);
  }

  await page.waitForTimeout(520);

  const hiddenState = await page.evaluate((clickedIndex) => {
    const track = document.querySelector(`[data-bubble-track][data-bubble-index="${clickedIndex}"]`);
    const styles = getComputedStyle(track);

    return {
      opacity: Number.parseFloat(styles.opacity || "0"),
      visibility: styles.visibility,
      isClickPopping: track.getAttribute("data-click-popping") === "true",
    };
  }, clickTarget.index);

  if (hiddenState.opacity > 0.05 || hiddenState.visibility !== "hidden" || hiddenState.isClickPopping) {
    throw new Error(`Clicked bubble did not disappear after popping: ${JSON.stringify(hiddenState)}`);
  }

  await page.screenshot({ path: "playwright-bubble-click-pop.png", fullPage: false });

  console.log(
    `Verified ${topPops.length} top-edge pop frame(s), no off-top automatic bursts, and one scoped click pop.`,
  );
  } finally {
    await browser.close();
    server?.kill();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

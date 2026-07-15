"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import styles from "./LandingPage.module.css";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";

const bubbles = [
  {
    left: "4vw",
    size: "3.25rem",
    duration: "16s",
    delay: "-14s",
    drift: "2vw",
    sway: "1.2vw",
    opacity: "0.9",
  },
  {
    left: "8vw",
    size: "5rem",
    duration: "19s",
    delay: "-4s",
    drift: "-2vw",
    sway: "1vw",
    opacity: "0.78",
  },
  {
    left: "14vw",
    size: "2.4rem",
    duration: "13s",
    delay: "-10s",
    drift: "1.6vw",
    sway: "0.8vw",
    opacity: "0.88",
  },
  {
    left: "14vw",
    size: "2.25rem",
    duration: "15s",
    delay: "-2s",
    drift: "-1vw",
    sway: "0.75vw",
    opacity: "0.82",
  },
  {
    left: "19vw",
    size: "2.6rem",
    duration: "14s",
    delay: "-8s",
    drift: "1.2vw",
    sway: "0.9vw",
    opacity: "0.75",
  },
  {
    left: "28vw",
    size: "4rem",
    duration: "18s",
    delay: "-11s",
    drift: "-2.5vw",
    sway: "1.4vw",
    opacity: "0.76",
  },
  {
    left: "31vw",
    size: "2.15rem",
    duration: "12s",
    delay: "-5s",
    drift: "1.5vw",
    sway: "0.7vw",
    opacity: "0.86",
  },
  {
    left: "35vw",
    size: "3.8rem",
    duration: "16s",
    delay: "-1s",
    drift: "-1vw",
    sway: "1vw",
    opacity: "0.8",
  },
  {
    left: "38vw",
    size: "2.9rem",
    duration: "14s",
    delay: "-9s",
    drift: "1.8vw",
    sway: "0.9vw",
    opacity: "0.84",
  },
  {
    left: "40vw",
    size: "5.4rem",
    duration: "18s",
    delay: "-15s",
    drift: "-1.5vw",
    sway: "1.2vw",
    opacity: "0.7",
  },
  {
    left: "42vw",
    size: "2.2rem",
    duration: "12s",
    delay: "-6s",
    drift: "1vw",
    sway: "0.6vw",
    opacity: "0.86",
  },
  {
    left: "47vw",
    size: "2rem",
    duration: "13s",
    delay: "-3s",
    drift: "-1.8vw",
    sway: "0.7vw",
    opacity: "0.82",
  },
  {
    left: "50vw",
    size: "4.2rem",
    duration: "17s",
    delay: "-7s",
    drift: "2vw",
    sway: "1.2vw",
    opacity: "0.8",
  },
  {
    left: "53vw",
    size: "1.3rem",
    duration: "10s",
    delay: "-12s",
    drift: "-0.8vw",
    sway: "0.4vw",
    opacity: "0.8",
  },
  {
    left: "56vw",
    size: "1.8rem",
    duration: "11s",
    delay: "-6s",
    drift: "1vw",
    sway: "0.55vw",
    opacity: "0.86",
  },
  {
    left: "62vw",
    size: "3.6rem",
    duration: "15s",
    delay: "-2s",
    drift: "-2vw",
    sway: "1vw",
    opacity: "0.8",
  },
  {
    left: "67vw",
    size: "2.8rem",
    duration: "14s",
    delay: "-9s",
    drift: "1.2vw",
    sway: "0.85vw",
    opacity: "0.82",
  },
  {
    left: "74vw",
    size: "1.4rem",
    duration: "11s",
    delay: "-5s",
    drift: "-0.9vw",
    sway: "0.4vw",
    opacity: "0.8",
  },
  {
    left: "86vw",
    size: "2.8rem",
    duration: "16s",
    delay: "-1s",
    drift: "-1.4vw",
    sway: "0.9vw",
    opacity: "0.85",
  },
  {
    left: "88vw",
    size: "2.7rem",
    duration: "15s",
    delay: "-10s",
    drift: "1.5vw",
    sway: "0.85vw",
    opacity: "0.8",
  },
  {
    left: "92vw",
    size: "2rem",
    duration: "12s",
    delay: "-7s",
    drift: "-1vw",
    sway: "0.55vw",
    opacity: "0.78",
  },
];

const LandingPage = () => {
  const [poppingBubbles, setPoppingBubbles] = useState<Set<number>>(
    () => new Set(),
  );
  const [hiddenBubbles, setHiddenBubbles] = useState<Set<number>>(
    () => new Set(),
  );
  const [respawnCounts, setRespawnCounts] = useState<Record<number, number>>(
    {},
  );
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const popAudioBufferRef = useRef<AudioBuffer | null>(null);
  const popAudioDecodeRef = useRef<Promise<AudioBuffer | null> | null>(null);
  const soundUnlockedRef = useRef(false);
  const topSoundStateRef = useRef<Set<number>>(new Set());

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") {
      return null;
    }

    if (!audioContextRef.current) {
      const AudioContextConstructor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      if (!AudioContextConstructor) {
        return null;
      }

      audioContextRef.current = new AudioContextConstructor({
        latencyHint: "interactive",
      });
    }

    return audioContextRef.current;
  }, []);

  const loadPopAudioBuffer = useCallback(() => {
    if (popAudioBufferRef.current) {
      return Promise.resolve(popAudioBufferRef.current);
    }

    if (popAudioDecodeRef.current) {
      return popAudioDecodeRef.current;
    }

    const audioContext = getAudioContext();

    if (!audioContext) {
      return Promise.resolve(null);
    }

    popAudioDecodeRef.current = fetch("/audiomass-output.mp3")
      .then((response) => response.arrayBuffer())
      .then((arrayBuffer) => audioContext.decodeAudioData(arrayBuffer))
      .then((audioBuffer) => {
        popAudioBufferRef.current = audioBuffer;
        return audioBuffer;
      })
      .catch(() => null);

    return popAudioDecodeRef.current;
  }, [getAudioContext]);

  const unlockBubbleAudio = useCallback(() => {
    soundUnlockedRef.current = true;
    const audioContext = getAudioContext();

    if (audioContext) {
      void audioContext.resume();
      void loadPopAudioBuffer();
    }

    return true;
  }, [getAudioContext, loadPopAudioBuffer]);

  const playBubblePopSound = useCallback(() => {
    unlockBubbleAudio();
    const audioContext = getAudioContext();
    const audioBuffer = popAudioBufferRef.current;

    if (audioContext && audioBuffer) {
      const source = audioContext.createBufferSource();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;

      source.buffer = audioBuffer;
      gain.gain.setValueAtTime(1, now);
      source.connect(gain);
      gain.connect(audioContext.destination);
      source.start(now);
      return;
    }

    const audio = new Audio("/audiomass-output.mp3");
    audio.preload = "auto";
    audio.play().catch(() => {
      // Browsers may still block sound until the first trusted user gesture.
    });
  }, [getAudioContext, unlockBubbleAudio]);

  useEffect(() => {
    void loadPopAudioBuffer();
  }, [loadPopAudioBuffer]);

  useEffect(() => {
    const timers = timersRef.current;

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    let animationFrameId = 0;

    const detectTopPops = () => {
      if (soundUnlockedRef.current) {
        document
          .querySelectorAll<HTMLElement>("[data-bubble-track]")
          .forEach((track) => {
            const index = Number(track.dataset.bubbleIndex);
            const bubble = track.querySelector<HTMLElement>("[data-bubble]");

            if (!bubble || track.dataset.clickPopping === "true") {
              topSoundStateRef.current.delete(index);
              return;
            }

            const trackStyles = getComputedStyle(track);
            const trackVisible =
              trackStyles.visibility !== "hidden" &&
              Number.parseFloat(trackStyles.opacity || "0") > 0.05;
            const isAtTop =
              trackVisible && bubble.getBoundingClientRect().top <= 2;

            if (isAtTop && !topSoundStateRef.current.has(index)) {
              playBubblePopSound();
              topSoundStateRef.current.add(index);
            }

            if (!isAtTop) {
              topSoundStateRef.current.delete(index);
            }
          });
      }

      animationFrameId = requestAnimationFrame(detectTopPops);
    };

    animationFrameId = requestAnimationFrame(detectTopPops);

    return () => cancelAnimationFrame(animationFrameId);
  }, [playBubblePopSound]);

  const scheduleTimer = (callback: () => void, delay: number) => {
    const timer = setTimeout(callback, delay);
    timersRef.current.push(timer);
  };

  const handleBubblePop = (index: number) => {
    if (poppingBubbles.has(index) || hiddenBubbles.has(index)) {
      return;
    }

    playBubblePopSound();
    setPoppingBubbles((current) => new Set(current).add(index));

    scheduleTimer(() => {
      setPoppingBubbles((current) => {
        const next = new Set(current);
        next.delete(index);
        return next;
      });
      setHiddenBubbles((current) => new Set(current).add(index));
    }, 480);

    scheduleTimer(() => {
      setRespawnCounts((current) => ({
        ...current,
        [index]: (current[index] ?? 0) + 1,
      }));
      setHiddenBubbles((current) => {
        const next = new Set(current);
        next.delete(index);
        return next;
      });
    }, 1200);
  };

  return (
    <section className={styles.hero} onPointerDownCapture={unlockBubbleAudio}>
      <div className={styles.bubbleField}>
        {bubbles.map((bubble, index) => {
          const hasRespawned = (respawnCounts[index] ?? 0) > 0;
          const bubbleStyle = {
            "--left": bubble.left,
            "--size": bubble.size,
            "--duration": bubble.duration,
            "--delay": hasRespawned ? "0s" : bubble.delay,
            "--drift": bubble.drift,
            "--sway": bubble.sway,
            "--opacity": bubble.opacity,
          } as CSSProperties;
          const isPopping = poppingBubbles.has(index);
          const isHidden = hiddenBubbles.has(index);

          return (
            <div
              key={`${bubble.left}-${index}-${respawnCounts[index] ?? 0}`}
              className={[
                styles.bubbleTrack,
                isPopping ? styles.clickedPop : "",
                isHidden ? styles.clickedHidden : "",
              ].join(" ")}
              data-bubble-track
              data-bubble-index={index}
              data-click-popping={isPopping ? "true" : "false"}
              style={bubbleStyle}
            >
              <button
                type="button"
                className={styles.bubbleButton}
                data-bubble
                onPointerDown={() => handleBubblePop(index)}
                aria-label="Pop bubble"
              >
                <span className={styles.bubbleCore} data-bubble-core />
                <span className={styles.bubbleBurst} data-bubble-burst />
              </button>
            </div>
          );
        })}
      </div>

      <div className={styles.content}>
        {/* <p
          className='m-0 text-[clamp(3.5rem,18vw,5rem)] leading-[0.92] text-white [text-shadow:0_6px_22px_rgba(3,22,41,0.22)] sm:text-[clamp(4rem,8vw,7rem)]'
          style={{
            fontFamily:
              '"Snell Roundhand", "Apple Chancery", "URW Chancery L", "Lucida Calligraphy", cursive',
          }}
        >
          Scott Frank
        </p> */}
        <motion.div
          className="mx-auto w-fit"
          animate={{ y: [0, -18, 0] }}
          transition={{
            duration: 3.2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <motion.div
            animate={{ rotate: [0, 3, 0] }}
            transition={{
              duration: 3.2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "100% 50%" }}
          >
            <Image
              src="/logo-white.webp"
              width={500}
              height={500}
              alt="Picture of the author"
              className="mx-auto"
            />
          </motion.div>
        </motion.div>
        <h1 className="fredoka mt-3 text-[clamp(2rem,10vw,3rem)] font-medium leading-[1.06] tracking-[-0.04em] text-white [text-shadow:0_4px_18px_rgba(2,20,35,0.16)]">
          Welcome to Kael&apos;s Adventure
        </h1>
        <p className="mt-4 nunito text-xl leading-[1.5] text-[#d7cab7] sm:mt-[1.4rem]">
          An ocean-sized story awaits you
        </p>

        <motion.div
          className="mt-9 inline-block w-full max-w-[21rem] sm:w-auto"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{
            duration: 2.4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Link
            href="/home"
            className="pointer-events-auto inline-flex w-full max-w-[21rem] items-center justify-center gap-[0.85rem] rounded-full bg-linear-to-b from-[#ff8256] to-[#ff6641] px-[1.6rem] py-[1.15rem] text-[clamp(1rem,1.6vw,1.45rem)] font-bold tracking-[-0.01em] text-white shadow-[0_20px_32px_rgba(255,109,70,0.22),0_8px_24px_rgba(255,146,88,0.18),inset_0_1px_0_rgba(255,255,255,0.35)] transition-[transform,box-shadow,filter] duration-180 ease-[ease] hover:-translate-y-0.5 hover:saturate-105 hover:shadow-[0_24px_34px_rgba(255,109,70,0.24),0_10px_24px_rgba(255,146,88,0.22),inset_0_1px_0_rgba(255,255,255,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/90 sm:w-auto"
          >
            <span
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#ff6a44] shadow-[0_2px_10px_rgba(255,255,255,0.3)] sm:h-[1.6rem] sm:w-[1.6rem]"
              aria-hidden="true"
            >
              <span className="ml-[0.12rem] h-0 w-0 border-y-[0.34rem] border-y-transparent border-l-[0.52rem] border-l-current" />
            </span>
            <span className="fredoka">Enter &amp; Play Music</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default LandingPage;

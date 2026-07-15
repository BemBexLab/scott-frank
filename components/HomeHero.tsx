"use client";

import styles from "@/components/LandingPage.module.css";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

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

const heroSlides = [
  "/images/hero-slider/slide-1.jpg",
  "/images/hero-slider/slide-2.jpg",
  "/images/hero-slider/slide-3.jpg",
  "/images/hero-slider/slide-4.jpg",
];

const headingLines = [
  [{ text: "An" }, { text: "ocean-sized" }],
  [{ text: "adventure" }, { text: "full" }],
  [{ text: "of" }, { text: "wonder" }, { text: "and" }],
  [{ text: "imagination." }],
];

const headingColors = [
  "#b9daf6",
  "#8bc0f0",
  "#8dbef0",
  "#8ebcef",
  "#f4d1a1",
  "#fff7ee",
  "#ffffff",
];

const HeadingLetter = ({
  char,
  index,
}: {
  char: string;
  index: number;
}) => {
  const lift = 6 + ((index * 7) % 12);
  const duration = 1.6 + ((index * 11) % 8) * 0.14;
  const delay = ((index * 17) % 19) * 0.06;
  const scaleBoost = 1 + ((index * 5) % 3) * 0.012;
  const tilt = -(3 + ((index * 13) % 5));
  const colorA = headingColors[index % headingColors.length];
  const colorB = headingColors[(index * 3 + 2) % headingColors.length];
  const colorC = headingColors[(index * 5 + 4) % headingColors.length];

  return (
    <motion.span
      initial={{ opacity: 1, y: 0, color: colorA }}
      animate={{
        y: [0, -Math.max(2, Math.round(lift * 0.22)), 0],
        rotate: [0, tilt, 0],
        scale: [1, scaleBoost, 1],
        color: [colorA, colorB, colorC, colorA],
      }}
      transition={{
        duration: duration + 2.2,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: 0,
        ease: "easeInOut",
      }}
      className="inline-block will-change-transform"
      style={{ transformOrigin: "0% 100%" }}
    >
      {char}
    </motion.span>
  );
};

export default function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [sectionHeight, setSectionHeight] = useState<number | null>(null);
  const [isBackgroundMusicPlaying, setIsBackgroundMusicPlaying] =
    useState(false);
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);
  let letterIndex = 0;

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

  const playBackgroundMusic = useCallback(async () => {
    const audioElement = backgroundAudioRef.current;

    if (!audioElement) {
      return false;
    }

    try {
      audioElement.volume = 0.45;
      audioElement.loop = true;
      await audioElement.play();
      setIsBackgroundMusicPlaying(true);
      return true;
    } catch {
      setIsBackgroundMusicPlaying(false);
      return false;
    }
  }, []);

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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    void playBackgroundMusic();
  }, [playBackgroundMusic]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const sectionElement = sectionRef.current;

    if (!sectionElement) {
      return;
    }

    const updateSectionHeight = () => {
      setSectionHeight(sectionElement.getBoundingClientRect().height);
    };

    updateSectionHeight();

    const resizeObserver = new ResizeObserver(updateSectionHeight);
    resizeObserver.observe(sectionElement);
    window.addEventListener("resize", updateSectionHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateSectionHeight);
    };
  }, []);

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
        const sectionTop =
          sectionRef.current?.getBoundingClientRect().top ?? 0;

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
              trackVisible &&
              bubble.getBoundingClientRect().top <= sectionTop + 2;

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

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[calc(100vh-82px)] overflow-hidden text-white"
      onPointerDownCapture={unlockBubbleAudio}
    >
      <audio
        ref={backgroundAudioRef}
        src="/audio/background-music.m4a"
        autoPlay
        loop
        preload="auto"
        className="hidden"
        onPlay={() => setIsBackgroundMusicPlaying(true)}
        onPause={() => setIsBackgroundMusicPlaying(false)}
      />

      <AnimatePresence mode="sync">
        <motion.div
          key={heroSlides[activeSlide]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroSlides[activeSlide]}
            alt="Underwater adventure background"
            fill
            priority={activeSlide === 0}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* <div className="absolute inset-0 bg-[#0a4472]/78" /> */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_28%,rgba(107,177,235,0.2),transparent_24%),radial-gradient(circle_at_76%_64%,rgba(255,255,255,0.06),transparent_18%),linear-gradient(180deg,rgba(10,64,109,0.2)_0%,rgba(5,36,67,0.45)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a2e59]/70 to-transparent" />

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
            ...(sectionHeight
              ? {
                  "--top-stop": `calc(-${sectionHeight}px - (var(--size) * 0.4))`,
                }
              : {}),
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

      <div className="pointer-events-none relative mx-auto flex min-h-[calc(100vh-82px)] w-full max-w-[1480px] flex-col justify-center gap-16 px-8 py-14 md:px-12 lg:flex-row lg:items-center lg:gap-8 lg:px-16">
        <div className="mx-auto w-full max-w-[660px] pt-2 lg:mx-0 lg:w-1/2">
          <h1 className="fredoka font-medium text-[clamp(3.1rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.045em] text-white drop-shadow-[0_10px_24px_rgba(6,29,55,0.34)]">
            {headingLines.map((line, lineIndex) => (
              <span key={`line-${lineIndex}`} className="block">
                {line.map((word, wordIndex) => (
                  <span
                    key={`${word.text}-${wordIndex}`}
                    className={`inline-block ${wordIndex > 0 ? "ml-[0.28em]" : ""}`}
                  >
                    {Array.from(word.text).map((letter, characterOffset) => {
                      const currentLetterIndex = letterIndex++;

                      return (
                        <HeadingLetter
                          key={`${word.text}-${characterOffset}`}
                          char={letter}
                          index={currentLetterIndex}
                        />
                      );
                    })}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="pointer-events-auto fredoka mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full bg-[#ff8350] px-8 text-lg font-black text-white shadow-[0_18px_30px_rgba(255,131,80,0.28)] transition-transform duration-200 hover:scale-[1.02]"
            >
              Buy Now
            </Link>

            <Link
              href="#"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full bg-[#76a8d8] px-8 text-lg font-black text-white shadow-[0_18px_30px_rgba(86,131,182,0.24)] transition-transform duration-200 hover:scale-[1.02]"
            >
              See Selected Illustrations
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center lg:w-1/2 lg:justify-center">
          <motion.div
            animate={{ y: [0, -16, 0], rotate: [-7, -4, -7] }}
            transition={{
              duration: 4.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="relative mr-0 w-[460px] drop-shadow-[0_28px_30px_rgba(5,27,53,0.4)] sm:w-[560px] lg:w-[760px]"
          >
            <Image
              src="/images/book-cover-floating-transparent.png"
              alt="Kael and the Whale book cover"
              width={920}
              height={920}
              priority
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        aria-label={isBackgroundMusicPlaying ? "Pause background music" : "Play background music"}
        onClick={() => {
          const audioElement = backgroundAudioRef.current;

          if (!audioElement) {
            return;
          }

          if (audioElement.paused) {
            void playBackgroundMusic();
            return;
          }

          audioElement.pause();
        }}
        className="absolute bottom-6 right-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#49a6de] text-white shadow-[0_18px_28px_rgba(29,96,146,0.35)] transition-transform duration-200 hover:scale-[1.04]"
      >
        {isBackgroundMusicPlaying ? (
          <HiSpeakerWave className="h-8 w-8" />
        ) : (
          <HiSpeakerXMark className="h-8 w-8" />
        )}
      </button>
    </section>
  );
}

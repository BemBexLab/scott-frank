"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const highlights = [
  {
    label: "Perfect for ages 3-10",
    icon: "/svgexport-3.svg",
  },
  {
    label: "A story about empathy and nature",
    icon: "/svgexport-4.svg",
  },
  {
    label: "Stunning watercolor illustrations",
    icon: "/svgexport-5.svg",
  },
];

const AboutTheBook = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [imageColumnHeight, setImageColumnHeight] = useState<number | null>(
    null,
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const contentElement = contentRef.current;

    if (!contentElement) {
      return;
    }

    const updateImageColumnHeight = () => {
      if (window.innerWidth >= 1280) {
        setImageColumnHeight(
          contentElement.getBoundingClientRect().height * 0.92,
        );
        return;
      }

      setImageColumnHeight(null);
    };

    updateImageColumnHeight();

    const resizeObserver = new ResizeObserver(updateImageColumnHeight);
    resizeObserver.observe(contentElement);
    window.addEventListener("resize", updateImageColumnHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateImageColumnHeight);
    };
  }, []);

  return (
    <section className="bg-[#f7f8fb] overflow-hidden px-5 py-14 sm:px-8 md:px-10 lg:px-12 lg:py-18 xl:px-16 2xl:px-24">
      <div className="mx-auto w-full max-w-[1700px]">
        <h2 className="fredoka text-center text-[clamp(2.35rem,4.2vw,3.65rem)] font-medium tracking-[-0.03em] text-[#0d78ad]">
          About the Book
        </h2>

        <div className="mt-10 grid w-full gap-10 lg:mt-12 xl:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] xl:items-start xl:gap-10 2xl:gap-16">
          <div className="mx-auto flex w-full max-w-[900px] items-start justify-center overflow-visible xl:mx-0 xl:max-w-none">
            <div
              className="relative min-h-[22rem] w-full overflow-visible sm:min-h-[25rem] md:min-h-[30rem] xl:min-h-[36rem]"
              style={
                imageColumnHeight
                  ? { height: `${imageColumnHeight}px` }
                  : undefined
              }
            >
              <Image
                src="/Rectanglee22-removebg-preview.png"
                alt="Kael and the Whale book display"
                fill
                sizes="(min-width: 1536px) 46vw, (min-width: 1280px) 48vw, (min-width: 768px) 72vw, 90vw"
                className="origin-center object-contain object-center scale-[1.02] sm:scale-[1.08] md:scale-[1.14] xl:scale-[1.24] 2xl:scale-[1.3]"
              />
            </div>
          </div>

          <div
            ref={contentRef}
            className="mx-auto flex w-full max-w-[760px] flex-col justify-center xl:mx-0 xl:max-w-none"
          >
            <h3 className="nunito text-balance text-[clamp(1.9rem,2.7vw,2.6rem)] font-extrabold tracking-[-0.03em] text-[#074f8f]">
              A Heartwarming Tale of Friendship
            </h3>

            <p className="nunito mt-6 text-[1.2rem] leading-[1.55] text-[#223f5f]">
              A young girl, a curious heart, and the sea.
            </p>

            <p className="nunito mt-1.5 text-[1.2rem] leading-[1.62] text-[#223f5f]">
              In this lovingly illustrated adventure, ordinary days tip into
              wonder with each flip of the page. A bold young explorer leaves
              the safety of her home to find companionship in the king of the
              deep. Together they soar through open waters carried by a bond of
              friendship that grows as the world widens ahead and behind. Each
              page glimmers with imagination, inviting young readers to take
              Kael&apos;s hand as she encounters new frontiers of friendship,
              wonder, and discovery. With enchanting illustrations and a
              melodiously lyrical story, this book is a tender, thrill-seeking
              story for children who dream boldly and love deeply.
            </p>

            <div className="mt-8 space-y-3.5">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="nunito flex items-center gap-3 text-[1.2rem] font-medium text-[#4d5765]"
                >
                  {/* <span className="text-[#ff7d50]">{item.icon}</span> */}
                  <Image
                    src={item.icon}
                    width={20}
                    height={20}
                    alt="Picture of the author"
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <Link
              href="#"
              className="fredoka mt-6 inline-flex min-h-[2.9rem] w-full max-w-[240px] items-center justify-center rounded-full bg-[#ff7d50] px-11 text-[1.5rem] font-medium tracking-[-0.02em] text-white shadow-[0_16px_28px_rgba(255,125,80,0.28)] transition-transform duration-200 hover:scale-[1.02] sm:w-[240px]"
            >
              Get Your Copy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTheBook;

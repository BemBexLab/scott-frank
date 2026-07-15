import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

const videoReviews = [
  {
    id: 1,
    src: "/video/Vid.mp4",
    title: "Reader video testimonial 1",
  },
  {
    id: 2,
    src: "/video/Video%20Review.mp4",
    title: "Reader video testimonial 2",
  },
  {
    id: 3,
    src: "/video/breach%20raw%20clip.mp4",
    title: "Reader video testimonial 3",
    caption: "Visit Hervey Bay, Fraser Coast - Travel Information | Queensland",
  },
  {
    id: 4,
    src: "/video/Spyhop.mp4",
    title: "Reader video testimonial 4",
    caption: "Maui Ecotours & Eco-Adventures | PacWhale in Maui, HI",
  },
];

const renderStars = (className?: string) =>
  Array.from({ length: 5 }).map((_, index) => (
    <FaStar key={index} className={className} />
  ));

export const WhatReadersAreSaying = () => {
  return (
    <section className="bg-[url('/images/reviews-bg.jpg')] bg-cover bg-center px-5 py-16 sm:px-8 md:px-10 lg:px-12 xl:px-16 xl:py-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <h2 className="fredoka text-center text-[clamp(2.2rem,4vw,3.6rem)] font-medium tracking-[-0.03em] text-[#0d78ad]">
          What Readers Are Saying
        </h2>

        <div className="mt-10 grid gap-5 xl:grid-cols-3 xl:items-stretch">
          <article className="mx-auto flex w-full max-w-[430px] flex-col items-center justify-center rounded-[20px] bg-white px-8 py-8 text-center shadow-[0_18px_42px_rgba(15,58,95,0.12)] xl:mx-0 xl:max-w-none xl:min-h-[345px] xl:h-full">
            <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full border-2 border-[#6fb0e3] bg-white">
              <Image
                src="/images/testimonial-1.png"
                alt="Happy parent testimonial profile"
                width={78}
                height={78}
                className="rounded-full object-cover"
              />
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-[#f7c51d]">
              {renderStars("text-[1.05rem]")}
            </div>

            <p className="nunito mt-5 max-w-[300px] text-[1.08rem] leading-[1.7] text-[#51616f]">
              &quot;It is one of those rare children&apos;s books that adults
              enjoy reading just as much as the kids.&quot;
            </p>

            <p className="nunito mt-6 text-[1.35rem] font-extrabold text-[#3694d2]">
              - Happy Parent
            </p>
          </article>

          <div className="overflow-hidden rounded-[18px] bg-black shadow-[0_18px_42px_rgba(15,58,95,0.12)]">
            <div className="aspect-[1.22] bg-black">
              <video
                src={videoReviews[0].src}
                title={videoReviews[0].title}
                className="h-full w-full object-contain"
                controls
                preload="metadata"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-[18px] bg-black shadow-[0_18px_42px_rgba(15,58,95,0.12)]">
            <div className="aspect-[1.22] bg-black">
              <video
                src={videoReviews[1].src}
                title={videoReviews[1].title}
                className="h-full w-full object-contain"
                controls
                preload="metadata"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] xl:items-center">
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_18px_42px_rgba(15,58,95,0.12)]">
              <div className="aspect-[1.9] bg-black">
                <video
                  src={videoReviews[2].src}
                  title={videoReviews[2].title}
                  className="h-full w-full object-cover"
                  controls
                  preload="metadata"
                />
              </div>
              <p className="nunito px-4 py-2 text-center text-[0.8rem] leading-[1.35] text-[#575f68]">
                {videoReviews[2].caption}
              </p>
            </div>

            <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_18px_42px_rgba(15,58,95,0.12)]">
              <div className="aspect-[1.9] bg-black">
                <video
                  src={videoReviews[3].src}
                  title={videoReviews[3].title}
                  className="h-full w-full object-cover"
                  controls
                  preload="metadata"
                />
              </div>
              <p className="nunito px-4 py-2 text-center text-[0.8rem] leading-[1.35] text-[#575f68]">
                {videoReviews[3].caption}
              </p>
            </div>
          </div>

          <article className="rounded-[22px] border-2 border-[#78afe2] bg-white/50 px-8 py-10 text-center shadow-[0_18px_42px_rgba(15,58,95,0.08)] xl:mx-0 xl:min-h-[370px] xl:self-center">
            <div className="flex items-center justify-center gap-1 text-[#f7c51d]">
              {renderStars("text-[1.15rem]")}
            </div>

            <p className="nunito mx-auto mt-6 max-w-[360px] text-[1rem] leading-[1.85] text-[#33424f] italic">
              &quot;Kael and The Whale with the Polka-Dot Tail takes you and
              your little ones on a wondrous journey; an adventure of
              eye-opening proportions. The inner explorer in all of us is
              ignited or even reignited. Both parent and child can share in
              something special by reading this book together. It opens the
              heart, sparks the imagination, and hits you in the gut. The
              illustrations match the profundity of the story.&quot;
            </p>

            <p className="nunito mt-6 text-[1.45rem] font-extrabold text-[#39424d]">
              - David W
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

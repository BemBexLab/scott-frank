import Image from "next/image";
import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const galleryImages = [
  {
    id: 1,
    src: "/images/scott_gallery/uploaded_image_1_1768595192078.jpg",
    alt: "Scott Frank with a child outdoors",
  },
  {
    id: 2,
    src: "/images/scott_gallery/uploaded_image_2_1768595192078.jpg",
    alt: "Scott Frank holding a child indoors",
  },
  {
    id: 3,
    src: "/images/scott_gallery/uploaded_image_3_1768595192078.jpg",
    alt: "Scott Frank smiling with friends",
  },
  {
    id: 4,
    src: "/images/scott_gallery/uploaded_image_4_1768595192078.jpg",
    alt: "Scott Frank holding a sleeping child",
  },
];

const MeetTheAuthor = () => {
  return (
    <section className="bg-[linear-gradient(180deg,#4e9ac8_0%,#2e89ba_100%)] px-5 py-16 text-white sm:px-8 md:px-10 lg:px-12 xl:px-16 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10">
        <div className="grid w-full gap-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:items-stretch xl:gap-10">
          <div className="mx-auto flex w-full max-w-[700px] flex-col items-center text-center xl:mx-0">
          <h2 className="fredoka text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1] tracking-[-0.04em] text-white">
            Meet the Author
          </h2>

          <p className="fredoka mt-4 text-[clamp(1.85rem,3vw,2.45rem)] font-medium tracking-[-0.02em] text-[#ffe5c6]">
            SCOTT FRANK
          </p>

          <div className="nunito mt-5 max-w-[670px] space-y-10 text-[1.22rem] leading-[1.72] text-white/95">
            <p>
              Scott has worked as a film and television producer and writer for
              more than 30 years. He earned an Emmy nomination for his work on
              a CBS children&apos;s series, and an original program he and his
              partners created for Showtime received an Emmy and two Ace
              Awards. Making pancakes once a week at his daughter&apos;s school,
              somewhere between the batter and the syrup, he found his love for
              creating stories that bring comfort and curiosity to young
              readers.
            </p>

            <p>
              Scott has travelled the world writing film scripts and producing
              documentaries in China, Africa, and the Middle East.
            </p>

            <p>
              Originally from New York, where he worked for the legendary news
              show, 60 Minutes, Scott earned his BFA from the California
              Institute of the Arts.
            </p>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white/22 text-[1.65rem] text-white transition-transform duration-200 hover:scale-[1.05]"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white/22 text-[1.65rem] text-white transition-transform duration-200 hover:scale-[1.05]"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

          <div className="mx-auto grid w-full max-w-[570px] gap-5 sm:grid-cols-2 xl:mx-0 xl:h-full xl:auto-rows-fr">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="relative overflow-hidden rounded-[14px] shadow-[0_18px_36px_rgba(6,46,79,0.2)] min-h-[220px] xl:h-full xl:min-h-0"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 42vw, 92vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid w-full xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="mx-auto flex w-full max-w-[700px] justify-center xl:mx-0">
            <button
              type="button"
              className="fredoka inline-flex min-h-[4.25rem] min-w-[220px] items-center justify-center rounded-full bg-[#ff7d50] px-10 text-[1.6rem] font-medium text-white shadow-[0_18px_32px_rgba(255,125,80,0.28)] transition-transform duration-200 hover:scale-[1.03]"
            >
              Contact Author
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetTheAuthor;

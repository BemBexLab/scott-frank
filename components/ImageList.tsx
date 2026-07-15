"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

const imageData = [
  { id: 1, src: "/Artboard-2-1-1024x317.webp", alt: "Sunny beach layout" },
  { id: 2, src: "/01-1-1024x317.webp", alt: "Snowy mountain top" },
  {
    id: 3,
    src: "/banenr-03-1-1024x317.webp",
    alt: "Deep green forest path",
  },
];

const ImageList = () => {
  return (
    <section className="overflow-hidden bg-[url('/images/gallery-bg.png')] bg-cover bg-center px-5 py-16 sm:px-8 md:px-10 lg:px-12 xl:px-16">
      <div className="mx-auto flex w-full max-w-[1700px] flex-col items-center">
        <div className="max-w-[760px] text-center">
          <h2 className="fredoka text-[clamp(2.35rem,4.2vw,3.65rem)] font-medium tracking-[-0.03em] text-[#0d78ad]">
            A Peek Inside the Story
          </h2>
          <p className="nunito mt-1 text-[1.1rem] leading-[1.7] text-[#1b2f41]">
            More illustrations waiting inside the book.
          </p>
        </div>

        <div className="mt-15 flex w-full max-w-[1100px] flex-col gap-5">
          {imageData.map((img) => (
            <figure key={img.id} className="overflow-hidden rounded-[20px]">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={1024}
                  height={317}
                  sizes="(min-width: 1280px) 70vw, (min-width: 768px) 84vw, 92vw"
                  className="h-auto w-full rounded-[20px] object-cover"
                />
              </motion.div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageList;

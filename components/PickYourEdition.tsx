import Image from "next/image";
import React from "react";

const editions = [
  {
    id: 1,
    title: "Kael and the Whale with the Polka-Dot Tail",
    price: "$ 17.99",
  },
  {
    id: 2,
    title: "Kael and the Whale with the Polka-Dot Tail",
    price: "$ 23.99",
  },
  {
    id: 3,
    title: "Kael and the Whale with the Polka-Dot Tail",
    price: "$ 11.99",
  },
];

const PickYourEdition = () => {
  return (
    <section className="bg-[#f7f8fb] px-5 py-16 sm:px-8 md:px-10 lg:px-12 xl:px-16">
      <div className="mx-auto w-full max-w-[1300px]">
        <h2 className="fredoka text-center text-[clamp(2.2rem,4vw,3.6rem)] font-medium tracking-[-0.03em] text-[#006994]">
          Pick Your Edition
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {editions.map((edition) => (
            <article
              key={edition.id}
              className="mx-auto flex w-full max-w-[390px] flex-col overflow-hidden rounded-[14px] border border-[#e6edf5] bg-white shadow-[0_18px_45px_rgba(15,58,95,0.12)]"
            >
              <div className="p-1">
                <Image
                  src="/Rectangle-8-e1783109331942-300x300.webp"
                  alt={edition.title}
                  width={300}
                  height={300}
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 92vw"
                  className="h-auto w-full rounded-[10px] object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col items-center px-5 pb-8 pt-2 text-center">
                <h3 className="nunito text-[1rem] font-extrabold leading-[1.45] text-[#083a73] sm:text-[1.15rem]">
                  {edition.title}
                </h3>

                <p className="fredoka mt-3 text-[1.8rem] font-medium text-[#ff7d50]">
                  {edition.price}
                </p>

                <button
                  type="button"
                  className="fredoka mt-5 inline-flex min-h-[3.1rem] min-w-[154px] items-center justify-center rounded-full bg-[#ff7d50] px-8 text-[1.35rem] font-medium text-white shadow-[0_16px_30px_rgba(255,125,80,0.26)] transition-transform duration-200 hover:scale-[1.03]"
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PickYourEdition;

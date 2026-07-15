const QouteBanner = () => {
  return (
    <section className="flex min-h-[22rem] items-center justify-center bg-[url('/back-New-scaled-1.webp')] bg-cover bg-center px-5 py-14 sm:px-8 md:px-10 lg:px-12 xl:px-16">
      <div className="fredoka mx-auto w-full max-w-[980px]">
        <h2 className="mx-auto text-center text-[clamp(2.1rem,5vw,4.5rem)] font-medium leading-[1.08] text-white text-balance">
          "All the world is made of faith, and trust, and pixie dust"
        </h2>
        <p className="mt-5 text-right text-[clamp(1.15rem,2.2vw,1.9rem)] uppercase tracking-[0.06em] text-[#F4E0C0]">
          Peter Pan
        </p>
      </div>
    </section>
  );
};

export default QouteBanner;

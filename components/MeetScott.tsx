import React from "react";

const MeetScott = () => {
  return (
    <section className="bg-[#f7e0c3] px-5 py-16 sm:px-8 md:px-10 lg:px-12 xl:px-16 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center text-center">
        <h2 className="fredoka max-w-[760px] text-3xl font-medium tracking-[-0.03em] text-[#0b4c87]">
          Meet Scott at Upcoming Book Signings
        </h2>

        <div className="mt-7 flex min-h-[34px] w-full max-w-[390px] items-center justify-center rounded-[16px] bg-white shadow-[0_14px_30px_rgba(15,58,95,0.08)]">
          <p className="nunito text-lg font-extrabold text-[#081f36]">
            Coming Soon Check back for updates!
          </p>
        </div>
      </div>
    </section>
  );
};

export default MeetScott;

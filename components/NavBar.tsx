 "use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Book Store", href: "#" },
  { label: "About", href: "#" },
  { label: "Gallery", href: "#" },
  { label: "Author", href: "#" },
];

const CartIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1000"
      aria-hidden="true"
      className="h-9 w-9"
      fill="none"
    >
      <path
        d="M740 854C740 883 763 906 792 906S844 883 844 854 820 802 792 802 740 825 740 854ZM217 156H958C977 156 992 173 989 191L957 452C950 509 901 552 843 552H297L303 581C311 625 350 656 395 656H875C892 656 906 670 906 687S892 719 875 719H394C320 719 255 666 241 593L141 94H42C25 94 10 80 10 62S25 31 42 31H167C182 31 195 42 198 56L217 156ZM230 219L284 490H843C869 490 891 470 895 444L923 219H230ZM677 854C677 791 728 740 792 740S906 791 906 854 855 969 792 969 677 918 677 854ZM260 854C260 791 312 740 375 740S490 791 490 854 438 969 375 969 260 918 260 854ZM323 854C323 883 346 906 375 906S427 883 427 854 404 802 375 802 323 825 323 854Z"
        fill="#69727D"
      />
    </svg>
  );
};

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((current) => !current);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="w-full nunito bg-white">
      <div className="mx-auto flex min-h-[82px] w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo-text-new-1.webp"
            alt="Scott Frank"
            width={218}
            height={61}
            priority
            className="h-auto w-[198px] sm:w-[258px]"
          />
        </Link>

        <div className="ml-auto flex items-center justify-end gap-4 sm:gap-6">
          <div className="hidden items-center justify-end gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-lg font-semibold tracking-[0.01em] text-[#0f4a84] transition-colors duration-200 hover:text-[#ff7d4c]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#"
              className="inline-flex h-[50px] items-center justify-center rounded-full bg-[#ff814f] px-7 text-[15px] font-black text-[#183b68] shadow-[0_8px_18px_rgba(255,129,79,0.28)] transition-transform duration-200 hover:scale-[1.02]"
            >
              Buy Now
            </Link>
          </div>

          <Link
            href="#"
            aria-label="Cart"
            className="relative inline-flex h-10 w-10 items-center justify-center"
          >
            <CartIcon />
            <span className="absolute -right-1 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#d9534f] px-1 text-[10px] font-bold leading-none text-white">
              0
            </span>
          </Link>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={handleMenuToggle}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d8e1ea] text-[#0f4a84] transition-colors duration-200 hover:bg-[#f3f7fb] lg:hidden"
          >
            <div className="relative h-4 w-5">
              <motion.span
                className="absolute left-0 top-0 block h-0.5 w-5 rounded-full bg-current"
                animate={isMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute left-0 top-[7px] block h-0.5 w-5 rounded-full bg-current"
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute left-0 top-[14px] block h-0.5 w-5 rounded-full bg-current"
                animate={isMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-t border-[#ebf0f4] bg-white shadow-[0_18px_40px_rgba(16,55,93,0.08)] lg:hidden"
          >
            <div className="mx-auto flex w-full max-w-[1240px] flex-col px-4 py-4 sm:px-6">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={handleMenuClose}
                  className="border-b border-[#eef3f7] py-4 text-right text-lg font-semibold tracking-[0.01em] text-[#0f4a84] transition-colors duration-200 hover:text-[#ff7d4c]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="#"
                onClick={handleMenuClose}
                className="mt-4 inline-flex h-[50px] items-center justify-center self-end rounded-full bg-[#ff814f] px-7 text-[15px] font-black text-[#183b68] shadow-[0_8px_18px_rgba(255,129,79,0.28)] transition-transform duration-200 hover:scale-[1.02]"
              >
                Buy Now
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;

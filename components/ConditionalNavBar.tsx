"use client";

import { usePathname } from "next/navigation";
import NavBar from "@/components/NavBar";

const ConditionalNavBar = () => {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return <NavBar />;
};

export default ConditionalNavBar;

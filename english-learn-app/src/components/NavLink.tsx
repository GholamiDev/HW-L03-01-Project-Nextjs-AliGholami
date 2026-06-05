"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavLinkProps {
  href: string;
  title: string;
}

const NavLink = ({ href, title }: NavLinkProps) => {
  const pathname = usePathname();

  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link href={href}>
      <p
        className={`mr-3 text-sm md:text-lg md:mr-6 transition-all duration-300 font-medium 
          ${
            isActive
              ? "text-blue-600 font-bold"
              : "text-gray-700 hover:text-black"
          }`}
      >
        {title}
      </p>
    </Link>
  );
};

export default NavLink;

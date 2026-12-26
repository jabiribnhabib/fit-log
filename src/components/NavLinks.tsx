"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React, { ReactNode } from "react";
const NavLinks = ({
    href,
    children,
    tab,
}: {
    href: string;
    children: ReactNode;
    tab?: string;
}) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const isActive = tab
        ? pathname === href && searchParams.get("tab") === tab
        : href === "/"
            ? pathname === "/"
            : pathname.startsWith(href);
    return (
        <Link
            href={tab ? `${href}?tab=${tab}` : href}
            className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                    ? "bg-[#c6ff00] text-black"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
        >
            {children}
        </Link>
    );
};

export default NavLinks;
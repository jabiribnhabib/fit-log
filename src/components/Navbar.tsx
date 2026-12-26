"use client"
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import NavLinks from "./NavLinks";
import { usePlan } from "@/context/PlanContext";
const Navbar = () => {
    const { plan, saved } = usePlan();
    const navLinks = (
        <>
            <li>
                <NavLinks href="/">
                    Workouts
                </NavLinks>
            </li>

            <li>
                <NavLinks href="/my-plan" tab="plan">
                    My Plan
                </NavLinks>
            </li>
        </>
    );
    return (
        <Suspense
            fallback={
                <div className="min-h-20 border-b border-white/10" />
            }
        >
            <div className="w-full border-b border-white/10">
                <div className="navbar mx-auto min-h-20 w-full max-w-none px-3 sm:px-5 lg:px-8">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost text-white lg:hidden"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </div>
                            <ul
                                tabIndex={-1}
                                className="menu menu-sm dropdown-content z-50 mt-3 w-52 rounded-box border border-white/10 bg-[#151619] p-2"
                            >
                                {navLinks}
                            </ul>
                        </div>
                        <Link
                            href="/"
                            className="flex items-center gap-2"
                        >
                            <Image
                                src="/logo.png"
                                width={30}
                                height={30}
                                alt="FitLog Logo"
                            />

                            <h2 className="font-heading text-2xl font-bold tracking-wide text-white">
                                FITLOG
                            </h2>
                        </Link>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal items-center gap-2 px-1 font-body">
                            {navLinks}
                        </ul>
                    </div>
                    <div className="navbar-end gap-2 font-body">
                        <NavLinks href="/my-plan" tab="plan">
                            <span>Plan</span>
                            <span className="flex h-6 min-w-6 items-center 
                            justify-center rounded-full bg-[#c6ff00] px-1.5 text-xs 
                            font-bold text-black">
                                {plan.length}
                            </span>
                        </NavLinks>
                        <NavLinks href="/my-plan" tab="saved">
                            <span>Saved</span>
                            <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-white/20 px-1.5 text-xs">
                                {saved.length}
                            </span>
                        </NavLinks>
                    </div>
                </div>
            </div>
        </Suspense>
    );
};

export default Navbar;

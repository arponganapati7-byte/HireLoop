
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BriefcaseBusiness,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "Explore Jobs", href: "/jobs" },
  { name: "For Employers", href: "/employers" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full border-b border-[#3A3A52]/60 bg-[#0E0B1D] text-[#C9C2E3]">
      <nav className="mx-auto flex min-h-\[100px] max-w-\[1500px] items-center justify-between px-6 lg:px-12">

        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2A1E4D] transition duration-300 group-hover:bg-[#5A3B8C]">
            <BriefcaseBusiness
              size={23}
              strokeWidth={1.8}
              className="text-[#C9C2E3]"
            />
          </div>

          <span className="text-[23px] font-bold tracking-tight">
            Hire<span className="font-normal text-[#8B7CC7]">Loop</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-[#C9C2E3]/75 transition duration-300 hover:text-[#8B7CC7]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        
        {/* Desktop actions */}
        <div className="hidden items-center gap-4 sm:flex">
          <Link
            href="/login"
            className="inline-flex min-w-\[120px] items-center justify-center rounded-full border border-[#C9C2E3] bg-transparent px-7 py-3 text-xs font-bold tracking-wider text-[#C9C2E3] transition-all duration-300 hover:bg-[#2A1E4D]"
          >
            <span className="text-[#C9C2E3]">SIGN IN</span>
          </Link>

          <Link
            href="/register"
            className="inline-flex
             items-center justify-center gap-2 rounded-full border border-[#C9C2E3] bg-[#C9C2E3] px-7 py-3 text-xs font-bold tracking-wider text-[#0E0B1D] transition-all duration-300 hover:border-[#8B7CC7] hover:bg-[#8B7CC7]"
          >
            <span className="text-[#0E0B1D]">JOIN HIRELOOP</span>
            <ArrowUpRight size={15} className="text-[#0E0B1D]" />
          </Link>
        </div>


        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="rounded-lg border border-[#3A3A52] p-2.5 text-[#C9C2E3] transition hover:bg-[#2A1E4D] sm:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-[#3A3A52] bg-[#0E0B1D] px-6 py-6 sm:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#C9C2E3]/80 transition hover:text-[#8B7CC7]"
              >
                {link.name}
              </Link>
            ))}

            <div className="flex flex-col gap-3 border-t border-[#3A3A52] pt-5">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#C9C2E3]"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#C9C2E3] px-5 py-3 text-sm font-bold text-[#0E0B1D]"
              >
                Join HireLoop
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

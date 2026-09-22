"use client";

import Link from "next/link";
import LiveClock from "./LiveClock";

interface HeaderProps {
  onOpenDrawer: () => void;
}

export default function Header({ onOpenDrawer }: HeaderProps) {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-md border-b border-[#4d4635] flex justify-between items-center px-4 md:px-16 py-5">
      <Link
        href="/"
        className="font-anton text-2xl md:text-3xl text-[#ffdf81] uppercase tracking-tighter hover:text-[#e8c245] transition-colors"
      >
        JKB
      </Link>

      <div className="flex items-center gap-6">
        <div className="hidden lg:block">
          <LiveClock />
        </div>

        <a
          href="/Joy_Basak_Resume v-6.pdf"
          download="Joy_Basak_Resume v-6.pdf"
          className="hidden md:flex items-center gap-2 border border-[#4d4635] hover:border-[#ffdf81] px-4 py-2 text-[#d0c6af] hover:text-[#ffdf81] transition-all active:scale-95 group font-mono text-[11px] uppercase tracking-widest"
          title="Download Resume"
        >
          <span className="material-symbols-outlined text-sm group-hover:translate-y-0.5 transition-transform duration-300">
            download
          </span>
          Resume
        </a>

        <button
          onClick={onOpenDrawer}
          className="flex items-center gap-2 border border-[#4d4635] hover:border-[#ffdf81] px-4 py-2 text-[#ffdf81] transition-all active:scale-95 group"
        >
          <span className="material-symbols-outlined text-sm group-hover:rotate-90 transition-transform duration-300">
            menu
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#e2e2e2] group-hover:text-[#ffdf81] transition-colors">
            Menu
          </span>
        </button>
      </div>
    </header>
  );
}

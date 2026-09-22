"use client";

import Link from "next/link";
import { useEffect } from "react";

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavDrawer({ isOpen, onClose }: NavDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`drawer-backdrop fixed inset-0 z-[90] bg-[#131313]/80 backdrop-blur-md ${
        isOpen ? "active" : ""
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`drawer-content fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#1f1f1f] border-l border-[#4d4635] p-8 md:p-12 flex flex-col justify-between z-[100] overflow-y-auto ${
          isOpen ? "active" : ""
        }`}
      >
        <div>
          <div className="flex justify-between items-center border-b border-[#4d4635] pb-6 mb-12">
            <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest">
              NAVIGATION MENU
            </span>
            <button
              onClick={onClose}
              className="text-[#e2e2e2] hover:text-[#ffdf81] transition-colors"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
          </div>

          <nav className="flex flex-col gap-6 font-anton text-4xl text-[#e2e2e2] uppercase mb-12">
            <Link
              href="/"
              onClick={onClose}
              className="hover:text-[#ffdf81] transition-colors"
            >
              01. HOME
            </Link>
            <Link
              href="/works"
              onClick={onClose}
              className="hover:text-[#ffdf81] transition-colors"
            >
              02. WORKS
            </Link>
            <Link
              href="/about"
              onClick={onClose}
              className="hover:text-[#ffdf81] transition-colors"
            >
              03. ABOUT
            </Link>
            <Link
              href="/#contact-section"
              onClick={onClose}
              className="hover:text-[#ffdf81] transition-colors"
            >
              04. CONTACT
            </Link>
            <a
              href="/Joy_Basak_Resume v-4.pdf"
              download="Joy_Basak_Resume v-4.pdf"
              onClick={onClose}
              className="hover:text-[#ffdf81] transition-colors flex items-center gap-3 group"
            >
              05. RESUME
              <span className="material-symbols-outlined text-2xl text-[#4d4635] group-hover:text-[#ffdf81] group-hover:translate-y-0.5 transition-all duration-300">
                download
              </span>
            </a>
          </nav>
        </div>

        <div className="border-t border-[#4d4635] pt-8 space-y-4">
          <a
            href="/Joy_Basak_Resume v-6.pdf"
            download="Joy_Basak_Resume v-6.pdf"
            onClick={onClose}
            className="flex items-center justify-between w-full border border-[#4d4635] hover:border-[#ffdf81] px-5 py-3 group transition-all duration-300 hover:bg-[#ffdf81]/5"
          >
            <div>
              <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block">Download Resume</span>
              <span className="font-sans text-xs text-[#d0c6af]">Joy_Basak_Resume v-6 .pdf</span>
            </div>
            <span className="material-symbols-outlined text-2xl text-[#4d4635] group-hover:text-[#ffdf81] group-hover:translate-y-0.5 transition-all duration-300">
              download
            </span>
          </a>

          <div className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest">
            DIRECT CONTACT
          </div>
          <p className="font-sans text-base text-[#e2e2e2]">
            basakjoy24@gmail.com | +880 1629095207
          </p>
          <div className="flex gap-4 pt-2 font-mono text-[11px] text-[#d0c6af] uppercase">
            <a
              href="https://github.com/basakjoy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffdf81]"
            >
              GITHUB
            </a>
            <span>/</span>
            <a
              href="https://www.linkedin.com/in/joy-basak-a0b381222/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffdf81]"
            >
              LINKEDIN
            </a>
            <span>/</span>
            <a
              href="https://x.com/Joybasak_00"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffdf81]"
            >
              X.COM
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

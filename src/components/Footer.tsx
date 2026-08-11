import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#131313] border-t border-[#4d4635] flex flex-col w-full px-4 md:px-16 pt-32 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex justify-between items-end mb-12 font-mono text-[11px] uppercase text-[#d0c6af]">
          <span>[A]</span>
          <span>Full Stack Developer</span>
          <span>For</span>
          <span>The Modern Web</span>
        </div>

        {/* Huge Brutalist Name */}
        <h2 className="font-anton text-[9vw] text-[#ffdf81] uppercase leading-none mb-16 text-center tracking-tighter whitespace-nowrap">
          JOY KRISHNA BASAK
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 font-anton text-2xl md:text-4xl text-[#e2e2e2] mb-16 border-b border-[#4d4635] pb-12">
          <div className="flex flex-col gap-3">
            <Link href="/" className="hover:text-[#ffdf81] transition-colors">
              Home
            </Link>
            <Link href="/works" className="hover:text-[#ffdf81] transition-colors">
              Works
            </Link>
            <Link href="/about" className="hover:text-[#ffdf81] transition-colors">
              About
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] text-[#ffdf81] uppercase">
              CAPABILITIES
            </span>
            <Link
              href="/works"
              className="hover:text-[#ffdf81] transition-colors text-lg font-sans"
            >
              Full Stack Systems
            </Link>
            <Link
              href="/works"
              className="hover:text-[#ffdf81] transition-colors text-lg font-sans"
            >
              WebGL & 3D Shaders
            </Link>
            <Link
              href="/works"
              className="hover:text-[#ffdf81] transition-colors text-lg font-sans"
            >
              System Architecture
            </Link>
          </div>
          <div className="flex flex-col gap-3 text-right">
            <span className="font-mono text-[11px] text-[#ffdf81] uppercase">
              CONNECT
            </span>
            <a
              href="mailto:basakjoy24@gmail.com"
              className="hover:text-[#ffdf81] transition-colors text-lg text-right font-sans"
            >
              Email
            </a>
            <a
              href="https://github.com/basakjoy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffdf81] transition-colors text-lg font-sans"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/joy-krishna-basak-a0b381222/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffdf81] transition-colors text-lg font-sans"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center font-mono text-[11px] uppercase text-[#d0c6af] gap-4">
          <p>© 2026 JOY KRISHNA BASAK. ALL RIGHTS RESERVED.</p>
          <p className="text-[#ffdf81]">BUILT WITH NEXT.JS & AUREATE NOIR SPEC</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#ffdf81] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#ffdf81] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

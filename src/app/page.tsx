"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavDrawer from "@/components/NavDrawer";
import CaseStudyModal from "@/components/CaseStudyModal";
import ContactForm from "@/components/ContactForm";
import { PROJECTS, Project } from "@/data/projects";

export default function HomePage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Header onOpenDrawer={() => setIsDrawerOpen(true)} />

      <main className="pt-32 md:pt-44 pb-32">
        {/* HERO SECTION */}
        <section className="px-4 md:px-16 flex flex-col justify-center relative mb-32">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative">
            <div className="md:col-span-12 z-10 text-left">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2.5 h-2.5 bg-[#ffdf81] rounded-full animate-pulse"></span>
                <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest">
                  Available for select projects worldwide
                </span>
              </div>
              <h1 className="font-anton text-6xl md:text-[120px] md:leading-[100px] text-[#ffdf81] uppercase leading-none relative z-20">
                Code<br />
                Meets<br />
                <span className="text-right block w-full text-[#e2e2e2]">
                  Design
                </span>
              </h1>
            </div>

            {/* Hero Portrait Graphic */}
            <div className="md:col-span-6 md:col-start-4 relative mt-[-5%] md:mt-[-15%] z-0">
              <div className="relative group">
                <img
                  src="images/joy_basakprotrait.jpg"
                  alt="Joy Krishna Basak"
                  className="w-full aspect-[3/4] object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-[#4d4635]"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "https://mega.nz/file/F3wHxADC#8o0A_knXatd-qZRpobxLsi05Ikatqi0530ZBP7hVUHs";
                  }}
                />
                <div className="absolute inset-0 border border-[#ffdf81]/20 pointer-events-none group-hover:border-[#ffdf81] transition-colors"></div>
              </div>
            </div>

            {/* Meta Details Banner */}
            <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 font-mono text-[11px] uppercase text-[#d0c6af] border-t border-b border-[#4d4635] py-6">
              <div>
                <p className="text-[#ffdf81] mb-1">DEVELOPER</p>
                <p className="text-[#e2e2e2]">Joy Krishna Basak</p>
              </div>
              <div>
                <p className="text-[#ffdf81] mb-1">FOCUS</p>
                <p className="text-[#e2e2e2]">Next.js / Node.js / Prisma</p>
              </div>
              <div>
                <p className="text-[#ffdf81] mb-1">LOCATION</p>
                <p className="text-[#e2e2e2]">Dhaka, Bangladesh</p>
              </div>
              <div className="text-right">
                <p className="text-[#ffdf81] mb-1">EDUCATION</p>
                <p className="text-[#e2e2e2]">BSc in Mathematics</p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about-section" className="px-4 md:px-16 py-32 border-t border-[#4d4635]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-3 font-mono text-[11px] uppercase text-[#d0c6af] mb-8 md:mb-0">
              [0-000] ABOUT PHILOSOPHY
            </div>
            <div className="md:col-span-9">
              <h2 className="font-anton text-4xl md:text-6xl text-[#e2e2e2] leading-tight mb-12">
                Joy Krishna Basak is a <span className="text-[#ffdf81]">full-stack developer</span> specializing in Next.js, Express, Prisma & Python trading systems — owning products from database schema to deployment.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <p className="font-sans text-xl text-[#d0c6af]">
                  Full-stack developer who independently designed and built a production forex SaaS platform end to end — Next.js/Express architecture, JWT authentication with role-based access control (RBAC), PostgreSQL via Prisma, real-time Socket.io messaging, and automated CI/CD pipelines.
                </p>
                <p className="font-sans text-base text-[#d0c6af]">
                  Comfortable owning software products from database schema design to production deployment, with a specialized focus on quantitative trading-systems engineering, automated broker APIs (OANDA), and multi-channel communication pipelines.
                </p>
              </div>

              <div className="flex flex-wrap justify-between items-center border-t border-b border-[#4d4635] py-6 gap-4">
                <div className="flex items-center gap-8">
                  <div>
                    <span className="font-anton text-4xl text-[#ffdf81] block">10+</span>
                    <span className="font-mono text-[11px] text-[#d0c6af] uppercase">
                      Projects Completed
                    </span>
                  </div>
                  <div className="h-10 w-px bg-[#4d4635]"></div>
                  <div>
                    <span className="font-anton text-4xl text-[#ffdf81] block">99.9%</span>
                    <span className="font-mono text-[11px] text-[#d0c6af] uppercase">
                      Uptime & Stability
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-3 border border-[#ffdf81] px-6 py-3 font-mono text-xs text-[#ffdf81] hover:bg-[#ffdf81] hover:text-[#131313] transition-all uppercase tracking-widest"
                  >
                    READ FULL PROFILE
                    <span className="material-symbols-outlined text-sm">
                      arrow_forward
                    </span>
                  </Link>
                  <a
                    href="/Joy_Basak_Resume v-4.pdf"
                    download="Joy_Basak_Resume v-4.pdf"
                    className="inline-flex items-center gap-3 border border-[#4d4635] px-6 py-3 font-mono text-xs text-[#d0c6af] hover:border-[#ffdf81] hover:text-[#ffdf81] transition-all uppercase tracking-widest group"
                  >
                    Download Resume
                    <span className="material-symbols-outlined text-sm group-hover:translate-y-0.5 transition-transform duration-300">
                      download
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL OUTCOMES / PROJECTS LIST */}
        <section id="works-section" className="py-32">
          <div className="px-4 md:px-16 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#4d4635] pb-8">
            <div>
              <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                [SELECTED WORKS]
              </span>
              <h2 className="font-anton text-4xl md:text-6xl text-[#ffdf81] uppercase leading-none">
                TECHNICAL OUTCOMES
              </h2>
            </div>
            <Link
              href="/works"
              className="mt-4 md:mt-0 font-mono text-xs uppercase tracking-widest text-[#e2e2e2] hover:text-[#ffdf81] transition-colors flex items-center gap-2"
            >
              VIEW ALL CASE STUDIES{" "}
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="border-t border-[#4d4635]">
            {PROJECTS.slice(0, 4).map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="project-row group relative grid grid-cols-1 md:grid-cols-12 gap-6 px-4 md:px-16 py-10 border-b border-[#4d4635] cursor-pointer transition-all duration-300"
              >
                <div className="md:col-span-1 flex items-start">
                  <span className="font-mono text-[11px] text-[#d0c6af] group-hover:text-[#131313] font-bold">
                    {project.id}
                  </span>
                </div>
                <div className="md:col-span-4 flex flex-col justify-between z-10">
                  <div>
                    <h3 className="project-title font-anton text-3xl md:text-5xl text-[#ffdf81] uppercase mb-2">
                      {project.title}
                    </h3>
                    <p className="project-desc font-sans text-base text-[#d0c6af] mb-6">
                      {project.summary}
                    </p>
                  </div>
                  <div className="project-tag font-mono text-xs text-[#d0c6af] group-hover:text-[#131313] tracking-widest uppercase">
                    {project.tags.join(" / ")}
                  </div>
                </div>
                <div className="md:col-span-4 hidden md:block"></div>
                <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end z-10 mt-6 md:mt-0">
                  <button className="inline-flex items-center gap-2 border border-[#ffdf81] px-5 py-2.5 font-mono text-xs text-[#ffdf81] group-hover:bg-[#131313] group-hover:text-[#ffdf81] transition-colors uppercase tracking-widest">
                    EXPLORE CASE STUDY
                    <span className="material-symbols-outlined text-sm">
                      arrow_forward
                    </span>
                  </button>
                </div>

                {/* Hover Preview Image */}
                <div className="project-image-hover hidden md:block absolute right-16 top-1/2 w-[28vw] h-[16vw] pointer-events-none z-0 overflow-hidden shadow-2xl border border-[#ffdf81]/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        project.fallbackImage;
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* WORKFLOW GRID SECTION */}
        <section className="px-4 md:px-16 py-32">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-start mb-16">
              <div>
                <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                  [METHODOLOGY]
                </span>
                <h2 className="font-anton text-3xl md:text-6xl text-[#e2e2e2] max-w-3xl leading-tight">
                  From <span className="text-[#ffdf81]">concept to deployment</span>, each step is designed for scalable systems.
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase text-[#d0c6af] hidden md:block">
                04 STAGE PIPELINE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#4d4635] border border-[#4d4635]">
              <div className="bg-[#1f1f1f] p-8 md:p-12 min-h-[300px] flex flex-col justify-between group hover:bg-[#2a2a2a] transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[11px] text-[#d0c6af] font-bold">
                    0-001
                  </span>
                  <h3 className="font-anton text-4xl text-[#ffdf81] uppercase">
                    DEFINE
                  </h3>
                </div>
                <div className="my-8">
                  <span className="material-symbols-outlined text-5xl text-[#ffdf81] font-light group-hover:scale-110 transition-transform">
                    architecture
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#d0c6af] leading-relaxed max-w-sm uppercase">
                  Establishing technical requirements, system architecture boundaries, and data model contracts before writing code.
                </p>
              </div>

              <div className="bg-[#1f1f1f] p-8 md:p-12 min-h-[300px] flex flex-col justify-between group hover:bg-[#2a2a2a] transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[11px] text-[#d0c6af] font-bold">
                    0-002
                  </span>
                  <h3 className="font-anton text-4xl text-[#ffdf81] uppercase">
                    DESIGN
                  </h3>
                </div>
                <div className="my-8">
                  <span className="material-symbols-outlined text-5xl text-[#ffdf81] font-light group-hover:scale-110 transition-transform">
                    polyline
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#d0c6af] leading-relaxed max-w-sm uppercase">
                  Translating specifications into modular UI design tokens, component hierarchies, state trees, and DB schemas.
                </p>
              </div>

              <div className="bg-[#1f1f1f] p-8 md:p-12 min-h-[300px] flex flex-col justify-between group hover:bg-[#2a2a2a] transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[11px] text-[#d0c6af] font-bold">
                    0-003
                  </span>
                  <h3 className="font-anton text-4xl text-[#ffdf81] uppercase">
                    DEVELOP
                  </h3>
                </div>
                <div className="my-8">
                  <span className="material-symbols-outlined text-5xl text-[#ffdf81] font-light group-hover:scale-110 transition-transform">
                    code
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#d0c6af] leading-relaxed max-w-sm uppercase">
                  Writing clean, performant TypeScript & WebGL code. Building accessible interfaces and secure, resilient API endpoints.
                </p>
              </div>

              <div className="bg-[#1f1f1f] p-8 md:p-12 min-h-[300px] flex flex-col justify-between group hover:bg-[#2a2a2a] transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[11px] text-[#d0c6af] font-bold">
                    0-004
                  </span>
                  <h3 className="font-anton text-4xl text-[#ffdf81] uppercase">
                    DELIVER
                  </h3>
                </div>
                <div className="my-8">
                  <span className="material-symbols-outlined text-5xl text-[#ffdf81] font-light group-hover:scale-110 transition-transform">
                    rocket_launch
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#d0c6af] leading-relaxed max-w-sm uppercase">
                  Automating CI/CD pipelines, optimizing bundle performance, and configuring real-time error telemetry monitoring.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="px-4 md:px-16 py-32 border-t border-[#4d4635]">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-16">
              <span className="font-mono text-[11px] uppercase text-[#d0c6af]">
                [TESTIMONIALS]
              </span>
              <span className="font-mono text-[11px] uppercase text-[#d0c6af]">
                10+ Successful Deployments
              </span>
            </div>
            <h2 className="font-anton text-3xl md:text-6xl text-[#ffdf81] text-center leading-tight mb-20 max-w-4xl mx-auto uppercase">
              WHAT THEY SAW IN THE CODE.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
              <div className="border border-[#4d4635] p-8 bg-[#1b1b1b] hover:border-[#ffdf81] transition-colors">
                <span className="material-symbols-outlined text-[#ffdf81] text-3xl mb-4">
                  format_quote
                </span>
                <h4 className="font-anton text-2xl text-[#e2e2e2] mb-4 leading-tight">
                  "A rare balance of strict logic and fine luxury design."
                </h4>
                <p className="font-mono text-[11px] text-[#ffdf81] uppercase">
                  CTO & Lead Architect
                </p>
              </div>
              <div className="border border-[#4d4635] p-8 bg-[#1b1b1b] hover:border-[#ffdf81] transition-colors">
                <span className="material-symbols-outlined text-[#ffdf81] text-3xl mb-4">
                  format_quote
                </span>
                <h4 className="font-anton text-2xl text-[#e2e2e2] mb-4 leading-tight">
                  "Everything Joy builds is robust, fast, and remarkably clean."
                </h4>
                <p className="font-mono text-[11px] text-[#ffdf81] uppercase">
                  Product Director
                </p>
              </div>
              <div className="border border-[#4d4635] p-8 bg-[#1b1b1b] hover:border-[#ffdf81] transition-colors">
                <span className="material-symbols-outlined text-[#ffdf81] text-3xl mb-4">
                  format_quote
                </span>
                <h4 className="font-anton text-2xl text-[#e2e2e2] mb-4 leading-tight">
                  "He spots performance edge cases that others completely miss."
                </h4>
                <p className="font-mono text-[11px] text-[#ffdf81] uppercase">
                  Engineering Manager
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact-section" className="px-4 md:px-16 py-32 border-t border-[#4d4635]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 mb-12 md:mb-0">
              <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                [INITIATE CONTACT]
              </span>
              <h2 className="font-anton text-4xl md:text-6xl text-[#ffdf81] uppercase leading-none mb-6">
                LET'S<br />BUILD
              </h2>
              <p className="font-sans text-xl text-[#d0c6af] mb-8 max-w-md">
                Have a high-impact project, architectural question, or custom web platform in mind? Reach out directly.
              </p>
            </div>

            <div className="md:col-span-7 border border-[#4d4635] p-6 md:p-10 bg-[#1f1f1f]">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <NavDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

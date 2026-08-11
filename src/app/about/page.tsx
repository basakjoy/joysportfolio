"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavDrawer from "@/components/NavDrawer";

export default function AboutPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Header onOpenDrawer={() => setIsDrawerOpen(true)} />

      <main className="pt-[150px] pb-32">
        {/* Header */}
        <header className="px-4 md:px-16 mb-32">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-10">
              <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-4">
                [BIOGRAPHY & CAPABILITIES]
              </span>
              <h1 className="font-anton text-6xl md:text-[120px] md:leading-[100px] text-[#ffdf81] uppercase tracking-tighter leading-[0.85] break-words">
                ABOUT
              </h1>
            </div>
          </div>
        </header>

        {/* Beyond The Code Section */}
        <section className="px-4 md:px-16 mb-32 border-t border-[#4d4635] pt-16">
          <div className="grid grid-cols-12 gap-6 items-start">
            <div className="col-span-12 md:col-span-4 mb-8 md:mb-0">
              <h2 className="font-anton text-3xl md:text-5xl text-[#e2e2e2] uppercase tracking-tight">
                SUMMARY
              </h2>
            </div>
            <div className="col-span-12 md:col-span-8 md:pl-8">
              <p className="font-sans text-xl text-[#c6c6c7] max-w-3xl mb-8">
                Full-stack developer who has independently designed and built a production forex SaaS platform end to end — Next.js/Express architecture, JWT authentication with role-based access control, PostgreSQL via Prisma, real-time messaging, and CI/CD pipelines.
              </p>
              <p className="font-sans text-base text-[#d0c6af] max-w-3xl">
                Comfortable owning a product from database schema to deployment, with a growing focus on trading-systems engineering in Python and quantitative API integrations (OANDA API).
              </p>
            </div>
          </div>
        </section>

        {/* Studio Image Break */}
        <section className="w-full mb-32 px-4 md:px-16">
          <div className="w-full h-[60vh] bg-[#2a2a2a] border border-[#99907b] relative overflow-hidden group">
            <img
              src="/images/joy_portrait.jpg"
              alt="Joy Krishna Basak Studio"
              className="w-full h-full object-cover opacity-85 mix-blend-luminosity grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuClkQLRaExHsISdVx5wv6QvWAGpNj4dfylMx4FFWcbYZWUMVekJKx2G7FOIv9_2cwnHLyl14smozQAPvmd9eA1tDbzBehKMs9XiYYs2VbGZ2qNxGvFLCpEKtQJoBIxbQmmFWZWim3kiZGqhYryS7xy5O0Atr3LXJVgsu5WZaMFUOsbWcF6Elm3STF6IfYk2NoH4uJkHNeFLegcPlJhwQjCSv8NfizHv6vqW_W09dlHPIw0VCbBKZ5Uv6o-diLOCjnOEog";
              }}
            />
            <div className="absolute bottom-6 left-6 bg-[#131313]/80 backdrop-blur-sm border border-[#4d4635] px-4 py-2 font-mono text-[11px] text-[#ffdf81] uppercase">
              JOY KRISHNA BASAK — FULL-STACK DEVELOPER (NEXT.JS / NODE.JS / PRISMA)
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section className="px-4 md:px-16 mb-32 border-t border-[#4d4635] pt-16">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-4 mb-8 md:mb-0">
              <h2 className="font-anton text-3xl md:text-5xl text-[#e2e2e2] uppercase tracking-tight">
                TECHNICAL SKILLS
              </h2>
              <p className="font-mono text-xs text-[#c6c6c7] mt-4 uppercase tracking-widest">
                Core Stack & Expertise
              </p>
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-b border-[#4d4635] py-8">
                <div className="border-b md:border-b-0 border-[#4d4635] pb-6 md:pb-0">
                  <span className="font-mono text-[11px] text-[#ffdf81] uppercase block mb-2">LANGUAGES & FRONTEND</span>
                  <p className="font-sans text-base text-[#e2e2e2]">JavaScript, TypeScript, Python, HTML5, CSS3</p>
                  <p className="font-sans text-sm text-[#d0c6af] mt-2">Next.js (App Router, ISR), React, Redux, React Native, Tailwind CSS, Material UI, Radix UI</p>
                </div>
                <div>
                  <span className="font-mono text-[11px] text-[#ffdf81] uppercase block mb-2">BACKEND, DB & SECURITY</span>
                  <p className="font-sans text-base text-[#e2e2e2]">Node.js, Express.js, REST APIs, Socket.io, Zod validation</p>
                  <p className="font-sans text-sm text-[#d0c6af] mt-2">PostgreSQL, Prisma ORM, MongoDB/Mongoose, MySQL, Firebase, JWT (Refresh Rotation), RBAC</p>
                </div>
                <div className="border-t border-[#4d4635] pt-6">
                  <span className="font-mono text-[11px] text-[#ffdf81] uppercase block mb-2">DEVOPS & WORKFLOW</span>
                  <p className="font-sans text-base text-[#e2e2e2]">Git/GitHub, GitHub Actions (CI/CD), Vercel, Render, Heroku, Netlify</p>
                </div>
                <div className="border-t border-[#4d4635] pt-6">
                  <span className="font-mono text-[11px] text-[#ffdf81] uppercase block mb-2">ALSO COMFORTABLE WITH</span>
                  <p className="font-sans text-base text-[#e2e2e2]">GraphQL, Google APIs, Payment Gateways, AWS, WordPress/Elementor, Vue.js, Angular, Django</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="px-4 md:px-16 mb-32 border-t border-[#4d4635] pt-16">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-4 mb-8 md:mb-0">
              <h2 className="font-anton text-3xl md:text-5xl text-[#e2e2e2] uppercase tracking-tight">
                EXPERIENCE
              </h2>
              <p className="font-mono text-xs text-[#c6c6c7] mt-4 uppercase tracking-widest">
                Career History
              </p>
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="relative pl-8 md:pl-12 border-l border-[#ffdf81]">
                <div className="absolute w-3 h-3 bg-[#ffdf81] -left-[6.5px] top-2 rounded-full shadow-[0_0_10px_#ffdf81]"></div>

                {/* Job 1 */}
                <div className="mb-12">
                  <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                    2025 — PRESENT | REMOTE, BANGLADESH
                  </span>
                  <h3 className="font-anton text-2xl md:text-3xl text-[#e2e2e2] uppercase tracking-tight mb-2">
                    Founding Member & Full-Stack Developer — Empire of Forex
                  </h3>
                  <p className="font-sans text-base text-[#c6c6c7] max-w-2xl leading-relaxed mb-4">
                    Independently designing, building, and operating a forex trading & investment SaaS platform, from data model to production deployment.
                  </p>
                  <ul className="space-y-2 font-sans text-sm text-[#d0c6af] list-disc pl-4">
                    <li>Architected full stack: Next.js frontend (Vercel), Express/Node.js backend (Render), PostgreSQL with Prisma ORM.</li>
                    <li>Built JWT auth system (16+ modules) with Axios refresh-token interceptors and Zod-validated auth flows.</li>
                    <li>Designed Role-Based Admin Management (SUPER_ADMIN, SIGNAL_ADMIN, CONTENT_ADMIN) with audit logging.</li>
                    <li>Built "Signal Desk": trading-signal management with Prisma schema, Zod validation, and React admin UI.</li>
                    <li>Implemented Socket.io + MongoDB real-time chat with JWT-authenticated WebSocket middleware.</li>
                    <li>Built multi-platform messaging integration layer for WhatsApp Business API, Facebook Messenger, Instagram DM, and Telegram Bot API.</li>
                    <li>Automated CI/CD using GitHub Actions with Vercel & Render hooks and ephemeral Postgres migration gating.</li>
                  </ul>
                </div>

                {/* Job 2 */}
                <div className="mb-12">
                  <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                    2023 — PRESENT | REMOTE
                  </span>
                  <h3 className="font-anton text-2xl md:text-3xl text-[#e2e2e2] uppercase tracking-tight mb-2">
                    Freelance WordPress Web Designer — Fiverr
                  </h3>
                  <p className="font-sans text-base text-[#c6c6c7] max-w-2xl leading-relaxed">
                    Delivered 5+ client projects, including a forex marketing landing page built with Elementor, Contact Form 7, and Polylang, achieving a 92% on-page SEO score.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Languages */}
        <section className="px-4 md:px-16 mb-32 border-t border-[#4d4635] pt-16">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-4 mb-8 md:mb-0">
              <h2 className="font-anton text-3xl md:text-5xl text-[#e2e2e2] uppercase tracking-tight">
                EDUCATION & LANGUAGES
              </h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="border-b border-[#4d4635] pb-8 mb-8">
                <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                  2020 — PRESENT
                </span>
                <h3 className="font-anton text-2xl text-[#e2e2e2] uppercase">
                  BSc in Mathematics — National University
                </h3>
                <p className="font-sans text-sm text-[#d0c6af] mt-1">CGPA: 3.07</p>
              </div>

              <div>
                <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest block mb-2">
                  LANGUAGES
                </span>
                <p className="font-sans text-base text-[#e2e2e2]">
                  Bangla (Native) &nbsp;|&nbsp; English (Fluent, written & spoken) &nbsp;|&nbsp; Urdu (Basic, spoken)
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <NavDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}

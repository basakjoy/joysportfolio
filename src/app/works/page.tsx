"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavDrawer from "@/components/NavDrawer";
import CaseStudyModal from "@/components/CaseStudyModal";
import { PROJECTS, Project } from "@/data/projects";

export default function WorksPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter || p.tags.some(t => t.toLowerCase().includes(filter));
  });

  return (
    <div className="flex flex-col min-h-screen">      <Header onOpenDrawer={() => setIsDrawerOpen(true)} />

      <main className="flex-grow pt-32 md:pt-48 pb-32 px-4 md:px-16">
        {/* Header */}
        <header className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[11px] text-[#ffdf81] uppercase tracking-widest">
              [PORTFOLIO ARCHIVE]
            </span>
          </div>
          <h1 className="font-anton text-6xl md:text-[120px] md:leading-[100px] text-[#ffdf81] uppercase leading-none break-words">
            SELECTED<br />WORKS
          </h1>
          <p className="font-sans text-xl text-[#d0c6af] mt-8 max-w-2xl">
            A curated catalog of high-performance digital experiences, WebGL spatial environments, and enterprise architectural software systems. Engineered for impact, designed with precision.
          </p>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-3 mt-10 border-t border-b border-[#4d4635] py-4 font-mono text-[11px] uppercase">
            {[
              { id: "all", label: "ALL WORKS" },
              { id: "fullstack", label: "FULLSTACK" },
              { id: "webgl", label: "WEBGL / SHADERS" },
              { id: "frontend", label: "FRONTEND" },
              { id: "systems", label: "SYSTEMS" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 border transition-all cursor-pointer ${
                  filter === tab.id
                    ? "border-[#ffdf81] bg-[#ffdf81] text-[#131313]"
                    : "border-[#4d4635] text-[#d0c6af] hover:border-[#ffdf81] hover:text-[#ffdf81]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Projects List Section */}
        <section className="flex flex-col border-t border-[#4d4635]">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="project-row group relative grid grid-cols-1 md:grid-cols-12 gap-6 py-12 border-b border-[#4d4635] cursor-pointer transition-all duration-300"
            >
              <div className="md:col-span-1 flex items-start">
                <span className="font-mono text-[11px] text-[#d0c6af] group-hover:text-[#131313] font-bold">
                  {project.id}
                </span>
              </div>
              <div className="md:col-span-4 flex flex-col justify-between z-10">
                <div>
                  <h2 className="project-title font-anton text-3xl md:text-5xl text-[#ffdf81] uppercase mb-4">
                    {project.title}
                  </h2>
                  <p className="project-desc font-sans text-base text-[#d0c6af] mb-6">
                    {project.summary}
                  </p>
                </div>
                <div className="font-mono text-xs text-[#d0c6af] group-hover:text-[#131313] tracking-widest uppercase">
                  {project.tags.join(" / ")}
                </div>
              </div>
              <div className="md:col-span-4 hidden md:block"></div>
              <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end z-10 mt-6 md:mt-0">
                <button className="inline-flex items-center gap-2 border border-[#ffdf81] px-4 py-2 font-mono text-xs text-[#ffdf81] group-hover:bg-[#131313] group-hover:text-[#ffdf81] transition-colors uppercase tracking-widest">
                  EXPLORE CASE STUDY
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </button>
              </div>

              {/* Hover Image Reveal */}
              <div className="project-image-hover hidden md:block absolute right-0 top-1/2 w-[30vw] h-[20vw] pointer-events-none z-0 pr-16">
                <div
                  className="w-full h-full bg-cover bg-center border border-[#ffdf81]/40 shadow-2xl"
                  style={{ backgroundImage: `url(${project.image})` }}
                ></div>
              </div>
            </article>
          ))}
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

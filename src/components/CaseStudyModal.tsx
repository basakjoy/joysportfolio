"use client";

import { useEffect } from "react";
import { Project } from "@/data/projects";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop active fixed inset-0 z-[100] bg-[#131313]/90 backdrop-blur-lg flex justify-center items-center p-4 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content relative w-full max-w-4xl max-h-[90vh] bg-[#1f1f1f] border border-[#ffdf81] p-6 md:p-10 overflow-y-auto shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#e2e2e2] hover:text-[#ffdf81] transition-colors"
        >
          <span className="material-symbols-outlined text-3xl">close</span>
        </button>

        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-[11px] text-[#ffdf81] border border-[#ffdf81] px-3 py-1 uppercase">
            {project.id}
          </span>
          <span className="font-mono text-[11px] text-[#d0c6af] uppercase">
            {project.year}
          </span>
        </div>

        <h2 className="font-anton text-4xl md:text-6xl text-[#ffdf81] uppercase leading-none mb-2">
          {project.title}
        </h2>
        <p className="font-sans text-xl text-[#e2e2e2] mb-8">{project.subtitle}</p>

        <div className="w-full h-64 md:h-96 border border-[#4d4635] overflow-hidden mb-8">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = project.fallbackImage;
            }}
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[#99907b] px-3 py-1 text-xs text-[#ffdf81] font-mono tracking-widest uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="border border-[#4d4635] p-4 text-center bg-[#1b1b1b]"
            >
              <div className="font-anton text-3xl text-[#ffdf81] mb-1">
                {m.value}
              </div>
              <div className="font-mono text-[11px] text-[#d0c6af] uppercase">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-b border-[#4d4635] py-8 mb-8">
          <div>
            <h4 className="font-mono text-[11px] text-[#ffdf81] uppercase mb-2">
              THE CHALLENGE
            </h4>
            <p className="font-sans text-base text-[#d0c6af] leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[11px] text-[#ffdf81] uppercase mb-2">
              THE ARCHITECTURAL SOLUTION
            </h4>
            <p className="font-sans text-base text-[#d0c6af] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-8">
          <h4 className="font-mono text-[11px] text-[#ffdf81] uppercase mb-4">
            KEY ARCHITECTURAL HIGHLIGHTS
          </h4>
          <ul className="space-y-3">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3 text-base text-[#d0c6af]">
                <span className="material-symbols-outlined text-[#ffdf81] text-sm mt-1">
                  check_circle
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Summary */}
        <div className="bg-[#1b1b1b] p-6 border border-[#4d4635]">
          <p className="font-sans text-base text-[#e2e2e2] italic">
            "{project.summary}"
          </p>
        </div>
      </div>
    </div>
  );
}

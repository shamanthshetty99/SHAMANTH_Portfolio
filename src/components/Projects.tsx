import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, BookOpen, Layers, X, CheckCircle2, Sparkles } from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 border-t border-outline-variant/10 max-w-7xl mx-auto px-6 md:px-12">
      {/* Section Header */}
      <div className="flex flex-col gap-4 mb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit mx-auto md:mx-0">
          <Layers size={11} className="text-primary" />
          <span className="font-mono text-[9px] font-bold text-primary tracking-wider uppercase">
            PORTFOLIO REEL
          </span>
        </div>
        <h2 className="font-sans text-3xl md:text-5xl font-bold tracking-tight text-on-surface">
          Featured <span className="text-primary font-extrabold">Developments</span>
        </h2>
        <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed mx-auto md:mx-0">
          Explore a selection of architectural solutions Shamanth engineered, bridging the gap between sophisticated deep-reasoning AI models, low-latency microservice syncing, and ergonomic, beautiful layouts.
        </p>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS_DATA.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="glass-card flex flex-col rounded-2xl overflow-hidden group border border-outline-variant/30 hover:border-primary/50 transition-all duration-400 cursor-pointer shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
          >
            {/* Project Image Frame */}
            <div className="relative h-48 md:h-52 overflow-hidden bg-black">
              <img
                src={project.heroImage}
                alt={project.title}
                className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-all duration-700 group-hover:scale-104"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/30 font-mono text-[8px] font-bold text-primary uppercase tracking-wide">
                  {project.category.split("&")[0].trim()}
                </span>
              </div>
            </div>

            {/* Project Summary */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2.5">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[8px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-sans text-base md:text-lg font-bold text-on-surface group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Action Trigger Link */}
              <div className="flex items-center gap-1 text-primary font-mono text-[10px] font-bold group-hover:underline mt-2">
                <span>EXPLORE STUDY</span>
                <BookOpen size={11} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Exquisite Study Detail Modal Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/85 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto glass-card rounded-2xl border border-outline-variant/40 shadow-2xl z-10 p-6 md:p-8 flex flex-col gap-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-on-surface-variant hover:text-primary p-1 rounded-full hover:bg-white/5 transition-all cursor-pointer z-20"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Header Image Header */}
              <div className="relative h-60 md:h-72 w-full rounded-xl overflow-hidden bg-black border border-outline-variant/20 shadow-inner">
                <img
                  src={selectedProject.heroImage}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 flex flex-col gap-1.5 max-w-xl">
                  <span className="font-mono text-[9px] font-extrabold text-tertiary uppercase tracking-widest bg-tertiary/10 border border-tertiary/20 px-2.5 py-0.5 rounded w-fit">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-sans text-xl md:text-3xl font-extrabold text-on-surface tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Core Layout Columns */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left Side: Narratives (Col-span 7) */}
                <div className="md:col-span-7 flex flex-col gap-6">
                  {/* Problem & Solution block */}
                  <div className="flex flex-col gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                    <span className="font-mono text-[10px] font-bold text-error tracking-wider uppercase">
                      The Problem Statement
                    </span>
                    <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
                    <span className="font-mono text-[10px] font-bold text-tertiary tracking-wider uppercase flex items-center gap-1">
                      <Sparkles size={12} /> The Solution Engine
                    </span>
                    <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>

                  {/* Architecture Description */}
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-[11px] font-bold text-secondary tracking-widest uppercase">
                      Architecture & Topologies
                    </h4>
                    <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      {selectedProject.architectureOverview}
                    </p>
                  </div>
                </div>

                {/* Right Side: Features & Tech (Col-span 5) */}
                <div className="md:col-span-5 flex flex-col gap-6">
                  {/* Technology details */}
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-[11px] font-bold text-primary tracking-widest uppercase">
                      Technologies Leveraged
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9px] font-bold px-2.5 py-1 rounded bg-primary/15 text-primary border border-primary/20 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bullet features list */}
                  <div className="flex flex-col gap-3">
                    <h4 className="font-mono text-[11px] font-bold text-tertiary tracking-widest uppercase">
                      Core Functional Accomplishments
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-on-surface-variant font-sans text-xs leading-relaxed">
                          <CheckCircle2 size={13} className="text-tertiary mt-0.5 shrink-0 fill-tertiary/10" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Real CTA anchor links */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-outline-variant/10">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-surface-container/60 hover:bg-surface-container border border-outline-variant/30 text-on-surface hover:text-primary hover:border-primary/50 font-mono text-[10px] font-bold px-4 py-2.5 rounded-lg transition-all"
                    >
                      <Github size={12} />
                      <span>CODE REPOSITORY</span>
                    </a>
                    <a
                      href={selectedProject.liveDemoUrl}
                      className="flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary-container font-mono text-[10px] font-bold px-4 py-2.5 rounded-lg hover:brightness-110 active:scale-98 transition-all"
                    >
                      <ExternalLink size={12} />
                      <span>LAUNCH DEMO</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

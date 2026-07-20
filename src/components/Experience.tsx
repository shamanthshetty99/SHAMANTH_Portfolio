import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Terminal, Code, Award, GraduationCap, Star, CheckCircle2, Calendar, Sparkles } from "lucide-react";
import { SHAMANTH_PROFILE } from "../data";

interface TimelineItem {
  id: string;
  date: string;
  title: string;
  type: "Education" | "Internship" | "Project" | "Achievement";
  subtitle: string;
  details: string;
  tags?: string[];
}

export default function Experience() {
  const [projectsCount, setProjectsCount] = useState(0);
  const [gitCount, setGitCount] = useState(0);
  const [certCount, setCertCount] = useState(0);

  useEffect(() => {
    const duration = 1500; // ms
    const steps = 60;
    const intervalTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setProjectsCount(Math.min(SHAMANTH_PROFILE.stats.projectsCompleted, Math.ceil((SHAMANTH_PROFILE.stats.projectsCompleted / steps) * step)));
      setGitCount(Math.min(SHAMANTH_PROFILE.stats.githubContributions, Math.ceil((SHAMANTH_PROFILE.stats.githubContributions / steps) * step)));
      setCertCount(Math.min(SHAMANTH_PROFILE.stats.certificationsCount, Math.ceil((SHAMANTH_PROFILE.stats.certificationsCount / steps) * step)));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const timelineItems: TimelineItem[] = [
    {
      id: "edu-college",
      date: "Nov 2022 - Sep 2026",
      title: "Bachelor of Engineering (B.E) in Computer Science and Design",
      type: "Education",
      subtitle: "Canara Engineering College",
      details: "Maintained a strong 8.26 CGPA. Deepened specialization in software engineering patterns, user-centered product design, algorithms, and modular full-stack architectures.",
      tags: ["Computer Science", "UI/UX Design", "Algorithms"]
    },
    {
      id: "intern-glowlogics",
      date: "Feb 2026 - May 2026",
      title: "Full Stack Java Developer Intern",
      type: "Internship",
      subtitle: "Glowlogics Solutions",
      details: "Developed robust backend REST APIs using Spring Boot and MySQL while contributing to responsive client components using React.js. Engaged in debugging, clean code practices, and Agile sprints.",
      tags: ["Spring Boot", "React.js", "REST APIs", "MySQL", "Git"]
    },
    {
      id: "proj-workhub",
      date: "Jan 2026",
      title: "WorkHub Project Delivery",
      type: "Project",
      subtitle: "Employee Self-Service Portal",
      details: "Created an enterprise-grade portal featuring automated vacation approval workflows, manager monitoring dashboards, and dynamic report generators.",
      tags: ["React", "Spring Boot", "PostgreSQL"]
    },
    {
      id: "proj-ragaamitra",
      date: "Sep 2025",
      title: "Ragaamitra App Innovation",
      type: "Project",
      subtitle: "AI Tabla Learning App",
      details: "Designed and built a mobile application featuring local microphone digital signal processing and real-time audio stroke analysis powered by TensorFlow Lite.",
      tags: ["Kotlin", "Android Studio", "TensorFlow Lite"]
    },
    {
      id: "proj-donor",
      date: "Aug 2024",
      title: "Precision Blood Donor Locator",
      type: "Project",
      subtitle: "Emergency Healthcare Platform",
      details: "Engineered emergency blood donor compatibility matching logic and integrated real-time geolocation API overlays to connect patients with donors instantaneously.",
      tags: ["Next.js", "Express.js", "MongoDB"]
    },
    {
      id: "edu-puc",
      date: "Jun 2021",
      title: "Completed PUC (Pre-University Education)",
      type: "Education",
      subtitle: "S.D.P.T PU College Kateel",
      details: "Focused on Physics, Chemistry, Mathematics, and Electronics (PCME) with rigorous foundational logical training.",
      tags: ["PCME", "Electronics", "Mathematics"]
    }
  ];

  const getTypeColor = (type: TimelineItem["type"]) => {
    switch (type) {
      case "Education": return "text-secondary bg-secondary/10 border-secondary/20";
      case "Internship": return "text-primary bg-primary/10 border-primary/20";
      case "Project": return "text-tertiary bg-tertiary/10 border-tertiary/20";
      case "Achievement": return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    }
  };

  return (
    <section id="experience" className="py-20 border-t border-outline-variant/10 max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side Unified Timeline (Col-span 7) */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
              <Terminal size={11} className="text-primary" />
              <span className="font-mono text-[9px] font-bold text-primary tracking-wider uppercase">
                CAREER CHRONOLOGY
              </span>
            </div>
            <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-tight text-on-surface">
              Unified <span className="text-primary font-extrabold">Timeline</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant max-w-xl leading-relaxed">
              Browse Shamanth's genuine academic credentials, professional developer internship, and core project release achievements.
            </p>
          </div>

          <div className="relative pl-6 border-l border-outline-variant/30 flex flex-col gap-6">
            {timelineItems.map((item) => (
              <div key={item.id} className="relative group">
                {/* Timeline Dot Indicator */}
                <div className="absolute -left-[30px] top-2.5 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/15 group-hover:scale-125 transition-all duration-300" />

                <div className="glass-card rounded-2xl p-5 border border-outline-variant/20 hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider border ${getTypeColor(item.type)}`}>
                        {item.type}
                      </span>
                      <h3 className="font-sans text-sm md:text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[9px] font-extrabold text-on-surface-variant bg-surface-container px-2 py-1 rounded-md flex items-center gap-1">
                      <Calendar size={10} className="text-primary" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <p className="font-sans text-xs font-semibold text-secondary mb-2">
                    {item.subtitle}
                  </p>

                  <p className="font-sans text-xs md:text-[13px] text-on-surface-variant/90 leading-relaxed">
                    {item.details}
                  </p>

                  {item.tags && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-surface-container/60 border border-outline-variant/10 text-[9px] font-mono font-bold text-on-surface-variant"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Bento Grid (Col-span 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary/10 border border-tertiary/20 w-fit">
              <Star size={11} className="text-tertiary" />
              <span className="font-mono text-[9px] font-bold text-tertiary tracking-wider uppercase">
                QUANTITATIVE DATA
              </span>
            </div>
            <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-tight text-on-surface">
              Milestones & <span className="text-tertiary font-extrabold">Impact</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed mt-1">
              An objective, quantitative index mapping Shamanth's academic commitment, open-source productivity, and enterprise engineering capabilities.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Projects Completed */}
            <div className="glass-card p-5 rounded-2xl text-center flex flex-col items-center justify-center border border-outline-variant/20 hover:border-primary/50 transition-all duration-300 gap-2">
              <Code size={20} className="text-primary" />
              <span className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
                {projectsCount}+
              </span>
              <span className="font-mono text-[8px] font-bold text-on-surface-variant uppercase tracking-wider">
                PROJECTS COMPLETED
              </span>
            </div>

            {/* GitHub Contributions */}
            <div className="glass-card p-5 rounded-2xl text-center flex flex-col items-center justify-center border border-outline-variant/20 hover:border-primary/50 transition-all duration-300 gap-2">
              <Terminal size={20} className="text-primary" />
              <span className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
                {gitCount}+
              </span>
              <span className="font-mono text-[8px] font-bold text-on-surface-variant uppercase tracking-wider">
                GITHUB CONTRIB.
              </span>
            </div>

            {/* Certifications */}
            <div className="glass-card p-5 rounded-2xl text-center flex flex-col items-center justify-center border border-outline-variant/20 hover:border-primary/50 transition-all duration-300 gap-2">
              <Award size={20} className="text-primary" />
              <span className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
                {certCount}+
              </span>
              <span className="font-mono text-[8px] font-bold text-on-surface-variant uppercase tracking-wider">
                CERTIFICATIONS
              </span>
            </div>

            {/* Overall CGPA */}
            <div className="glass-card p-5 rounded-2xl text-center flex flex-col items-center justify-center border border-outline-variant/20 hover:border-primary/50 transition-all duration-300 gap-2">
              <GraduationCap size={20} className="text-primary" />
              <span className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
                {SHAMANTH_PROFILE.stats.cgpa}
              </span>
              <span className="font-mono text-[8px] font-bold text-on-surface-variant uppercase tracking-wider">
                OVERALL CGPA
              </span>
            </div>

            {/* Top Project Rank (Col-span 2) */}
            <div className="col-span-2 glass-card p-5 rounded-2xl text-center flex flex-col items-center justify-center border border-outline-variant/20 hover:border-primary/50 transition-all duration-300 gap-1 bg-gradient-to-tr from-surface-container-low to-surface-container-high/40">
              <Star size={16} className="text-primary fill-primary/10" />
              <span className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
                {SHAMANTH_PROFILE.stats.projectRank}
              </span>
              <span className="font-mono text-[8px] font-bold text-on-surface-variant uppercase tracking-wider">
                TOP FINAL YEAR PROJECT RANK
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

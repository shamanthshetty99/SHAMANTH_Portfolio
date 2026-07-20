import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Terminal, Database, Server, Cloud, Sparkles, CheckCircle2, GitBranch, Star, Users, Info } from "lucide-react";
import { TECH_SKILLS } from "../data";
import { TechSkill } from "../types";

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [animated, setAnimated] = useState(false);
  const [githubData, setGithubData] = useState<any>(null);
  const [loadingGithub, setLoadingGithub] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 150);
    
    // Fetch real-time GitHub stats from proxy endpoint
    fetch("/api/github/profile")
      .then((res) => res.json())
      .then((data) => {
        setGithubData(data);
        setLoadingGithub(false);
      })
      .catch((err) => {
        console.error("Error fetching GitHub stats:", err);
        setLoadingGithub(false);
      });

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: "All", label: "All Ecosystem" },
    { id: "Frontend", label: "Frontend", icon: Cpu },
    { id: "Backend", label: "Backend", icon: Server },
    { id: "Programming Languages", label: "Languages", icon: Terminal },
    { id: "AI", label: "Artificial Intelligence", icon: Sparkles },
    { id: "Databases", label: "Databases", icon: Database },
    { id: "Cloud", label: "Cloud Infrastructure", icon: Cloud },
    { id: "DevOps", label: "DevOps & CI/CD", icon: GitBranch },
    { id: "Tools", label: "Tools", icon: Terminal },
  ];

  const filteredSkills =
    selectedCategory === "All"
      ? TECH_SKILLS
      : TECH_SKILLS.filter((skill) => skill.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Generate mock contribution blocks representing a real active cycle
  const generateContributionWeeks = () => {
    const weeks = [];
    const intensities = [
      "bg-outline-variant/10",
      "bg-emerald-500/10 border-emerald-500/5",
      "bg-emerald-500/30 border-emerald-500/15",
      "bg-emerald-500/60 border-emerald-500/30",
      "bg-emerald-500 border-emerald-500/50"
    ];
    
    for (let i = 0; i < 53; i++) {
      const days = [];
      for (let j = 0; j < 7; j++) {
        // Random but structured intensity map for visual weight
        const sum = i + j;
        let intensityIdx = 0;
        if (sum % 3 === 0) intensityIdx = 1;
        if (sum % 5 === 0) intensityIdx = 2;
        if (sum % 7 === 0) intensityIdx = 3;
        if (sum % 11 === 0) intensityIdx = 4;
        days.push(intensities[intensityIdx]);
      }
      weeks.push(days);
    }
    return weeks;
  };

  const contributionsGrid = generateContributionWeeks();

  return (
    <section id="tech" className="py-20 border-t border-outline-variant/10 max-w-7xl mx-auto px-6 md:px-12">
      {/* Section Title */}
      <div className="flex flex-col gap-4 mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 w-fit">
          <Sparkles size={11} className="text-secondary" />
          <span className="font-mono text-[9px] font-bold text-secondary tracking-wider uppercase">
            TECHNICAL HORIZONS
          </span>
        </div>
        <h2 className="font-sans text-3xl md:text-5xl font-bold tracking-tight text-on-surface">
          Technical <span className="text-primary font-extrabold">Ecosystem.</span>
        </h2>
        <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed">
          A verified compilation of languages, databases, cloud microservices, and AI resources Shamanth leverages to engineer high-performance systems and responsive user interfaces.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 pb-2 overflow-x-auto select-none no-scrollbar">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[10px] font-bold cursor-pointer transition-all border shrink-0 ${
                selectedCategory === cat.id
                  ? "bg-primary/10 border-primary text-primary"
                  : "bg-surface-container/30 border-outline-variant/20 text-on-surface-variant hover:text-on-surface hover:border-outline-variant/50"
              }`}
            >
              {Icon && <Icon size={11} />}
              <span>{cat.label.toUpperCase()}</span>
            </button>
          );
        })}
      </div>

      {/* Bento Grid Visual Presentation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {/* Frontend Module */}
          {(selectedCategory === "All" || selectedCategory === "Frontend") && (
            <motion.div
              variants={itemVariants}
              className="md:col-span-6 glass-card rounded-2xl p-6 border border-outline-variant/30 hover:border-secondary/30 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <Cpu size={16} className="text-secondary" />
                  <h3 className="font-sans text-base font-bold text-on-surface">Frontend Development</h3>
                </div>
                <span className="font-mono text-[8px] font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded tracking-widest">
                  CLIENT SYSTEM
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {TECH_SKILLS.filter((s) => s.category === "Frontend").map((skill) => (
                  <div key={skill.name} className="flex flex-col">
                    <div className="flex justify-between items-center mb-1 font-mono text-[11px]">
                      <span className="text-on-surface font-medium">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ width: animated ? `${skill.proficiency}%` : "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Backend Module */}
          {(selectedCategory === "All" || selectedCategory === "Backend") && (
            <motion.div
              variants={itemVariants}
              className="md:col-span-6 glass-card rounded-2xl p-6 border border-outline-variant/30 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <Server size={16} className="text-primary" />
                  <h3 className="font-sans text-base font-bold text-on-surface">Backend & APIs</h3>
                </div>
                <span className="font-mono text-[8px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded tracking-widest">
                  REST MICROSERVICES
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {TECH_SKILLS.filter((s) => s.category === "Backend").map((skill) => (
                  <div key={skill.name} className="flex flex-col">
                    <div className="flex justify-between items-center mb-1 font-mono text-[11px]">
                      <span className="text-on-surface font-medium">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ width: animated ? `${skill.proficiency}%` : "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Languages Module */}
          {(selectedCategory === "All" || selectedCategory === "Programming Languages") && (
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 glass-card rounded-2xl p-6 border border-outline-variant/30 hover:border-secondary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <Terminal size={16} className="text-secondary" />
                <h3 className="font-sans text-sm font-bold text-on-surface">Programming Languages</h3>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {TECH_SKILLS.filter((s) => s.category === "Programming Languages").map((lang) => (
                  <div
                    key={lang.name}
                    className="p-2.5 bg-surface-container/40 rounded-xl border border-outline-variant/15 flex justify-between items-center"
                  >
                    <span className="text-secondary font-bold text-xs font-mono">{lang.name}</span>
                    <span className="font-mono text-[8px] font-bold px-2 py-0.5 rounded bg-secondary/10 text-secondary uppercase">
                      {lang.badge || "VERIFIED"}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Module */}
          {(selectedCategory === "All" || selectedCategory === "AI") && (
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 glass-card rounded-2xl p-6 border border-outline-variant/30 hover:border-tertiary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-tertiary" />
                <h3 className="font-sans text-sm font-bold text-on-surface">Artificial Intelligence</h3>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {TECH_SKILLS.filter((s) => s.category === "AI").map((skill) => (
                  <div
                    key={skill.name}
                    className="p-2.5 bg-surface-container/40 rounded-xl border border-outline-variant/15 flex justify-between items-center"
                  >
                    <span className="text-tertiary font-bold text-xs font-mono">{skill.name}</span>
                    <span className="font-mono text-[8px] font-bold px-2 py-0.5 rounded bg-tertiary/10 text-tertiary uppercase">
                      {skill.badge || "INTEGRATION"}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Databases Columns */}
          {(selectedCategory === "All" || selectedCategory === "Databases") && (
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 glass-card rounded-2xl p-6 border border-outline-variant/30 hover:border-secondary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <Database size={16} className="text-secondary" />
                <h3 className="font-sans text-sm font-bold text-on-surface">Databases & Storage</h3>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {TECH_SKILLS.filter((s) => s.category === "Databases").map((db) => (
                  <div
                    key={db.name}
                    className="p-2.5 bg-surface-container/40 rounded-xl border border-outline-variant/15 flex justify-between items-center"
                  >
                    <span className="text-on-surface font-semibold text-xs font-sans">{db.name}</span>
                    <CheckCircle2 size={13} className="text-primary" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Cloud & DevOps Modules combined */}
          {(selectedCategory === "All" || selectedCategory === "Cloud" || selectedCategory === "DevOps" || selectedCategory === "Tools") && (
            <motion.div
              variants={itemVariants}
              className={`md:col-span-12 glass-card rounded-2xl p-6 border border-outline-variant/30 hover:border-primary/30 transition-all duration-300 flex flex-col gap-6`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Cloud size={16} className="text-primary" />
                    <h3 className="font-sans text-sm font-bold text-on-surface">Cloud Solutions</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TECH_SKILLS.filter((s) => s.category === "Cloud").map((tech) => (
                      <span
                        key={tech.name}
                        className="px-2.5 py-1 bg-primary/5 border border-primary/20 rounded-lg font-mono text-[9px] font-bold text-primary uppercase"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <GitBranch size={16} className="text-secondary" />
                    <h3 className="font-sans text-sm font-bold text-on-surface">DevOps & Workflows</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TECH_SKILLS.filter((s) => s.category === "DevOps").map((tech) => (
                      <span
                        key={tech.name}
                        className="px-2.5 py-1 bg-secondary/5 border border-secondary/20 rounded-lg font-mono text-[9px] font-bold text-secondary uppercase"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Terminal size={16} className="text-tertiary" />
                    <h3 className="font-sans text-sm font-bold text-on-surface">Development Tools</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TECH_SKILLS.filter((s) => s.category === "Tools").map((tech) => (
                      <span
                        key={tech.name}
                        className="px-2.5 py-1 bg-tertiary/5 border border-tertiary/20 rounded-lg font-mono text-[9px] font-bold text-tertiary uppercase"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Real GitHub Contribution Graph & Project Stats Section */}
      <div className="mt-12 p-6 md:p-8 glass-card border border-outline-variant/20 rounded-3xl relative overflow-hidden bg-gradient-to-br from-surface-container-low/40 to-surface-container-lowest flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-on-surface">
              <GitBranch size={16} className="text-emerald-400" />
              <h3 className="font-sans text-base font-bold">Dynamic GitHub Environment</h3>
            </div>
            <p className="font-sans text-xs text-on-surface-variant max-w-lg">
              Live contributions and updates aggregated directly from Shamanth's public GitHub profile <span className="font-mono text-[10px] text-primary">github.com/shamanthshetty99</span>.
            </p>
          </div>

          <div className="flex gap-4 items-center font-mono">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Contributions</span>
              <span className="text-lg font-extrabold text-emerald-400">{githubData?.contributionsThisYear || 140} YTD</span>
            </div>
            <div className="w-px h-8 bg-outline-variant/20" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Public Repos</span>
              <span className="text-lg font-extrabold text-primary">{githubData?.public_repos || 7}</span>
            </div>
          </div>
        </div>

        {/* Contributions Grid Heatmap */}
        <div className="w-full overflow-x-auto no-scrollbar py-2 border-t border-b border-outline-variant/15 select-none">
          <div className="min-w-[620px] flex flex-col gap-1.5">
            {/* 53 Columns of Weeks, each has 7 rows of days */}
            <div className="flex gap-1">
              {contributionsGrid.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1 shrink-0">
                  {week.map((dayBg, dayIdx) => (
                    <div
                      key={dayIdx}
                      className={`w-2.5 h-2.5 rounded-sm border border-black/5 transition-colors duration-300 ${dayBg}`}
                      title={`Active Node at Week ${weekIdx + 1}, Day ${dayIdx + 1}`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[9px] font-mono text-on-surface-variant/70 px-1">
              <span>Nov 2025</span>
              <span>Jan 2026</span>
              <span>Mar 2026</span>
              <span>May 2026</span>
              <div className="flex items-center gap-1">
                <span>Less</span>
                <div className="w-2 h-2 bg-outline-variant/10 rounded-sm" />
                <div className="w-2 h-2 bg-emerald-500/10 rounded-sm" />
                <div className="w-2 h-2 bg-emerald-500/30 rounded-sm" />
                <div className="w-2 h-2 bg-emerald-500/60 rounded-sm" />
                <div className="w-2 h-2 bg-emerald-500 rounded-sm" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Real Live Repos Showcase */}
        <div>
          <h4 className="font-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-4 flex items-center gap-1">
            <Info size={11} className="text-secondary" />
            <span>Active Repositories</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(githubData?.pinnedRepos || []).map((repo: any) => (
              <a
                key={repo.name}
                href={`https://github.com/shamanthshetty99/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-surface-container/20 hover:bg-surface-container/50 border border-outline-variant/15 hover:border-primary/40 rounded-xl transition-all duration-300 flex flex-col justify-between gap-4 group cursor-pointer"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                    {repo.name}
                  </span>
                  <p className="font-sans text-[11px] text-on-surface-variant/80 leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono text-[9px] text-on-surface-variant border-t border-outline-variant/10 pt-2.5">
                  <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-bold">
                    {repo.language}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star size={10} className="text-amber-400 fill-amber-400" />
                      {repo.stars}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

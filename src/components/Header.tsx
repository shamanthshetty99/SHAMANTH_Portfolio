import { useState } from "react";
import { Menu, X, Terminal, BrainCircuit, Sparkles } from "lucide-react";
import { SHAMANTH_PROFILE } from "../data";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onToggleAssistant: () => void;
  assistantOpen: boolean;
}

export default function Header({
  activeSection,
  onNavigate,
  onToggleAssistant,
  assistantOpen,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "tech", label: "Ecosystem" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-40 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20">
      <div className="flex justify-between items-center px-6 md:px-12 h-16 w-full max-w-7xl mx-auto">
        {/* Brand / Logo */}
        <button
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 group-hover:border-primary transition-colors duration-300">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB91BiatOH0YEzlv6vhEjYYaSNnmGI18DuQlD-04NfEE1LL2Oxzjl6pKB_kE-KkaiRxEOAEFewrDANX48GdcJkDCuKrQyGfrpqTiAfV8nxRsvy1rrt7wS3G3yl7vrjDusDZ2eEQDn7zJa_RUTtiFULI1SrZGoalZDnGwP6YWDAUaVg1QLUdOMTtkYgocYJEpQnxbXfQLgqOaEsoNtI7WFP061Zeae7oK-P-1veAnqAtfHqqMV8hs0vpOA"
              alt={SHAMANTH_PROFILE.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-mono text-sm font-bold tracking-widest text-primary transition-transform group-hover:scale-105">
            SS.
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-mono text-xs">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`transition-colors duration-300 relative py-1 cursor-pointer hover:text-primary uppercase ${
                activeSection === item.id
                  ? "text-primary font-bold"
                  : "text-on-surface-variant font-medium"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-primary rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Available for Projects Badge */}
          <div className="hidden lg:flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-widest">Available for Projects</span>
          </div>

          {/* Real AI Assistant toggle */}
          <button
            onClick={onToggleAssistant}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] font-semibold transition-all cursor-pointer ${
              assistantOpen
                ? "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(99,102,241,0.25)]"
                : "bg-surface-container/40 border-outline-variant/30 text-on-surface hover:border-primary/50"
            }`}
          >
            <BrainCircuit size={14} className={assistantOpen ? "animate-pulse" : ""} />
            <span className="hidden sm:inline">AI COMPILER</span>
            <Sparkles size={11} className="text-tertiary" />
          </button>

          {/* Hamburger Menu (Mobile Only) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-on-surface hover:text-primary transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-surface-container border-b border-outline-variant/30 shadow-2xl py-6 px-6 flex flex-col gap-4 z-50 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left font-mono text-xs uppercase py-2 cursor-pointer transition-colors ${
                activeSection === item.id
                  ? "text-primary font-bold border-l-2 border-primary pl-2"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

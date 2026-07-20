import { useState, useEffect } from "react";
import { Sparkles, Terminal, Cpu, Layers, Award, ShieldCheck, Heart } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import AIAssistantWidget from "./components/AIAssistantWidget";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Trigger quick top-screen floating notification
  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 4500);
  };

  // Real-time active viewport scroll monitor
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "tech", "projects", "experience", "certifications", "contact"];
      const scrollPos = window.scrollY + 180; // offset for header height and precision

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    triggerNotification("🚀 System online. All sub-modules compile green.");
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-on-background selection:bg-cyan-500/30 selection:text-cyan-400 overflow-x-hidden">
      
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>
      
      {/* Dynamic Floating Toast Notifications */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 animate-slide-in max-w-sm">
          <div className="flex items-center gap-2.5 px-4.5 py-3.5 glass-card rounded-xl border border-primary/35 shadow-xl backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <p className="font-mono text-[10px] md:text-xs font-bold text-on-surface uppercase tracking-wider">
              {notification}
            </p>
          </div>
        </div>
      )}

      {/* Sticky Header Navigation */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onToggleAssistant={() => setAssistantOpen(!assistantOpen)}
        assistantOpen={assistantOpen}
      />

      {/* Main Narrative Scroll Layout */}
      <main className="w-full relative">
        <Hero
          onNavigate={handleNavigate}
          onOpenAssistant={() => setAssistantOpen(true)}
        />
        <TechStack />
        <Projects />
        <Experience />
        <Certifications />
        <Contact onSubmissionSuccess={() => triggerNotification("📬 Inbox submission synced successfully!")} />
      </main>

      {/* Bottom Sticky Copyright and Links Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Interactive AI Software Agent Chat Drawer */}
      <AIAssistantWidget
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
}

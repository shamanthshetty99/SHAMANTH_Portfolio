import { motion } from "motion/react";
import { ArrowRight, Terminal, Layers, Cloud, BrainCircuit, FileDown, CheckCircle2 } from "lucide-react";
import { SHAMANTH_PROFILE } from "../data";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenAssistant: () => void;
}

export default function Hero({ onNavigate, onOpenAssistant }: HeroProps) {
  // Animation presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const floatVariants = (duration: number = 6, delay: number = 0) => ({
    animate: {
      y: [0, -12, 0],
      rotate: [0, 2, 0],
      transition: {
        duration,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut",
        delay,
      },
    },
  });

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden hero-mesh max-w-7xl mx-auto px-6 md:px-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
        {/* Hero Narrative Side */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col gap-6"
        >
          {/* Availability Tag */}
          <motion.div variants={itemVariants} className="flex items-center gap-2.5">
            <span className="w-10 h-[1.5px] bg-tertiary rounded-full"></span>
            <span className="font-mono text-[10px] md:text-xs font-semibold tracking-widest text-tertiary flex items-center gap-1.5 uppercase">
              <span className="w-2 h-2 rounded-full bg-tertiary animate-ping absolute"></span>
              <span className="w-2 h-2 rounded-full bg-tertiary"></span>
              AVAILABLE FOR NEW OPPORTUNITIES
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3">
            <h1 className="font-sans text-4xl md:text-6xl font-bold tracking-tight text-on-surface leading-tight">
              Hi, I'm <span className="text-primary font-extrabold relative">Shamanth Shetty</span>
            </h1>
            <p className="font-sans text-lg md:text-xl font-semibold text-secondary leading-normal">
              Full Stack Java Developer | AI Software Engineer | Spring Boot | React | Cloud
            </p>
          </motion.div>

          {/* Biography */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed font-normal"
          >
            {SHAMANTH_PROFILE.bio}
          </motion.p>

          {/* CTA Group */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-2">
            <button
              onClick={() => onNavigate("projects")}
              className="bg-primary text-on-primary-container font-mono text-xs font-bold px-6 py-3 rounded-lg hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer shadow-[0_4px_25px_-5px_rgba(99,102,241,0.4)]"
            >
              VIEW PROJECTS
            </button>
            <a
              href="/Shamanth_Shetty_Resume.pdf"
              download="Shamanth_Shetty_Resume.pdf"
              className="flex items-center gap-2 bg-transparent border border-outline-variant/30 text-on-surface hover:border-primary/50 font-mono text-xs font-semibold px-5 py-3 rounded-lg hover:bg-white/5 active:scale-98 transition-all"
            >
              <FileDown size={14} />
              DOWNLOAD RESUME
            </a>
            <button
              onClick={() => onNavigate("contact")}
              className="flex items-center gap-2 text-primary font-mono text-xs font-bold hover:underline py-3 px-3 cursor-pointer group"
            >
              <span>CONTACT ME</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Key Framework Badges */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5 mt-4">
            <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold">
              Spring Boot
            </span>
            <span className="px-3 py-1 bg-tertiary/10 border border-tertiary/20 text-tertiary rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold">
              React.js
            </span>
            <span className="px-3 py-1 bg-secondary/10 border border-secondary/20 text-secondary rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold">
              AWS Cloud
            </span>
            <span className="px-3 py-1 bg-surface-container-high/40 border border-outline-variant/30 text-on-surface-variant rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold">
              Google AI
            </span>
            <span className="px-3 py-1 bg-error-container/10 border border-error-container/20 text-error rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold">
              Microservices
            </span>
          </motion.div>
        </motion.div>

        {/* Floating Code Visualizer Side */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
          <div className="relative w-full aspect-square max-w-[380px] md:max-w-[420px] mx-auto">
            {/* Cinematic Glass Container Frame */}
            <div className="absolute inset-0 glass-card rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center border border-primary/10">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgJyP1SpEfiuDsgXgqXRsxqELYoDyzpNeRmvzPPRmfdmSEO-n9d8g3EFTrolwFSYvbHH9QjT3InjPP7mR8SKa3MfFM_Ncct-1_KMQHIo8agvx5iqY4TLupPS8E1dRHHy3MFbB4uKaPDh3SAsKVe1-VoD8HewS6MIRVgaZtPu1vRK_YXx7CuqM_tA2VzExOFsUXf2feP1wXz0iSks8xhOVPPiYXvE1lpQG3JkyJ56Id15Vjch7xrRJbrw"
                alt="High tech developer workspace rendering"
                className="w-full h-full object-cover opacity-50 select-none scale-102"
                referrerPolicy="no-referrer"
              />
              
              {/* Internal Floating UI Element 1: Status Bar */}
              <motion.div
                variants={floatVariants(6, 0.5)}
                animate="animate"
                className="absolute top-6 left-6 p-3.5 glass-card rounded-xl border border-tertiary/20 max-w-[140px] shadow-lg backdrop-blur-md"
              >
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                  <span className="font-mono text-[7px] font-bold text-on-surface tracking-wider uppercase">
                    SYSTEMS STABLE
                  </span>
                </div>
                <div className="h-1 w-full bg-outline-variant/30 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-tertiary rounded-full" />
                </div>
              </motion.div>
            </div>

            {/* Floating Tech Node 1: Terminal */}
            <motion.button
              onClick={onOpenAssistant}
              variants={floatVariants(5, 0)}
              animate="animate"
              className="absolute -top-5 -right-5 w-14 h-14 glass-card rounded-2xl flex items-center justify-center animate-float shadow-xl border border-primary/30 hover:border-primary active:scale-95 cursor-pointer"
              title="Open AI Compiler Assistant"
            >
              <Terminal size={22} className="text-primary animate-pulse" />
            </motion.button>

            {/* Floating Tech Node 2: Stack layers */}
            <motion.div
              variants={floatVariants(7, 2)}
              animate="animate"
              className="absolute top-1/2 -left-8 w-16 h-16 glass-card rounded-full flex items-center justify-center animate-float-delayed shadow-xl border border-secondary/30"
            >
              <Layers size={22} className="text-secondary" />
            </motion.div>

            {/* Floating Tech Node 3: Psychology / Cognitive */}
            <motion.div
              variants={floatVariants(6.5, 1.5)}
              animate="animate"
              className="absolute -bottom-3 right-8 w-12 h-12 glass-card rounded-xl flex items-center justify-center animate-float shadow-lg border border-tertiary/30"
            >
              <BrainCircuit size={18} className="text-tertiary" />
            </motion.div>

            {/* Floating Tech Node 4: Cloud */}
            <motion.div
              variants={floatVariants(8, 3.5)}
              animate="animate"
              className="absolute bottom-1/4 -right-4 w-10 h-10 glass-card rounded-full flex items-center justify-center animate-float-delayed shadow-lg border border-error-container/30"
            >
              <Cloud size={16} className="text-error" />
            </motion.div>
          </div>

          {/* Deep decorative workspace glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />
        </div>
      </div>
    </section>
  );
}

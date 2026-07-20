import { Github, Linkedin, Twitter, FileText, Heart } from "lucide-react";
import { SHAMANTH_PROFILE } from "../data";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full py-12 border-t border-outline-variant/10 bg-surface-container-lowest mt-16">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 max-w-7xl mx-auto gap-6">
        {/* Brand / Logo */}
        <button
          onClick={() => onNavigate("hero")}
          className="font-mono text-xs font-bold tracking-widest text-primary hover:scale-105 transition-transform cursor-pointer uppercase"
        >
          SS. Portfolio
        </button>

        {/* Copyright */}
        <p className="font-sans text-xs text-on-surface-variant flex items-center gap-1.5 text-center">
          <span>© {new Date().getFullYear()} Shamanth Shetty. Built with precision and</span>
          <Heart size={10} className="text-error fill-error animate-pulse" />
        </p>

        {/* Social Links */}
        <div className="flex gap-6 font-mono text-[10px] tracking-wider uppercase">
          <a
            href={SHAMANTH_PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-secondary transition-colors duration-300"
          >
            <Github size={12} />
            <span>GitHub</span>
          </a>
          <a
            href={SHAMANTH_PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-secondary transition-colors duration-300"
          >
            <Linkedin size={12} />
            <span>LinkedIn</span>
          </a>
          <a
            href={SHAMANTH_PROFILE.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-secondary transition-colors duration-300"
          >
            <Twitter size={12} />
            <span>Twitter</span>
          </a>
          <a
            href="/Shamanth_Shetty_Resume.pdf"
            download="Shamanth_Shetty_Resume.pdf"
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-secondary transition-colors duration-300"
          >
            <FileText size={12} />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

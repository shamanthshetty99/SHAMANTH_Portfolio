import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, BrainCircuit, Terminal, ArrowRight, CornerDownLeft, Command } from "lucide-react";

interface AIAssistantWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAssistantWidget({ isOpen, onClose }: AIAssistantWidgetProps) {
  const [messages, setMessages] = useState<Array<{ role: "user" | "model"; content: string }>>([
    {
      role: "model",
      content: `🤖 **System Boot Complete. Systems Stable.**\n\nHello! I am Shamanth's virtual **AI Software Engineering Assistant**.\n\nYou can chat with me live to query details about Shamanth's credentials, microservice pipelines, react code snippets, or ask me to draft a clean-code Java refactoring proposal! What are we optimizing today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompts
  const suggestions = [
    "What is Shamanth's core experience?",
    "Explain the Ragaamitra DSP project",
    "Show me a clean Spring Boot controller",
    "Are you available for engineering roles?",
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    if (!textToSend) {
      setInput("");
    }

    const newUserMessage = { role: "user" as const, content: text };
    setMessages((prev) => [...prev, newUserMessage]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.slice(1), // omit greeting if desired, or send full list
        }),
      });

      if (!response.ok) throw new Error("Connection failed");
      const data = await response.json();

      setMessages((prev) => [...prev, { role: "model", content: data.reply }]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "🤖 *System Error:* Unable to establish contact with core reasoning model. Check if server API keys are defined.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Quick markdown inline formatting (Bold, code blocks, bullet points)
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      
      // Header matching
      if (trimmed.startsWith("### ")) {
        return <h4 key={idx} className="font-sans text-sm font-bold text-primary mt-3 mb-1.5">{trimmed.substring(4)}</h4>;
      }
      if (trimmed.startsWith("## ")) {
        return <h3 key={idx} className="font-sans text-base font-bold text-on-surface mt-4 mb-2">{trimmed.substring(3)}</h3>;
      }
      
      // List matching
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return (
          <div key={idx} className="flex gap-2 items-start pl-2 my-1 text-xs text-on-surface-variant leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
            <span>{trimmed.substring(2)}</span>
          </div>
        );
      }
      
      // Code block matching
      if (trimmed.startsWith("```")) {
        return null; // hide triple backtick lines
      }

      // Check if code line
      if (line.startsWith("    ") || line.startsWith("\t") || (trimmed.includes("{") && (trimmed.includes("}") || trimmed.includes(";")))) {
        return (
          <pre key={idx} className="my-2 p-3 bg-black border border-outline-variant/20 rounded-lg text-[10px] md:text-xs font-mono text-secondary overflow-x-auto leading-relaxed">
            <code>{line}</code>
          </pre>
        );
      }

      // Inline code highlights `code`
      const parts = line.split("`");
      const renderedLine = parts.map((part, pIdx) => {
        if (pIdx % 2 === 1) {
          return <code key={pIdx} className="px-1.5 py-0.5 bg-black text-secondary border border-outline-variant/15 rounded text-[11px] font-mono">{part}</code>;
        }
        
        // Inline bold formats **bold**
        const bParts = part.split("**");
        return bParts.map((bPart, bIdx) => {
          if (bIdx % 2 === 1) {
            return <strong key={bIdx} className="text-on-surface font-extrabold">{bPart}</strong>;
          }
          return bPart;
        });
      });

      return (
        <p key={idx} className="text-xs md:text-sm text-on-surface-variant leading-relaxed font-normal my-1.5">
          {renderedLine}
        </p>
      );
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay background blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/60 backdrop-blur-sm cursor-pointer"
          />

          {/* Assistant Side Panel Drawer */}
          <motion.div
            initial={{ x: "100%", opacity: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="relative w-full max-w-lg h-full bg-[#0a0a0c]/98 border-l border-outline-variant/30 shadow-2xl flex flex-col justify-between z-10"
          >
            {/* Header */}
            <div className="p-4 md:p-6 border-b border-outline-variant/20 flex justify-between items-center bg-[#0d0d10]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center text-primary relative">
                  <span className="w-2.5 h-2.5 rounded-full bg-tertiary absolute -top-0.5 -right-0.5 animate-pulse" />
                  <BrainCircuit size={20} className="animate-pulse" />
                </div>
                <div>
                  <h3 className="font-sans text-sm md:text-base font-bold text-on-surface flex items-center gap-1.5">
                    AI Coding Assistant <span className="font-mono text-[8px] px-1.5 py-0.5 rounded bg-primary/10 border border-primary/25 font-extrabold text-primary uppercase">v1.2</span>
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                    <span className="font-mono text-[9px] font-extrabold tracking-wider text-on-surface-variant uppercase">
                      SYSTEMS COMPILING ONLINE
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-on-surface-variant hover:text-primary p-1.5 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close panel"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body Scroll Frame */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6 scrollbar-thin">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3.5 max-w-[85%] ${
                    msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  {/* Chat Icon Avatar */}
                  <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border ${
                    msg.role === "user"
                      ? "bg-secondary/15 border-secondary text-secondary"
                      : "bg-primary/15 border-primary text-primary"
                  }`}>
                    {msg.role === "user" ? <Terminal size={14} /> : <BrainCircuit size={14} />}
                  </div>

                  {/* Message Bubble Container */}
                  <div className={`p-4 rounded-2xl border flex flex-col font-sans ${
                    msg.role === "user"
                      ? "bg-secondary/5 border-secondary/20 text-on-surface rounded-tr-none"
                      : "bg-primary/5 border-primary/20 text-on-surface rounded-tl-none bg-gradient-to-br from-surface-container-low/20 to-[#0e0e11]"
                  }`}>
                    {renderMessageContent(msg.content)}
                  </div>
                </div>
              ))}

              {/* Waiting compiler load indicator */}
              {loading && (
                <div className="flex gap-3.5 max-w-[85%] mr-auto items-center">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center text-primary animate-spin">
                    <BrainCircuit size={14} />
                  </div>
                  <div className="flex items-center gap-2 px-4 py-3 bg-primary/5 border border-primary/15 rounded-2xl rounded-tl-none font-mono text-[10px] text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                    <span>PARSING SOURCE CODES...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions Block & Quick Prompts */}
            <div className="p-4 md:px-6 md:pb-3 border-t border-outline-variant/10 flex flex-col gap-3">
              <span className="font-mono text-[9px] font-extrabold text-on-surface-variant uppercase tracking-widest flex items-center gap-1">
                <Command size={10} /> SUGGESTED COMPILER QUERY CHIPS:
              </span>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((sug) => (
                  <button
                    key={sug}
                    onClick={() => handleSend(sug)}
                    className="text-left font-mono text-[9px] font-bold px-2.5 py-1.5 rounded-lg bg-surface-container/30 border border-outline-variant/20 hover:border-primary/50 hover:text-primary text-on-surface-variant transition-all cursor-pointer truncate max-w-full"
                  >
                    {sug.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-4 md:p-6 border-t border-outline-variant/10 flex gap-3 items-center bg-[#0d0d10]"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Shamanth's AI compiler anything..."
                  className="w-full font-sans text-xs md:text-sm bg-black border border-outline-variant/30 rounded-xl pl-4 pr-12 py-3.5 text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:outline-none focus:ring-0 transition-all"
                  disabled={loading}
                />
                <div className="absolute right-3.5 top-3.5 flex items-center gap-1 text-on-surface-variant/40 font-mono text-[8px] font-bold">
                  <span>CMD</span>
                  <CornerDownLeft size={8} />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-3.5 bg-primary text-on-primary-container rounded-xl hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-primary/20 shrink-0"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

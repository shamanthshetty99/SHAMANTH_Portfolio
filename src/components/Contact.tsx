import { useState, useEffect, FormEvent } from "react";
import { Mail, MapPin, Briefcase, Send, Sparkles, CheckCircle2, MessageSquare } from "lucide-react";
import { SHAMANTH_PROFILE } from "../data";

interface ContactProps {
  onSubmissionSuccess: () => void;
}

export default function Contact({ onSubmissionSuccess }: ContactProps) {
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  
  // UX states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submissions, setSubmissions] = useState<any[]>([]);

  // Load submissions from memory on start
  const fetchSubmissions = async () => {
    try {
      const res = await fetch("/api/contact/submissions");
      if (res.ok) {
        const data = await res.json();
        setSubmissions(data);
      }
    } catch (e) {
      console.warn("Could not load submissions list.", e);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        fetchSubmissions();
        onSubmissionSuccess();
      } else {
        setError(data.error || "An error occurred. Please try again.");
      }
    } catch (err: any) {
      setError("Failed to transmit. Please verify your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 border-t border-outline-variant/10 max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Profiles & Accents (Col-span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
              <MessageSquare size={11} className="text-primary" />
              <span className="font-mono text-[9px] font-bold text-primary tracking-wider uppercase">
                COMMUNICATION PORT
              </span>
            </div>
            <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-tight text-on-surface">
              Contact <span className="text-primary font-extrabold">Shamanth</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant max-w-md leading-relaxed mt-1">
              Have a complex Java microservice pipeline that needs refactoring, an AI assistant project, or an opening in your engineering squad? Let's connect.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Mail Card */}
            <div className="glass-card p-4 rounded-xl border border-outline-variant/20 flex items-center gap-4 hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/10 shrink-0">
                <Mail size={18} />
              </div>
              <div className="flex flex-col font-sans">
                <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                  DIRECT CHANNELS
                </span>
                <a href={`mailto:${SHAMANTH_PROFILE.email}`} className="text-sm font-semibold text-on-surface hover:underline">
                  {SHAMANTH_PROFILE.email}
                </a>
              </div>
            </div>

            {/* Map Accents */}
            <div className="glass-card p-4 rounded-xl border border-outline-variant/20 flex items-center gap-4 hover:border-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/10 shrink-0">
                <MapPin size={18} />
              </div>
              <div className="flex flex-col font-sans">
                <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                  COORDINATE GRID
                </span>
                <span className="text-sm font-semibold text-on-surface">
                  {SHAMANTH_PROFILE.location}
                </span>
              </div>
            </div>

            {/* Availability Accents */}
            <div className="glass-card p-4 rounded-xl border border-outline-variant/20 flex items-center gap-4 hover:border-primary/40 transition-colors relative overflow-hidden">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/10 shrink-0">
                <Briefcase size={18} />
              </div>
              <div className="flex flex-col font-sans relative z-10">
                <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                  SQUAD STATUS
                </span>
                <span className="text-sm font-semibold text-tertiary flex items-center gap-1.5 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-ping" />
                  {SHAMANTH_PROFILE.availability}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form (Col-span 7) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <form
            onSubmit={handleSubmit}
            className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/30 flex flex-col gap-5 relative overflow-hidden"
          >
            {/* Form Success Indicator overlay */}
            {success && (
              <div className="absolute inset-0 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-20 animate-fade-in gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary animate-bounce">
                  <CheckCircle2 size={24} className="fill-primary/5" />
                </div>
                <h3 className="font-sans text-lg font-bold text-on-surface uppercase tracking-tight">
                  TRANSMISSION TRANSMITTED!
                </h3>
                <p className="font-sans text-xs text-on-surface-variant max-w-sm leading-relaxed">
                  Thank you! Your communication has been parsed and cached successfully. Shamanth's inbox scheduler has queued this query.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="font-mono text-xs font-semibold text-primary hover:underline mt-4 cursor-pointer"
                >
                  TRANSMIT ANOTHER MESSAGE
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full name input */}
              <div className="flex flex-col gap-1.5 font-mono">
                <label htmlFor="name" className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs md:text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:outline-none transition-all"
                  required
                />
              </div>

              {/* Email input */}
              <div className="flex flex-col gap-1.5 font-mono">
                <label htmlFor="email" className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Email Address <span className="text-error">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs md:text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Subject input */}
            <div className="flex flex-col gap-1.5 font-mono">
              <label htmlFor="subject" className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                Topic / Subject
              </label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief subject"
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs md:text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:outline-none transition-all"
              />
            </div>

            {/* Message block */}
            <div className="flex flex-col gap-1.5 font-mono">
              <label htmlFor="message" className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                Message Body <span className="text-error">*</span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Compose message details here..."
                rows={5}
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs md:text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:outline-none transition-all resize-none"
                required
              />
            </div>

            {/* Error messaging */}
            {error && (
              <span className="font-mono text-[10px] text-error font-semibold uppercase tracking-wider bg-error/10 border border-error/20 p-2.5 rounded-lg">
                {error}
              </span>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-primary text-on-primary-container font-mono text-xs font-bold py-3.5 px-6 rounded-xl hover:brightness-110 disabled:opacity-50 transition-all cursor-pointer shadow-lg shadow-primary/25"
            >
              <Send size={13} className={loading ? "animate-pulse" : ""} />
              <span>{loading ? "TRANSMITTING TELEMETRY..." : "SEND SECURE MESSAGE"}</span>
            </button>
          </form>

          {/* Submissions Inbox Review (Visual validation that message has been recorded and is hosted correctly) */}
          {submissions.length > 0 && (
            <div className="glass-card p-5 rounded-2xl border border-outline-variant/20 flex flex-col gap-3.5 mt-2 bg-gradient-to-tr from-[#0a0a0c] to-surface-container-low/25">
              <span className="font-mono text-[9px] font-bold text-primary tracking-widest uppercase flex items-center gap-1">
                <CheckCircle2 size={12} className="text-primary" /> Active Inbox Logs (In-Session Demo Cache)
              </span>
              <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-1">
                {submissions.slice().reverse().map((sub) => (
                  <div
                    key={sub.id}
                    className="p-3 rounded-xl bg-[#09090b] border border-outline-variant/20 flex flex-col gap-1.5 font-sans"
                  >
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="font-bold text-secondary">{sub.name} ({sub.email})</span>
                      <span className="text-on-surface-variant/60">ID: {sub.id}</span>
                    </div>
                    <span className="text-[11px] font-bold text-on-surface">{sub.subject}</span>
                    <p className="text-[11px] text-on-surface-variant italic leading-normal">
                      "{sub.message}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

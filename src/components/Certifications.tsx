import { useState } from "react";
import { Search, ExternalLink, Award, Sparkles, Filter } from "lucide-react";
import { CERTIFICATIONS_DATA } from "../data";

export default function Certifications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  // Gather unique tags for filtering
  const allTags = ["All", ...Array.from(new Set(CERTIFICATIONS_DATA.flatMap((c) => c.tags)))];

  const filteredCerts = CERTIFICATIONS_DATA.filter((cert) => {
    const matchesSearch =
      cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = activeTag === "All" || cert.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <section id="certifications" className="py-20 border-t border-outline-variant/10 max-w-7xl mx-auto px-6 md:px-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 w-fit">
            <Award size={11} className="text-secondary" />
            <span className="font-mono text-[9px] font-bold text-secondary tracking-wider uppercase">
              CREDENTIAL INDEX
            </span>
          </div>
          <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-tight text-on-surface">
            Professional <span className="text-primary font-extrabold">Certifications</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-on-surface-variant max-w-xl leading-relaxed mt-1">
            Browse corporate, academic, and open-source learning credentials validated by international standard issuers.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full max-w-xs shrink-0">
          <input
            type="text"
            placeholder="Search credentials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full font-sans text-xs md:text-sm bg-surface-container/40 border border-outline-variant/30 rounded-xl pl-10 pr-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-0 focus:outline-none transition-all shadow-inner"
          />
          <Search size={16} className="absolute left-3.5 top-3.5 text-on-surface-variant/60" />
        </div>
      </div>

      {/* Filter Badges */}
      <div className="flex flex-wrap gap-2 mb-8 items-center border-b border-outline-variant/10 pb-5">
        <div className="flex items-center gap-1.5 mr-2 text-on-surface-variant font-mono text-[10px] uppercase font-bold tracking-wider">
          <Filter size={11} />
          <span>FILTER:</span>
        </div>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-3 py-1.5 rounded-lg font-mono text-[10px] font-bold cursor-pointer transition-all border ${
              activeTag === tag
                ? "bg-primary/10 border-primary text-primary"
                : "bg-surface-container/30 border-outline-variant/20 text-on-surface-variant hover:text-on-surface hover:border-outline-variant/40"
            }`}
          >
            {tag.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Grid of credentials */}
      {filteredCerts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              className="glass-card p-5 rounded-2xl border border-outline-variant/30 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between gap-5 group"
            >
              <div className="flex flex-col gap-3">
                <Award size={20} className="text-secondary group-hover:scale-110 transition-transform" />
                <h3 className="font-sans text-sm md:text-base font-bold text-on-surface leading-snug group-hover:text-primary transition-colors duration-300">
                  {cert.title}
                </h3>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wide">
                    {cert.issuer}
                  </span>
                  <span className="font-mono text-[9px] text-on-surface-variant/60">
                    Issued: {cert.date}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3.5 pt-3 border-t border-outline-variant/10 mt-auto">
                <div className="flex flex-wrap gap-1">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-surface-container-high/60 text-[8px] font-mono font-bold text-primary border border-primary/5 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[10px] font-mono font-bold text-secondary group-hover:underline mt-1"
                >
                  <span>VERIFY CREDENTIAL</span>
                  <ExternalLink size={10} />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-surface-container/20 rounded-2xl border border-dashed border-outline-variant/30">
          <p className="font-mono text-xs text-on-surface-variant">
            No credentials found matching "{searchTerm}" or active filters.
          </p>
        </div>
      )}
    </section>
  );
}

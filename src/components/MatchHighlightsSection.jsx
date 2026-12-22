import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "../data/portfolioData";
import { BatIcon, GithubIcon } from "./CricketIcons";

function NextCartVisual() {
  return (
    <svg viewBox="0 0 640 400" style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true">
      <defs>
        <linearGradient id="ncBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#091e12" />
          <stop offset="55%" stopColor="#0e2c1b" />
          <stop offset="100%" stopColor="#040b07" />
        </linearGradient>
        <radialGradient id="ncGlow" cx="55%" cy="45%" r="50%">
          <stop offset="0%" stopColor="rgba(232,185,79,0.28)" />
          <stop offset="100%" stopColor="rgba(232,185,79,0)" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="url(#ncBg)" />
      <rect width="640" height="400" fill="url(#ncGlow)" />
      {/* Turf diagonal lines */}
      <g stroke="rgba(244,241,232,0.06)" strokeWidth="2">
        <line x1="0" y1="340" x2="640" y2="80" />
        <line x1="0" y1="380" x2="640" y2="120" />
        <line x1="60" y1="0" x2="480" y2="400" />
      </g>
      {/* Floating product storefront cards */}
      <g transform="translate(88,82)">
        <rect width="142" height="195" rx="12" fill="rgba(6,18,11,0.86)" stroke="rgba(244,241,232,0.18)" />
        <rect x="14" y="14" width="114" height="86" rx="8" fill="rgba(46,164,92,0.2)" stroke="rgba(46,164,92,0.4)" />
        <rect x="14" y="114" width="84" height="10" rx="4" fill="rgba(244,241,232,0.7)" />
        <rect x="14" y="132" width="58" height="8" rx="4" fill="rgba(244,241,232,0.28)" />
        <rect x="14" y="156" width="114" height="24" rx="5" fill="#e8b94f" />
      </g>
      <g transform="translate(248,58)">
        <rect width="154" height="225" rx="14" fill="rgba(9,26,16,0.94)" stroke="#e8b94f" strokeWidth="1.8" />
        <rect x="16" y="16" width="122" height="102" rx="9" fill="rgba(232,185,79,0.16)" stroke="rgba(232,185,79,0.5)" />
        {/* Cart emblem */}
        <path d="M52 50h14l8 30h34l6-22H68" fill="none" stroke="#f7de96" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="77" cy="90" r="5" fill="#f7de96" />
        <circle cx="104" cy="90" r="5" fill="#f7de96" />
        <rect x="16" y="134" width="96" height="11" rx="4" fill="rgba(244,241,232,0.85)" />
        <rect x="16" y="154" width="68" height="8" rx="4" fill="rgba(244,241,232,0.32)" />
        <rect x="16" y="182" width="122" height="26" rx="6" fill="#2ea45c" />
      </g>
      <g transform="translate(420,96)">
        <rect width="136" height="180" rx="12" fill="rgba(6,18,11,0.82)" stroke="rgba(244,241,232,0.18)" />
        <rect x="14" y="14" width="108" height="78" rx="8" fill="rgba(159,35,30,0.28)" stroke="rgba(212,56,48,0.5)" />
        <rect x="14" y="106" width="76" height="10" rx="4" fill="rgba(244,241,232,0.65)" />
        <rect x="14" y="124" width="52" height="8" rx="4" fill="rgba(244,241,232,0.25)" />
        <rect x="14" y="144" width="108" height="22" rx="5" fill="rgba(244,241,232,0.14)" stroke="rgba(232,185,79,0.5)" />
      </g>
      {/* Session & cart flow connectors */}
      <path d="M120 326 H520" stroke="rgba(232,185,79,0.45)" strokeWidth="2" strokeDasharray="6 6" />
      <circle cx="160" cy="326" r="6" fill="#2ea45c" />
      <circle cx="325" cy="326" r="8" fill="#e8b94f" />
      <circle cx="488" cy="326" r="6" fill="#f4f1e8" />
    </svg>
  );
}

function CpuSchedulerVisual() {
  const lanes = [
    { label: "P1", y: 98, bars: [{ x: 118, w: 120, c: "#e8b94f" }, { x: 332, w: 84, c: "#f7de96" }] },
    { label: "P2", y: 152, bars: [{ x: 178, w: 108, c: "#2ea45c" }, { x: 422, w: 72, c: "#43c777" }] },
    { label: "P3", y: 206, bars: [{ x: 242, w: 90, c: "#c49257" }, { x: 382, w: 118, c: "#d8a96f" }] },
    { label: "P4", y: 260, bars: [{ x: 288, w: 146, c: "#c8322a" }] },
  ];
  return (
    <svg viewBox="0 0 640 400" style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true">
      <defs>
        <linearGradient id="cpuBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#07150d" />
          <stop offset="100%" stopColor="#030805" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#cpuBg)" />
      <rect x="44" y="48" width="552" height="296" rx="14" fill="rgba(10,28,17,0.72)" stroke="rgba(232,185,79,0.38)" strokeWidth="1.5" />
      {/* Vertical time grid */}
      {[118, 178, 238, 298, 358, 418, 478, 538].map((x) => (
        <line key={x} x1={x} y1="74" x2={x} y2="312" stroke="rgba(244,241,232,0.08)" strokeDasharray="4 4" />
      ))}
      {lanes.map((lane) => (
        <g key={lane.label}>
          <rect x="64" y={lane.y} width="40" height="28" rx="4" fill="rgba(244,241,232,0.08)" />
          <text x="84" y={lane.y + 19} textAnchor="middle" fill="#f4f1e8" fontSize="12" fontFamily="monospace" fontWeight="700">
            {lane.label}
          </text>
          <rect x="118" y={lane.y + 4} width="440" height="20" rx="4" fill="rgba(255,255,255,0.03)" />
          {lane.bars.map((b, i) => (
            <rect key={i} x={b.x} y={lane.y + 2} width={b.w} height="24" rx="5" fill={b.c} opacity="0.92" />
          ))}
        </g>
      ))}
      {/* Playhead marker */}
      <motion.line
        x1="150"
        x2="150"
        y1="68"
        y2="318"
        stroke="#f7de96"
        strokeWidth="2.5"
        animate={{ x1: [120, 540, 120], x2: [120, 540, 120] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <text x="64" y="328" fill="#e8b94f" fontSize="11" fontFamily="monospace" letterSpacing="2">
        GANTT TIMELINE • OVER-BY-OVER PROCESS DISPATCH
      </text>
    </svg>
  );
}

function EcgVisual() {
  const wavePath =
    "M24 205 L108 205 L128 182 L144 205 L178 205 L192 222 L208 102 L226 276 L242 188 L260 205 L296 205 L314 166 L334 205 L380 205 L394 220 L408 118 L424 268 L442 192 L458 205 L506 205 L524 176 L544 205 L616 205";
  return (
    <svg viewBox="0 0 640 400" style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true">
      <defs>
        <linearGradient id="ecgBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#040d08" />
          <stop offset="100%" stopColor="#091a10" />
        </linearGradient>
        <linearGradient id="ecgStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2ea45c" />
          <stop offset="50%" stopColor="#e8b94f" />
          <stop offset="100%" stopColor="#2ea45c" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#ecgBg)" />
      {/* Radar rings */}
      <circle cx="320" cy="200" r="145" fill="none" stroke="rgba(232,185,79,0.09)" strokeDasharray="6 6" />
      <circle cx="320" cy="200" r="95" fill="none" stroke="rgba(46,164,92,0.14)" />
      {/* Diagnostic grid */}
      {[80, 140, 200, 260, 320].map((y) => (
        <line key={y} x1="20" y1={y} x2="620" y2={y} stroke="rgba(244,241,232,0.05)" />
      ))}
      {[100, 180, 260, 340, 420, 500, 580].map((x) => (
        <line key={x} x1={x} y1="36" x2={x} y2="364" stroke="rgba(244,241,232,0.05)" />
      ))}
      {/* Glowing ECG Waveform */}
      <path d={wavePath} fill="none" stroke="rgba(232,185,79,0.22)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path
        d={wavePath}
        fill="none"
        stroke="url(#ecgStroke)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0.15 }}
        animate={{ pathLength: [0.15, 1, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Highlight R-peaks */}
      <circle cx="208" cy="102" r="6" fill="#f7de96" />
      <circle cx="408" cy="118" r="6" fill="#2ea45c" />
    </svg>
  );
}

function ProjectVisual({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} — ${project.subtitle}`} />;
  }
  if (project.visualType === "nextcart") return <NextCartVisual />;
  if (project.visualType === "cpu") return <CpuSchedulerVisual />;
  return <EcgVisual />;
}

export default function MatchHighlightsSection() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const jumpToProject = (id) => {
    const el = document.getElementById(`highlight-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="highlights" className="section-shell highlights-section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="broadcast-kicker">
            <span className="broadcast-kicker-dot" />
            Section 04 • Match Highlights
          </span>
          <h2 className="section-heading">
            Featured <span className="gold">Match Highlights</span>
          </h2>
          <p className="section-lead">
            Full-stack products, systems engineering tools, and AI/ML pipelines presented like prime-time cricket highlights. Click any match reel for the interactive case study.
          </p>
        </motion.div>

        {/* Jump Strip */}
        <div className="highlights-reel-nav" aria-label="Jump to highlight">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className="reel-jump-btn"
              onClick={() => jumpToProject(project.id)}
            >
              <span style={{ color: "var(--floodlight-gold)" }}>0{idx + 1}</span>
              <span>{project.title}</span>
            </button>
          ))}
        </div>

        {/* Alternating Widescreen Highlights */}
        <div className="highlights-stack">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              id={`highlight-${project.id}`}
              className={`highlight-feature ${idx % 2 === 1 ? "reversed" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.6 }}
            >
              <div className="highlight-media">
                <ProjectVisual project={project} />
                <div className="highlight-media-overlay">
                  <div className="highlight-badges">
                    <span className="match-tag">{project.matchCode}</span>
                    <span className="format-tag">{project.format}</span>
                  </div>
                </div>
              </div>

              <div className="highlight-body">
                <div>
                  <div className="highlight-role-line">{project.highlightRole}</div>
                  <h3 className="highlight-title">{project.title}</h3>
                  <p className="highlight-subtitle">{project.subtitle}</p>
                  <p className="highlight-summary">{project.summary}</p>
                  <div className="highlight-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="highlight-actions">
                  <button
                    type="button"
                    className="hl-btn hl-btn-case"
                    onClick={() => setActiveCaseStudy(project)}
                  >
                    <BatIcon size={15} />
                    Case Study
                  </button>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hl-btn hl-btn-link"
                    >
                      <GithubIcon size={15} />
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="hl-btn hl-btn-link"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCaseStudy(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCaseStudy.title} case study`}
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-hero-img">
                <ProjectVisual project={activeCaseStudy} />
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setActiveCaseStudy(null)}
                  aria-label="Close case study"
                >
                  ✕
                </button>
              </div>
              <div className="modal-content">
                <span className="broadcast-kicker">
                  {activeCaseStudy.matchCode} • {activeCaseStudy.format}
                </span>
                <h3 className="highlight-title">{activeCaseStudy.title}</h3>
                <p className="highlight-subtitle">{activeCaseStudy.subtitle}</p>
                <p className="highlight-summary">{activeCaseStudy.summary}</p>
                <ul className="modal-detail-list">
                  {activeCaseStudy.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="highlight-stack" style={{ marginBottom: "1.35rem" }}>
                  {activeCaseStudy.stack.map((tech) => (
                    <span key={tech} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="highlight-actions">
                  {activeCaseStudy.github && (
                    <a
                      href={activeCaseStudy.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hl-btn hl-btn-case"
                    >
                      <GithubIcon size={15} />
                      View Repository
                    </a>
                  )}
                  {activeCaseStudy.demo && (
                    <a
                      href={activeCaseStudy.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="hl-btn hl-btn-link"
                    >
                      Open Live Demo ↗
                    </a>
                  )}
                  <button
                    type="button"
                    className="hl-btn hl-btn-link"
                    onClick={() => setActiveCaseStudy(null)}
                  >
                    Close Replay
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

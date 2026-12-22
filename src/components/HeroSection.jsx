import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "../data/portfolioData";
import { BatIcon, GithubIcon, LeetCodeIcon, LinkedInIcon } from "./CricketIcons";

const FLOATING_KEYWORDS = [
  { label: "React.js", top: "20%", left: "6%", delay: 0 },
  { label: "PyTorch", top: "30%", left: "48%", delay: 0.4 },
  { label: "FastAPI", top: "68%", left: "8%", delay: 0.8 },
  { label: "XLM-RoBERTa", top: "17%", right: "10%", delay: 1.1 },
  { label: "Ollama • LLMs", bottom: "22%", right: "6%", delay: 1.4 },
  { label: "Node.js", bottom: "26%", left: "44%", delay: 1.7 },
  { label: "ViT + OCR", top: "52%", right: "4%", delay: 0.6 },
];

export default function HeroSection({ onNavigate }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section id="home" ref={heroRef} className="hero-stadium">
      <motion.div
        className="hero-bg-photo"
        style={{
          backgroundImage: "url('/images/stadium-hero.jpg')",
          y: bgY,
        }}
      />
      <div className="hero-bg-overlay" />
      <div className="floodlight-beam-left" aria-hidden="true" />
      <div className="floodlight-beam-right" aria-hidden="true" />

      <div className="floating-keyword-layer" aria-hidden="true">
        {FLOATING_KEYWORDS.map((kw) => (
          <motion.span
            key={kw.label}
            className="floating-keyword"
            style={{
              top: kw.top,
              left: kw.left,
              right: kw.right,
              bottom: kw.bottom,
            }}
            animate={{ y: [0, -10, 0], opacity: [0.22, 0.42, 0.22] }}
            transition={{
              duration: 5.5,
              delay: kw.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {kw.label}
          </motion.span>
        ))}
      </div>

      <motion.div className="hero-content-grid" style={{ y: contentY }}>
        <div>
          <motion.div
            className="hero-live-pill"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="live-pulse" />
            <span>The Game Begins • {PROFILE.institution}</span>
          </motion.div>

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55 }}
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h1
            className="hero-player-name"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6 }}
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            className="hero-headline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
          >
            {PROFILE.headline}
          </motion.p>

          <motion.div
            className="hero-roles-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.36, duration: 0.55 }}
          >
            {PROFILE.roles.map((role, idx) => (
              <React.Fragment key={role}>
                <span>{role}</span>
                {idx < PROFILE.roles.length - 1 && (
                  <span className="hero-role-sep" aria-hidden="true">|</span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.44, duration: 0.5 }}
          >
            <button
              type="button"
              className="btn-stadium-primary"
              onClick={() => onNavigate("highlights")}
            >
              <BatIcon size={18} />
              View Match Highlights
            </button>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="btn-stadium-outline"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.52, duration: 0.5 }}
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="social-crest-btn"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-crest-btn"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="social-crest-btn"
            >
              <LeetCodeIcon size={16} />
              <span>LeetCode</span>
            </a>
          </motion.div>
        </div>

        {/* Broadcast Player Card */}
        <motion.div
          className="hero-player-card"
          initial={{ opacity: 0, y: 28, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-card-topline">
            <span>PLAYER SPOTLIGHT</span>
            <span>CSE • 2024–2028</span>
          </div>
          <div className="hero-photo-frame">
            <img src={PROFILE.photo} alt="Amirthamozhi V S portrait" />
            <div className="hero-photo-vignette" />
            <div className="hero-photo-caption">
              <div>
                <strong>{PROFILE.name}</strong>
                <span>{PROFILE.location}</span>
              </div>
              <div className="hero-monogram-badge">{PROFILE.initials}</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Live Stadium Broadcast Ticker */}
      <div className="broadcast-ticker" aria-label="Verified career highlights ticker">
        <div className="ticker-label">Match Feed</div>
        <div className="ticker-track">
          <div className="ticker-scroll">
            <span>● <b>MMLOW 2026</b> — Poster Accepted (co-located with AACL-IJCNLP 2026)</span>
            <span>● <b>CUBEAI SOLUTIONS</b> — AI/ML Developer Intern (June–Aug 2026)</span>
            <span>● <b>SIH&apos;25</b> — Pre-Finalist</span>
            <span>● <b>CODESENTINEL AI</b> — Live 3-Service PR Review SaaS</span>
            <span>● <b>CAMPUSCARE</b> — Live Complaint Management System</span>
            <span>● <b>MATH RELAY</b> — First Prize</span>
            <span>● <b>DESIGNATHON</b> — Second Prize (Dashboard Development)</span>
            <span>● <b>MMLOW 2026</b> — Poster Accepted (co-located with AACL-IJCNLP 2026)</span>
            <span>● <b>CUBEAI SOLUTIONS</b> — AI/ML Developer Intern (June–Aug 2026)</span>
            <span>● <b>SIH&apos;25</b> — Pre-Finalist</span>
            <span>● <b>CODESENTINEL AI</b> — Live 3-Service PR Review SaaS</span>
            <span>● <b>CAMPUSCARE</b> — Live Complaint Management System</span>
            <span>● <b>MATH RELAY</b> — First Prize</span>
            <span>● <b>DESIGNATHON</b> — Second Prize (Dashboard Development)</span>
          </div>
        </div>
      </div>
    </section>
  );
}

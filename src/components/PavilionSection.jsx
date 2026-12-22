import { useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolioData";
import {
  CricketBallIcon,
  GithubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  MailIcon,
  PavilionIcon,
} from "./CricketIcons";

export default function PavilionSection({ onReplayIntro }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="pavilion" className="pavilion-section">
      <div
        className="pavilion-bg-photo"
        style={{ backgroundImage: "url('/images/stadium-pavilion.jpg')" }}
      />
      <div className="pavilion-overlay" />

      <motion.div
        className="pavilion-card"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
      >
        <span className="broadcast-kicker">
          <PavilionIcon size={14} />
          Section 08 • The Pavilion
        </span>

        <h2 className="pavilion-heading">
          Ready For The <span style={{ color: "var(--floodlight-gold)" }}>Next Innings?</span>
        </h2>

        <p className="pavilion-copy">
          Every great journey begins with an opportunity. Let&apos;s build something meaningful together.
        </p>

        <div className="pavilion-contact-grid">
          <button
            type="button"
            className="pavilion-contact-tile"
            onClick={handleCopyEmail}
            style={{ cursor: "pointer" }}
          >
            <small>{copied ? "Copied to Clipboard!" : "Email (Click to Copy)"}</small>
            <strong>{PROFILE.email}</strong>
          </button>

          <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="pavilion-contact-tile">
            <small>Direct Line</small>
            <strong>{PROFILE.phone}</strong>
          </a>

          <div className="pavilion-contact-tile">
            <small>Home Ground</small>
            <strong>{PROFILE.location}</strong>
          </div>
        </div>

        <div className="pavilion-cta-row">
          <a href={`mailto:${PROFILE.email}`} className="btn-stadium-primary">
            <MailIcon size={18} />
            Send Email
          </a>
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeDownloadName}
            className="btn-stadium-outline"
          >
            Download Resume PDF
          </a>
        </div>

        <div className="hero-socials" style={{ justifyContent: "center" }}>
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
        </div>
      </motion.div>

      <div className="pavilion-footer-bar">
        <span>© {new Date().getFullYear()} {PROFILE.name} — All Rights Reserved</span>
        <span>“{PROFILE.tagline}”</span>
        <button type="button" className="replay-intro-btn" onClick={onReplayIntro}>
          <CricketBallIcon size={14} />
          Replay First Ball
        </button>
      </div>
    </footer>
  );
}

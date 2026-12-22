import { motion } from "framer-motion";
import { CERTIFICATIONS, LEADERSHIP_ROLES, TROPHIES } from "../data/portfolioData";
import { CricketBallIcon, TrophyIcon } from "./CricketIcons";

function TrophyCupArt({ tier }) {
  const isGold = tier === "GOLD";
  const c1 = isGold ? "#f9e39d" : "#eef2f4";
  const c2 = isGold ? "#e8b94f" : "#b9c5cc";
  const c3 = isGold ? "#8f651d" : "#5e6a70";
  const gradId = isGold ? "cupGoldGrad" : "cupSilverGrad";

  return (
    <svg width="82" height="92" viewBox="0 0 82 92" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="52%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </linearGradient>
      </defs>
      {/* Handles */}
      <path d="M22 18 C8 18, 8 40, 24 44" stroke={`url(#${gradId})`} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M60 18 C74 18, 74 40, 58 44" stroke={`url(#${gradId})`} strokeWidth="4.5" strokeLinecap="round" />
      {/* Cup bowl */}
      <path d="M20 12 H62 L57 42 C55 52, 48 58, 41 58 C34 58, 27 52, 25 42 Z" fill={`url(#${gradId})`} />
      {/* Shine */}
      <path d="M30 18 L33 44" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Stem */}
      <rect x="36.5" y="58" width="9" height="14" rx="2" fill={`url(#${gradId})`} />
      {/* Pedestal */}
      <rect x="24" y="72" width="34" height="7" rx="2" fill={`url(#${gradId})`} />
      <rect x="18" y="79" width="46" height="9" rx="2" fill="#2a1f12" stroke={c2} strokeWidth="1.2" />
    </svg>
  );
}

export default function TrophyRoomSection() {
  return (
    <section id="trophies" className="section-shell trophy-section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="broadcast-kicker">
            <span className="broadcast-kicker-dot" />
            Section 07 • Trophy Room
          </span>
          <h2 className="section-heading">
            The Stadium <span className="gold">Trophy Room</span>
          </h2>
          <p className="section-lead">
            Verified competition honors, accepted research recognition, campus leadership roles, and completed certifications under the stadium spotlights.
          </p>
        </motion.div>

        {/* Glass Display Trophy Cases */}
        <div className="trophy-gallery">
          {TROPHIES.map((trophy, idx) => (
            <motion.article
              key={trophy.id}
              className="trophy-cabinet"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
            >
              <div className="trophy-spotlight" aria-hidden="true" />
              <div className="trophy-svg-wrap">
                <TrophyCupArt tier={trophy.tier} />
              </div>
              <span className="trophy-year">{trophy.year}</span>
              <h3 className="trophy-title">{trophy.title}</h3>
              <p className="trophy-subtitle">{trophy.subtitle}</p>
              <p className="trophy-detail">{trophy.detail}</p>
              <span className="trophy-badge">{trophy.badge}</span>
            </motion.article>
          ))}
        </div>

        {/* Leadership & Certifications Ledger */}
        <div className="honors-ledger-grid">
          <motion.div
            className="ledger-panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="ledger-heading">
              <CricketBallIcon size={20} />
              Leadership Positions
            </h3>
            <div className="ledger-list">
              {LEADERSHIP_ROLES.map((item) => (
                <div key={`${item.role}-${item.org}-${item.period}`} className="ledger-row">
                  <div>
                    <strong>{item.role}</strong>
                    <span>{item.org}</span>
                  </div>
                  <time>{item.period}</time>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="ledger-panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08, duration: 0.5 }}
          >
            <h3 className="ledger-heading">
              <TrophyIcon size={20} />
              Certifications
            </h3>
            <div className="ledger-list">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="ledger-row">
                  <div>
                    <strong>{cert.title}</strong>
                    <span>{cert.issuer}</span>
                  </div>
                  <time>{cert.period}</time>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { CAREER_INNINGS, PROFILE } from "../data/portfolioData";
import { CricketBallIcon, HelmetIcon } from "./CricketIcons";

export default function PlayerProfileSection() {
  const educationOnly = CAREER_INNINGS.filter((e) => e.type === "Education");

  return (
    <section id="profile" className="section-shell profile-section turf-stripes">
      {/* Decorative cricket field markings SVG */}
      <svg className="profile-field-svg" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="185" stroke="#f4f1e8" strokeWidth="2" />
        <circle cx="200" cy="200" r="115" stroke="#f4f1e8" strokeWidth="1.5" strokeDasharray="8 8" />
        <rect x="182" y="138" width="36" height="124" stroke="#e8b94f" strokeWidth="2" />
        <line x1="168" y1="154" x2="232" y2="154" stroke="#f4f1e8" strokeWidth="2" />
        <line x1="168" y1="246" x2="232" y2="246" stroke="#f4f1e8" strokeWidth="2" />
      </svg>

      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="broadcast-kicker">
            <span className="broadcast-kicker-dot" />
            Section 02 • Player Profile
          </span>
          <h2 className="section-heading">
            Official <span className="gold">Player Dossier</span>
          </h2>
          <p className="section-lead">
            Academic foundations, engineering focus, and development journey — presented like a stadium player card without invented cricket stats.
          </p>
        </motion.div>

        <div className="profile-dossier-grid">
          {/* Jersey-Inspired Identity Card */}
          <motion.article
            className="jersey-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="jersey-stripe-band" />
            <div className="jersey-photo-wrap">
              <img src={PROFILE.photo} alt="Amirthamozhi V S profile" />
            </div>
            <div className="jersey-plate">
              <span className="jersey-plate-tag">Verified Developer Identity</span>
              <h3 className="jersey-plate-name">{PROFILE.name}</h3>

              <div className="jersey-meta-list">
                <div className="jersey-meta-row">
                  <span>Institution</span>
                  <strong>{PROFILE.institution}</strong>
                </div>
                <div className="jersey-meta-row">
                  <span>Program</span>
                  <strong>B.E. CSE (2024–2028)</strong>
                </div>
                <div className="jersey-meta-row">
                  <span>CGPA</span>
                  <strong>{PROFILE.cgpa}</strong>
                </div>
                <div className="jersey-meta-row">
                  <span>Role</span>
                  <strong>Joint Secretary, CSE Assoc.</strong>
                </div>
                <div className="jersey-meta-row">
                  <span>Base</span>
                  <strong>{PROFILE.location}</strong>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Right Dossier Panels */}
          <div className="profile-right-column">
            <motion.div
              className="profile-panel profile-panel-accent"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <p className="panel-eyebrow">
                <HelmetIcon size={14} /> &nbsp;Career Objective
              </p>
              <p className="profile-narrative">{PROFILE.objective}</p>
            </motion.div>

            <motion.div
              className="profile-panel"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08, duration: 0.5 }}
            >
              <p className="panel-eyebrow">Core Focus Areas</p>
              <div className="interests-row">
                {PROFILE.interests.map((interest) => (
                  <span key={interest} className="interest-pill">
                    <CricketBallIcon size={14} />
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="profile-panel"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.14, duration: 0.5 }}
            >
              <p className="panel-eyebrow">Academic Record</p>
              <div className="education-strip-grid">
                {educationOnly.map((edu) => (
                  <div key={edu.id} className="edu-strip">
                    <span className="edu-strip-year">{edu.period}</span>
                    <div>
                      <h4>{edu.role}</h4>
                      <p>{edu.org}</p>
                    </div>
                    <span className="edu-strip-badge">{edu.tags[0]}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

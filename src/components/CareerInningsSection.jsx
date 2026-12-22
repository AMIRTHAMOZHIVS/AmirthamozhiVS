import { motion } from "framer-motion";
import { CAREER_INNINGS } from "../data/portfolioData";
import { StumpsIcon } from "./CricketIcons";

export default function CareerInningsSection() {
  return (
    <section id="innings" className="section-shell innings-section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="broadcast-kicker">
            <span className="broadcast-kicker-dot" />
            Section 06 • Career Journey
          </span>
          <h2 className="section-heading">
            Career <span className="gold">Innings</span>
          </h2>
          <p className="section-lead">
            Every milestone down the 22-yard timeline — from foundational academics to multimodal research and local LLM engineering at CubeAI Solutions.
          </p>
        </motion.div>

        <div className="pitch-timeline">
          <div className="pitch-strip-line" aria-hidden="true" />

          {CAREER_INNINGS.map((item, idx) => {
            const featured = item.id === "cubeai";
            return (
              <motion.article
                key={item.id}
                className="innings-entry"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.5 }}
              >
                <div className={`innings-stump-marker ${featured ? "featured" : ""}`}>
                  <StumpsIcon size={featured ? 32 : 24} />
                </div>

                <div className={`innings-card ${featured ? "featured" : ""}`}>
                  <div className="innings-top">
                    <span className="innings-label">
                      {item.innings} • {item.type}
                    </span>
                    <span className="innings-period">{item.period}</span>
                  </div>
                  <h3 className="innings-role">{item.role}</h3>
                  <p className="innings-org">{item.org}</p>
                  <ul className="innings-list">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="highlight-stack">
                    {item.tags.map((tag) => (
                      <span key={tag} className="stack-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

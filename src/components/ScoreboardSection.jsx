import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCOREBOARD_CATEGORIES } from "../data/portfolioData";

export default function ScoreboardSection() {
  const [selectedId, setSelectedId] = useState("all");

  const uniqueSkillCount = useMemo(() => {
    const all = new Set();
    SCOREBOARD_CATEGORIES.forEach((cat) => cat.skills.forEach((s) => all.add(s)));
    return all.size;
  }, []);

  const visiblePanels =
    selectedId === "all"
      ? SCOREBOARD_CATEGORIES
      : SCOREBOARD_CATEGORIES.filter((cat) => cat.id === selectedId);

  const visibleSkillTotal = useMemo(() => {
    const set = new Set();
    visiblePanels.forEach((p) => p.skills.forEach((s) => set.add(s)));
    return set.size;
  }, [visiblePanels]);

  return (
    <section id="scoreboard" className="section-shell scoreboard-section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="broadcast-kicker">
            <span className="broadcast-kicker-dot" />
            Section 03 • Technical Scoreboard
          </span>
          <h2 className="section-heading">
            The Stadium <span className="gold">Scoreboard</span>
          </h2>
          <p className="section-lead">
            Verified languages, frameworks, AI/ML libraries, databases, and cloud tooling organized across match phases — with zero invented proficiency percentages.
          </p>
        </motion.div>

        <motion.div
          className="scoreboard-gantry"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
        >
          {/* LED Scoreboard Header */}
          <div className="scoreboard-header-bar">
            <div className="sb-title-block">
              <div className="sb-lamp" aria-hidden="true" />
              <div>
                <h3>Technical Squad Board</h3>
                <span>LIVE VERIFIED STACK • AMIRTHAMOZHI V S</span>
              </div>
            </div>
            <div className="sb-led-readout">
              <div className="sb-led-cell">
                <b>{visiblePanels.length}</b>
                <small>Panels</small>
              </div>
              <div className="sb-led-cell">
                <b>{visibleSkillTotal}</b>
                <small>Showing</small>
              </div>
              <div className="sb-led-cell">
                <b>{uniqueSkillCount}</b>
                <small>Verified Total</small>
              </div>
            </div>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="scoreboard-tabs" role="tablist" aria-label="Filter scoreboard categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              className={`sb-tab-btn ${selectedId === "all" ? "active" : ""}`}
              onClick={() => setSelectedId("all")}
            >
              All Panels
            </button>
            {SCOREBOARD_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedId === cat.id}
                className={`sb-tab-btn ${selectedId === cat.id ? "active" : ""}`}
                onClick={() => setSelectedId(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Scoreboard Flip Panels */}
          <div className={`scoreboard-panels-area ${visiblePanels.length === 1 ? "single" : ""}`}>
            <AnimatePresence mode="popLayout">
              {visiblePanels.map((cat) => (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="sb-panel"
                >
                  <div className="sb-panel-head">
                    <div>
                      <span className="sb-panel-kicker">{cat.cricketTag}</span>
                      <h4>{cat.label}</h4>
                    </div>
                    <span className="sb-code-tag">{cat.code}</span>
                  </div>
                  <p className="sb-panel-desc">{cat.description}</p>
                  <div className="sb-slat-grid">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="sb-slat">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

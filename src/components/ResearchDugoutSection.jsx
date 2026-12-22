import { useState } from "react";
import { motion } from "framer-motion";
import { RESEARCH } from "../data/portfolioData";

const NODE_POSITIONS = {
  "tamil-text": { left: "16%", top: "24%" },
  "image-input": { left: "16%", top: "74%" },
  ocr: { left: "34%", top: "50%" },
  "xlm-roberta": { left: "51%", top: "24%" },
  vit: { left: "51%", top: "74%" },
  "cross-attention": { left: "71%", top: "50%" },
  hierarchical: { left: "89%", top: "50%" },
};

export default function ResearchDugoutSection() {
  const [selectedNodeId, setSelectedNodeId] = useState("cross-attention");
  const activeNode =
    RESEARCH.pipelineNodes.find((n) => n.id === selectedNodeId) ||
    RESEARCH.pipelineNodes[0];

  return (
    <section id="research" className="section-shell research-section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="broadcast-kicker">
            <span className="broadcast-kicker-dot" />
            Section 05 • The Innovation Dugout
          </span>
          <h2 className="section-heading">
            Research <span className="gold">Strategy Board</span>
          </h2>
          <p className="section-lead">
            Inside the innovation dugout: explore our accepted MMLow 2026 multimodal architecture mapped onto an interactive cricket field tactics board. Click any node to inspect its role.
          </p>
        </motion.div>

        <div className="dugout-layout">
          {/* Interactive Cricket Strategy Oval */}
          <motion.div
            className="strategy-board"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="strategy-board-header">
              <span>Tactical Field Diagram • Multimodal Pipeline</span>
              <span>Click any position</span>
            </div>

            <div className="strategy-oval-canvas">
              <svg
                className="strategy-svg-bg"
                viewBox="0 0 800 550"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
              >
                {/* Outer boundary oval */}
                <ellipse
                  cx="400"
                  cy="275"
                  rx="380"
                  ry="252"
                  fill="none"
                  stroke="rgba(244,241,232,0.28)"
                  strokeWidth="3"
                />
                {/* 30-yard circle */}
                <ellipse
                  cx="400"
                  cy="275"
                  rx="225"
                  ry="150"
                  fill="none"
                  stroke="rgba(244,241,232,0.22)"
                  strokeWidth="2"
                  strokeDasharray="10 8"
                />
                {/* Subtle center 22-yard pitch */}
                <rect
                  x="378"
                  y="210"
                  width="44"
                  height="130"
                  rx="4"
                  fill="rgba(196,146,87,0.16)"
                  stroke="rgba(244,241,232,0.22)"
                  strokeWidth="1.5"
                />
                {/* Pipeline tactical arrows */}
                <g fill="none" stroke="rgba(232,185,79,0.7)" strokeWidth="2.5" strokeDasharray="6 5">
                  {/* Tamil text -> XLM-RoBERTa */}
                  <path d="M128 132 L408 132" />
                  {/* Image -> OCR */}
                  <path d="M128 407 Q200 350 272 275" />
                  {/* Image -> ViT */}
                  <path d="M128 407 L408 407" />
                  {/* OCR -> XLM-RoBERTa */}
                  <path d="M272 275 Q335 200 408 132" />
                  {/* XLM-RoBERTa -> Cross-Attention */}
                  <path d="M408 132 Q495 190 568 275" />
                  {/* ViT -> Cross-Attention */}
                  <path d="M408 407 Q495 350 568 275" />
                  {/* Cross-Attention -> Hierarchical Classifier */}
                  <path d="M568 275 L712 275" stroke="#f7de96" strokeWidth="3.2" strokeDasharray="none" />
                </g>
              </svg>

              {RESEARCH.pipelineNodes.map((node) => {
                const pos = NODE_POSITIONS[node.id];
                const isActive = selectedNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`strategy-node ${isActive ? "active" : ""}`}
                    style={{ left: pos.left, top: pos.top }}
                    onClick={() => setSelectedNodeId(node.id)}
                  >
                    <span className="node-phase">STAGE {node.phase}</span>
                    <span className="node-title">{node.title}</span>
                    <span className="node-short">{node.short}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Dugout Briefing Panel */}
          <motion.aside
            className="dugout-brief-panel"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="dugout-venue-badge">{RESEARCH.badge}</span>
            <h3 className="dugout-paper-title">{RESEARCH.title}</h3>
            <p className="dugout-venue-text">{RESEARCH.venue}</p>
            <p className="highlight-summary" style={{ marginBottom: 0 }}>
              {RESEARCH.summary}
            </p>

            {/* Selected Node Readout */}
            <motion.div
              key={activeNode.id}
              className="dugout-active-card"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <small>Selected Module • Stage {activeNode.phase}</small>
              <h4>{activeNode.title}</h4>
              <p>{activeNode.desc}</p>
            </motion.div>

            <p className="dugout-rigor">
              <strong style={{ color: "var(--floodlight-bright)" }}>Evaluation Protocol:</strong>{" "}
              {RESEARCH.rigor}
            </p>

            <div className="highlight-stack">
              {RESEARCH.stack.map((tech) => (
                <span key={tech} className="stack-chip">
                  {tech}
                </span>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

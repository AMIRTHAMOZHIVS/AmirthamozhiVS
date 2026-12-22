import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { NAV_ITEMS } from "../data/portfolioData";

export function CricketBallCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches || reduce.matches) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    let lastX = 0;
    const onMove = (e) => {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      setPos({ x: e.clientX, y: e.clientY });
      setRotation((r) => r + dx * 0.9);
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.("a, button, [role='button'], input, textarea, select")
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="cricket-cursor-root" aria-hidden="true">
      <div
        className={`cricket-cursor-halo ${hovering ? "hovering" : ""}`}
        style={{ left: pos.x, top: pos.y }}
      />
      <svg
        className="cricket-cursor-ball"
        viewBox="0 0 24 24"
        style={{
          left: pos.x,
          top: pos.y,
          transform: `translate(-50%, -50%) scale(${hovering ? 1.28 : 1}) rotate(${rotation}deg)`,
        }}
      >
        <defs>
          <radialGradient id="cbGrad" cx="35%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#ea5a4e" />
            <stop offset="65%" stopColor="#a0221c" />
            <stop offset="100%" stopColor="#4c0d0a" />
          </radialGradient>
        </defs>
        <circle cx="12" cy="12" r="10.5" fill="url(#cbGrad)" stroke="#f4f1e8" strokeWidth="1" />
        <path
          d="M7 4.2 Q12 12 7 19.8"
          fill="none"
          stroke="#f4f1e8"
          strokeWidth="1.5"
          strokeDasharray="2 1.8"
          strokeLinecap="round"
        />
        <path
          d="M17 4.2 Q12 12 17 19.8"
          fill="none"
          stroke="#f4f1e8"
          strokeWidth="1.2"
          strokeDasharray="2 2"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}

export function PitchScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });
  const ballLeft = useTransform(smooth, (v) => `${Math.min(99, Math.max(1, v * 100))}%`);

  return (
    <>
      <div className="pitch-scroll-track" aria-hidden="true">
        <motion.div className="pitch-scroll-fill" style={{ scaleX: smooth }} />
      </div>
      <motion.div className="pitch-scroll-ball" style={{ left: ballLeft }} aria-hidden="true" />
    </>
  );
}

export function StumpRailIndicator({ activeSection, onNavigate }) {
  return (
    <aside className="stump-rail" aria-label="Stadium section indicator">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`stump-rail-dot ${isActive ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
            title={item.label}
            aria-label={`Jump to ${item.label}`}
          >
            <span className="stump-rail-bars">
              <i />
              <i />
              <i />
            </span>
          </button>
        );
      })}
    </aside>
  );
}

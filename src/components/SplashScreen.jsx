import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "../data/portfolioData";
import { CricketBallIcon } from "./CricketIcons";
import "./SplashScreen.css";

const STAGE_LABELS = {
  dark: "Stadium Gate Opening...",
  lights: "Floodlights Igniting...",
  pitch: "22 Yards Illuminated...",
  bowl: "The First Ball Delivered...",
  impact: "TIMBER! STUMPS SHATTERED!",
  reveal: "Match Ready",
};

const SPARK_VECTORS = [
  { x: -110, y: -95 },
  { x: -72, y: -130 },
  { x: 0, y: -145 },
  { x: 76, y: -128 },
  { x: 118, y: -88 },
  { x: -135, y: -26 },
  { x: 132, y: -22 },
  { x: -55, y: -60 },
  { x: 60, y: -58 },
];

export default function SplashScreen({ onComplete }) {
  const [stage, setStage] = useState("dark");

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage("lights"), 320),
      setTimeout(() => setStage("pitch"), 950),
      setTimeout(() => setStage("bowl"), 1550),
      setTimeout(() => setStage("impact"), 2400),
      setTimeout(() => setStage("reveal"), 3150),
    ];

    const onKeyDown = (e) => {
      if (e.key === "Enter" || e.key === "Escape") {
        onComplete?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onComplete]);

  const lightsOn = stage !== "dark";
  const pitchVisible = stage === "pitch" || stage === "bowl" || stage === "impact" || stage === "reveal";
  const bowling = stage === "bowl";
  const hit = stage === "impact" || stage === "reveal";
  const revealed = stage === "reveal";

  const backdropState =
    stage === "dark" ? "dark" : stage === "lights" || stage === "pitch" || stage === "bowl" ? "warming" : "lit";

  return (
    <motion.div
      className="firstball-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-label="Stadium entrance animation"
    >
      <div className={`fb-stadium-backdrop ${backdropState}`} />
      <div className="fb-vignette" />
      <div className={`fb-light-cone left ${lightsOn ? (hit ? "on surge" : "on") : ""}`} />
      <div className={`fb-light-cone right ${lightsOn ? (hit ? "on surge" : "on") : ""}`} />

      <button type="button" className="fb-skip-btn" onClick={() => onComplete?.()}>
        Skip Intro →
      </button>

      {/* Pitch + Ball + Stumps Choreography */}
      <AnimatePresence>
        {!revealed && (
          <motion.div
            className="fb-stage"
            exit={{ opacity: 0, scale: 0.9, y: -24 }}
            transition={{ duration: 0.45 }}
          >
            {/* Clay pitch */}
            <motion.div
              className="fb-pitch-plane"
              initial={{ opacity: 0, scaleY: 0.4 }}
              animate={{
                opacity: pitchVisible ? 1 : 0,
                scaleY: pitchVisible ? 1 : 0.4,
              }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <div className="fb-crease-far" />
              <div className="fb-crease-near" />
            </motion.div>

            {/* Wooden stumps + bails */}
            <motion.div
              className="fb-stumps-assembly"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: pitchVisible ? 1 : 0, y: pitchVisible ? 0 : 20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="fb-bail left"
                animate={
                  hit
                    ? { x: -78, y: -115, rotate: -290, opacity: 0.25 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="fb-bail right"
                animate={
                  hit
                    ? { x: 86, y: -135, rotate: 320, opacity: 0.2 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="fb-stump"
                animate={hit ? { rotate: -34, x: -24, y: 8 } : { rotate: 0, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
              />
              <motion.div
                className="fb-stump"
                animate={hit ? { rotate: 16, y: -16, scaleY: 0.96 } : { rotate: 0, y: 0, scaleY: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 13 }}
              />
              <motion.div
                className="fb-stump"
                animate={hit ? { rotate: 42, x: 28, y: 10 } : { rotate: 0, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
              />
            </motion.div>

            {/* Rolling Cricket Ball */}
            {(bowling || hit) && (
              <motion.div
                className="fb-ball-wrap"
                initial={{ x: -280, y: 110, scale: 1.38, opacity: 0 }}
                animate={
                  bowling
                    ? { x: -28, y: -56, scale: 0.72, opacity: 1 }
                    : { x: 110, y: -102, scale: 0.56, opacity: 0 }
                }
                transition={
                  bowling
                    ? { duration: 0.85, ease: [0.35, 0.05, 0.55, 0.95] }
                    : { duration: 0.45, ease: "easeOut" }
                }
              >
                <motion.div
                  className="fb-ball"
                  animate={{ rotate: bowling ? 720 : 1080 }}
                  transition={{ duration: 0.85, ease: "linear" }}
                >
                  <div className="fb-ball-seam" />
                </motion.div>
              </motion.div>
            )}

            {/* Golden Impact Ring & Sparks */}
            {stage === "impact" && (
              <>
                <motion.div
                  className="fb-impact-ring"
                  initial={{ scale: 0.3, opacity: 1 }}
                  animate={{ scale: 8.5, opacity: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                />
                {SPARK_VECTORS.map((vec, i) => (
                  <motion.div
                    key={i}
                    className="fb-impact-spark"
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{ x: vec.x, y: vec.y, scale: 0.2, opacity: 0 }}
                    transition={{ duration: 0.58, ease: "easeOut" }}
                  />
                ))}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Stadium Identity Reveal */}
      <AnimatePresence>
        {revealed && (
          <motion.div
            className="fb-reveal-block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="fb-initials-crest"
              initial={{ scale: 0.4, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 210, damping: 16 }}
            >
              {PROFILE.initials}
            </motion.div>

            <motion.h1
              className="fb-name-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.55 }}
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              className="fb-tagline"
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.34em" }}
              transition={{ delay: 0.34, duration: 0.6 }}
            >
              “{PROFILE.tagline}”
            </motion.p>

            <motion.button
              type="button"
              className="fb-enter-btn"
              onClick={() => onComplete?.()}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.45 }}
            >
              <CricketBallIcon size={20} />
              Enter Stadium
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fb-status-caption">
        <span className="live-pulse" />
        <span>{STAGE_LABELS[stage]}</span>
      </div>
    </motion.div>
  );
}

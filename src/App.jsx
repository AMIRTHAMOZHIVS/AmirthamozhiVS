import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS } from "./data/portfolioData";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PlayerProfileSection from "./components/PlayerProfileSection";
import ScoreboardSection from "./components/ScoreboardSection";
import MatchHighlightsSection from "./components/MatchHighlightsSection";
import ResearchDugoutSection from "./components/ResearchDugoutSection";
import CareerInningsSection from "./components/CareerInningsSection";
import TrophyRoomSection from "./components/TrophyRoomSection";
import PavilionSection from "./components/PavilionSection";
import {
  CricketBallCursor,
  PitchScrollProgress,
  StumpRailIndicator,
} from "./components/StadiumEffects";
import "./styles/stadium.css";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const seen = sessionStorage.getItem("stadiumIntroSeen");
    if (seen === "1") {
      setShowSplash(false);
    }
  }, []);

  useEffect(() => {
    if (showSplash) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [showSplash]);

  const handleEnterStadium = () => {
    sessionStorage.setItem("stadiumIntroSeen", "1");
    setShowSplash(false);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setShowSplash(true);
  };

  const handleNavigate = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const offset = 74;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <div className="stadium-app">
      <CricketBallCursor />

      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen key="splash" onComplete={handleEnterStadium} />}
      </AnimatePresence>

      {!showSplash && (
        <motion.div
          key="stadium-main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <PitchScrollProgress />
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
          <StumpRailIndicator activeSection={activeSection} onNavigate={handleNavigate} />

          <main>
            <HeroSection onNavigate={handleNavigate} />
            <PlayerProfileSection />
            <ScoreboardSection />
            <MatchHighlightsSection />
            <ResearchDugoutSection />
            <CareerInningsSection />
            <TrophyRoomSection />
          </main>

          <PavilionSection onReplayIntro={handleReplayIntro} />
        </motion.div>
      )}
    </div>
  );
}

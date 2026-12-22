import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, PROFILE } from "../data/portfolioData";
import { NavIcon } from "./CricketIcons";

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`stadium-nav ${scrolled ? "scrolled" : ""}`}>
        <div className="stadium-nav-inner">
          <a href="#home" className="nav-brand" onClick={(e) => handleLinkClick(e, "home")}>
            <div className="nav-brand-crest">{PROFILE.initials}</div>
            <div className="nav-brand-text">
              <span className="nav-brand-name">AMIRTHAMOZHI V S</span>
              <span className="nav-brand-sub">STADIUM CONTROL</span>
            </div>
          </a>

          <nav className="nav-desktop-links" aria-label="Primary stadium navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-item-link ${isActive ? "active" : ""}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  <NavIcon name={item.icon} size={14} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="nav-resume-pill"
              title="Download Resume PDF"
            >
              <span>Resume</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </a>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="nav-mobile-drawer"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile stadium navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-mobile-link ${activeSection === item.id ? "active" : ""}`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <NavIcon name={item.icon} size={16} />
                <span>{item.label}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

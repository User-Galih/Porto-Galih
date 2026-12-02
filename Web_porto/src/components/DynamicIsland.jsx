import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { playClickSound } from "../utils/audio";
import { Sun, Moon, Menu, X } from "lucide-react";

export const DynamicIsland = ({ activeSection, setActiveSection, onOpenHrBrief }) => {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const sections = ["about", "projects", "experience", "education", "certifications", "contact"];
      const scrollPosition = window.scrollY + 130;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            if (activeSection !== section) {
              setActiveSection(section);
            }
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection, setActiveSection]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId) => {
    playClickSound();
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 84;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  const menuItems = [
    { id: "about", labelId: "Profil", labelEn: "Profile" },
    { id: "projects", labelId: "Proyek", labelEn: "Projects" },
    { id: "experience", labelId: "Pengalaman", labelEn: "Experience" },
    { id: "certifications", labelId: "Sertifikasi", labelEn: "Credentials" },
    { id: "contact", labelId: "Kontak", labelEn: "Contact" }
  ];

  return (
    <>
      <div className="top-scroll-progress-track" aria-hidden="true">
        <div
          className="top-scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <header className="ios-nav-container">
        <div className="ios-nav-pill">
          <button
            type="button"
            className="ios-nav-brand"
            onClick={() => handleNavClick("about")}
            aria-label={language === "id" ? "Kembali ke atas" : "Scroll to top"}
          >
            <img
              src="/assets/brands/gpp-monogram.svg"
              alt=""
              width="24"
              height="24"
              className="ios-brand-icon"
            />
            <span className="ios-brand-name">Galih</span>
          </button>

          <nav className="ios-nav-links" aria-label={language === "id" ? "Navigasi Utama" : "Main Navigation"}>
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ios-nav-link ${activeSection === item.id ? "active" : ""}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => handleNavClick(item.id)}
              >
                {language === "id" ? item.labelId : item.labelEn}
              </button>
            ))}
          </nav>

          <div className="ios-nav-actions">
            {onOpenHrBrief && (
              <button
                type="button"
                className="ios-hr-pill"
                onClick={() => {
                  playClickSound();
                  onOpenHrBrief();
                }}
              >
                <span>HR Brief</span>
              </button>
            )}

            <button
              type="button"
              className="ios-icon-btn"
              onClick={() => {
                playClickSound();
                toggleTheme();
              }}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="ios-lang-btn"
              onClick={() => {
                playClickSound();
                toggleLanguage();
              }}
              aria-label={language === "id" ? "Ganti bahasa ke Inggris" : "Switch language to Indonesian"}
            >
              {language.toUpperCase()}
            </button>

            <button
              type="button"
              className="ios-mobile-btn"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="ios-mobile-sheet"
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            >
              {mobileMenuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="ios-mobile-sheet"
            className="ios-mobile-sheet"
            aria-label={language === "id" ? "Navigasi Mobile" : "Mobile Navigation"}
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ios-mobile-item ${activeSection === item.id ? "active" : ""}`}
                onClick={() => handleNavClick(item.id)}
              >
                {language === "id" ? item.labelId : item.labelEn}
              </button>
            ))}
            {onOpenHrBrief && (
              <button
                type="button"
                className="ios-mobile-item ios-mobile-hr"
                onClick={() => {
                  playClickSound();
                  setMobileMenuOpen(false);
                  onOpenHrBrief();
                }}
              >
                <span>{language === "id" ? "HR Quick Brief & Download CV" : "HR Quick Brief & Download CV"}</span>
              </button>
            )}
          </nav>
        )}
      </header>
    </>
  );
};

export default DynamicIsland;

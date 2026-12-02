import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";
import { playClickSound } from "../utils/audio";
import {
  ExternalLink,
  AlertCircle,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from "lucide-react";

const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

function mapRoleTrack(category) {
  if (category === "data-analytics") return "da";
  if (category === "rag-llm" || category === "agent-ml") return "ai";
  return "ml";
}

function getRoleLabel(category, language) {
  const track = mapRoleTrack(category);
  if (track === "da") return "Data Analyst";
  if (track === "ai") return "AI Engineer";
  return language === "id" ? "ML Engineer" : "ML Engineer";
}

function getProjectBrandAssets(project) {
  const id = (project?.id || "").toLowerCase();
  if (id.includes("powerbi")) {
    return {
      cover: null,
      code: "POWER BI · 3 PAGES",
      sub: "68 Visuals · ROAS · AOV · Margin · Map",
      accent: "track-da"
    };
  }
  if (id.includes("excel")) {
    return {
      cover: null,
      code: "EXCEL · PIVOT ANALYTICS",
      sub: "1,200 Rows · GETPIVOTDATA · IF+VLOOKUP",
      accent: "track-da"
    };
  }
  if (id === "smartinvest-ai") {
    return {
      cover: "/assets/projects/project_1/images/evaluation_model_analisis.png",
      code: "BILSTM · 94.46%",
      sub: "LQ45 Confusion Matrix",
      accent: "track-ml"
    };
  }
  if (id === "smartinvest-ds") {
    return {
      cover: "/assets/projects/project_1/images/evaluation_model_rekomendasi.png",
      code: "IHSG · 92.64%",
      sub: "Macro Trend Confusion Matrix",
      accent: "track-ml"
    };
  }
  if (id.includes("smartinvest-agent")) {
    return {
      cover: "/assets/projects/project_12_smartinvest_ecosystem/images/smartinvest_architecture.jpg",
      code: "MULTI-AGENT",
      sub: "Autonomous Financial Copilot",
      accent: "track-ai"
    };
  }
  if (id.includes("smartinvest") || id.includes("bengkod")) {
    return {
      cover: "/assets/projects/covers/smartinvest.png",
      code: "SI-LQ45",
      sub: "SmartInvest Live Platform",
      accent: "track-ml"
    };
  }
  if (id.includes("nusapolicy")) {
    return {
      cover: "/assets/projects/covers/nusapolicy.png",
      code: "NP-RAG",
      sub: "Multi-Tenant Hybrid RAG",
      accent: "track-ai"
    };
  }
  if (id.includes("gprompt") || id.includes("9router") || id.includes("gemini")) {
    return {
      cover: "/assets/projects/project_10_gprompt/images/gprompt_studio_workbench.jpg",
      code: "GP-LLM",
      sub: "Gemini API Studio",
      accent: "track-ai"
    };
  }
  if (id.includes("waste")) {
    return {
      cover: "/assets/projects/covers/waste-cv.png",
      code: "EV-CV12",
      sub: "Dockerized Computer Vision",
      accent: "track-ml"
    };
  }
  if (id.includes("sift")) {
    return {
      cover: null,
      code: "JURIKTI · DOI",
      sub: "SIFT vs AKAZE · 42ms/frame",
      accent: "track-ml"
    };
  }
  if (id.includes("qnn")) {
    return {
      cover: null,
      code: "QISKIT · 8-QUBIT",
      sub: "Quantum Neural Network",
      accent: "track-ml"
    };
  }
  if (id.includes("gnews")) {
    return {
      cover: null,
      code: "NLP · SUMMARIZER",
      sub: "GNews Extraction & Hashtags",
      accent: "track-ai"
    };
  }
  return {
    cover: null,
    code: "CNN · VISION",
    sub: "5-Class Object Classification",
    accent: "track-ml"
  };
}

export const Projects = ({ onSelectProject }) => {
  const { language } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTrack, setActiveTrack] = useState("all");
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const scrollerRef = useRef(null);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const didDragMoveRef = useRef(false);

  const loadProjects = useCallback(() => {
    setLoading(true);
    setError(null);
    fetch("/data/projects.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading projects:", err);
        setError(err.message || "Failed to load project specifications.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const filteredProjects = useMemo(() => {
    let list = [...projects];
    if (activeTrack !== "all") {
      list = list.filter((p) => mapRoleTrack(p.category) === activeTrack);
    }
    list.sort((a, b) => (a.priority || 99) - (b.priority || 99));
    return list;
  }, [projects, activeTrack]);

  // Duplicate items only when enough cards exist for smooth infinite loop
  const shouldLoop = filteredProjects.length >= 3;
  const renderedItems = useMemo(() => {
    return shouldLoop ? [...filteredProjects, ...filteredProjects] : filteredProjects;
  }, [filteredProjects, shouldLoop]);

  // Reset scroll position when filter changes
  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = 0;
    }
  }, [activeTrack]);

  // Smooth Auto-Scroll Loop (pauses on hover, drag, reduced-motion, or Pause toggle)
  useEffect(() => {
    if (!shouldLoop || isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const step = () => {
      const el = scrollerRef.current;
      if (el && !isHoveringRef.current && !isDraggingRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += 0.65;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldLoop, isPaused, filteredProjects.length]);

  // Mouse Drag-to-Scroll handlers
  const handleMouseDown = (e) => {
    const el = scrollerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    didDragMoveRef.current = false;
    setIsDragging(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - dragStartXRef.current;
    if (Math.abs(delta) > 6) {
      didDragMoveRef.current = true;
    }
    el.scrollLeft = dragScrollLeftRef.current - delta * 1.15;
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    // Reset didDragMove shortly after click phase completes
    window.setTimeout(() => {
      didDragMoveRef.current = false;
    }, 80);
  };

  // Left / Right Arrow Scroll Controls
  const scrollByCard = (direction) => {
    playClickSound();
    const el = scrollerRef.current;
    if (!el) return;
    const cardStep = Math.min(380, el.clientWidth * 0.85);
    if (shouldLoop) {
      const halfWidth = el.scrollWidth / 2;
      if (direction < 0 && el.scrollLeft <= 10) {
        el.scrollLeft = halfWidth;
      }
    }
    el.scrollBy({ left: direction * cardStep, behavior: "smooth" });
  };

  const handleCardClick = (project) => {
    if (didDragMoveRef.current) return;
    playClickSound();
    if (onSelectProject) onSelectProject(project);
  };

  const SPOTLIGHT_SPECS = [
    {
      id: "smartinvest-ecosystem",
      role: "Machine Learning Engineer",
      cover: "/assets/projects/covers/smartinvest.png",
      hookId: "Lihat analisis portofolio, sinyal tren IHSG live, serta tabel saham LQ45 & IDX30 secara otomatis.",
      hookEn: "Inspect live IHSG trend signals, LQ45 & IDX30 stock tables, and automated capital allocation.",
      highlightsId: [
        "Prediksi tren 3-kelas (Bullish/Sideways/Bearish) dengan BiLSTM + Attention (94.46% blind test)",
        "Simulasi pembagian modal Rupiah optimal (MVEP, SIM, CAPM) tanpa hitung manual di spreadsheet"
      ],
      highlightsEn: [
        "3-class market trend classifier (BiLSTM + Attention, 94.46% blind test accuracy)",
        "Automated portfolio weight simulation (MVEP, SIM, CAPM) in under 4 seconds"
      ],
      ctaId: "Bedah Arsitektur & Demo",
      ctaEn: "Inspect Spec & Demo"
    },
    {
      id: "nusapolicy-copilot",
      role: "AI Engineer",
      cover: "/assets/projects/covers/nusapolicy.png",
      hookId: "Tanya pasal UU PDP & PP Ketenagakerjaan tanpa takut AI mengarang, lengkap dengan sitasi resmi.",
      hookEn: "Query Indonesian labor & privacy laws with verified statute citations and zero hallucination.",
      highlightsId: [
        "Hybrid Retrieval (pgvector + PostgreSQL FTS via RRF) mencapai 98% Recall@5 di korpus regulasi",
        "Dilengkapi Auto-Redliner kontrak, isolasi multi-tenant, & Safe Refusal pada pertanyaan jebakan"
      ],
      highlightsEn: [
        "Hybrid Retrieval (pgvector + PostgreSQL FTS via RRF) achieving 98% Recall@5",
        "Includes contract Auto-Redliner, multi-tenant isolation, and Safe Refusal guardrails"
      ],
      ctaId: "Lihat Bukti & Uji Live",
      ctaEn: "Inspect Proof & Live App"
    },
    {
      id: "powerbi-executive-bi",
      role: "Data Analyst",
      cover: null,
      hookId: "Pantau Revenue, ROAS kampanye iklan, peta wilayah Indonesia, hingga produk terlaris dalam 3 layar interaktif.",
      hookEn: "Track Revenue, campaign ROAS, Indonesia regional map, and top products across 3 interactive screens.",
      highlightsId: [
        "68 visual Full HD (Summary, Marketing & Campaign ROI, Product & Portfolio Analytics)",
        "KPI DAX dinamis (ROAS, AOV, Profit Margin, % On-Time, % Returned, Avg CSAT) & Slicer lintas visual"
      ],
      highlightsEn: [
        "68 Full HD visuals across Summary, Marketing ROI, and Product Analytics pages",
        "Dynamic DAX KPIs (ROAS, AOV, Profit Margin, % On-Time, CSAT) with cross-filtering slicers"
      ],
      ctaId: "Buka Detail 3 Halaman BI",
      ctaEn: "Inspect 3-Page BI Spec"
    }
  ];

  const trackFilters = [
    {
      id: "all",
      labelId: `Semua (${projects.length || 16})`,
      labelEn: `All (${projects.length || 16})`
    },
    { id: "ai", labelId: "AI Engineer", labelEn: "AI Engineer" },
    { id: "ml", labelId: "Machine Learning Engineer", labelEn: "ML Engineer" },
    { id: "da", labelId: "Data Analyst & BI", labelEn: "Data Analyst & BI" }
  ];

  return (
    <section id="projects" className="projects-section container" aria-labelledby="projects-heading">
      <div className="section-header reveal-on-scroll">
        <span className="section-kicker-tag">
          {language === "id"
            ? "KATALOG PROYEK · AI ENGINEER · ML ENGINEER · DATA ANALYST"
            : "PROJECT SHOWCASE · AI ENGINEER · ML ENGINEER · DATA ANALYST"}
        </span>
        <h2 id="projects-heading" className="section-title">
          {language === "id"
            ? "Proyek Produksi & Analitik Terverifikasi"
            : "Verified Production & Analytics Projects"}
        </h2>
        <p className="section-subtitle">
          {language === "id"
            ? "Mulai dari 3 proyek unggulan lintas profesi di bawah ini untuk langsung melihat apa yang bisa Anda uji, lalu geser katalog lengkapnya dengan drag atau tombol panah."
            : "Start with the 3 flagship systems below to immediately see what you can inspect, then drag or scroll the full project catalog."}
        </p>
      </div>

      {/* 3-Card Persuasive Flagship Spotlight (SmartInvest, NusaPolicy, Power BI) */}
      {!loading && !error && projects.length > 0 && (
        <div className="spotlight-three-grid">
          {SPOTLIGHT_SPECS.map((spec, idx) => {
            const matched = projects.find((p) => p.id === spec.id);
            if (!matched) return null;
            const title = language === "id" ? matched.title_id : matched.title_en;
            const highlights = language === "id" ? spec.highlightsId : spec.highlightsEn;

            return (
              <article
                key={spec.id}
                className="spotlight-card surface-card"
                onClick={() => handleCardClick(matched)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCardClick(matched);
                  }
                }}
              >
                <div className="spotlight-media">
                  {spec.cover ? (
                    <img src={spec.cover} alt={title} width="480" height="270" loading="lazy" />
                  ) : (
                    <div className="spotlight-bi-preview">
                      <span className="spotlight-bi-kicker">POWER BI · 3 PAGES · 68 VISUALS</span>
                      <div className="spotlight-bi-bars">
                        <span>Summary (26)</span>
                        <span>Marketing ROAS (20)</span>
                        <span>Product AOV (22)</span>
                      </div>
                      <span className="spotlight-bi-note">
                        {language === "id"
                          ? "Arsitektur BI Interaktif (PBIX & Theme JSON)"
                          : "Interactive BI Architecture (PBIX & Theme JSON)"}
                      </span>
                    </div>
                  )}
                  <span className="spotlight-role-tag">0{idx + 1} · {spec.role}</span>
                </div>

                <div className="spotlight-body">
                  <h3 className="spotlight-title">{title}</h3>
                  <p className="spotlight-hook">
                    {language === "id" ? spec.hookId : spec.hookEn}
                  </p>
                  <ul className="spotlight-bullets">
                    {highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="spotlight-footer" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="primary-btn btn-sm"
                    onClick={() => handleCardClick(matched)}
                  >
                    {language === "id" ? spec.ctaId : spec.ctaEn}
                  </button>
                  {matched.demo_url && (
                    <a
                      href={matched.demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="secondary-btn btn-sm"
                      onClick={playClickSound}
                    >
                      <span>Live</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full Catalog Header + Filter Pills + Carousel Controls Bar */}
      <div className="catalog-subhead">
        <h3 className="catalog-subhead-title">
          {language === "id"
            ? `Katalog Lengkap (${projects.length} Proyek · Geser / Drag untuk Menjelajah)`
            : `Full Catalog (${projects.length} Projects · Drag or Scroll to Browse)`}
        </h3>
      </div>

      <div className="carousel-toolbar">
        <div
          className="project-filter-bar"
          role="group"
          aria-label={language === "id" ? "Filter profesi proyek" : "Filter projects by role"}
        >
          {trackFilters.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill ${activeTrack === tab.id ? "active" : ""}`}
              aria-pressed={activeTrack === tab.id}
              onClick={() => {
                playClickSound();
                setActiveTrack(tab.id);
              }}
            >
              {language === "id" ? tab.labelId : tab.labelEn}
            </button>
          ))}
        </div>

        <div className="carousel-controls" aria-label="Project carousel controls">
          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={() => scrollByCard(-1)}
            aria-label={language === "id" ? "Geser proyek ke kiri" : "Scroll projects left"}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="carousel-ctrl-btn carousel-pause-btn"
            aria-pressed={isPaused}
            onClick={() => {
              playClickSound();
              setIsPaused((p) => !p);
            }}
            aria-label={isPaused ? "Resume auto scroll" : "Pause auto scroll"}
          >
            {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{isPaused ? (language === "id" ? "Putar" : "Play") : (language === "id" ? "Jeda" : "Pause")}</span>
          </button>

          <button
            type="button"
            className="carousel-ctrl-btn"
            onClick={() => scrollByCard(1)}
            aria-label={language === "id" ? "Geser proyek ke kanan" : "Scroll projects right"}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Loading / Error / Empty States (R-27) */}
      {loading && (
        <div className="state-box surface-card" role="status" aria-live="polite">
          <div className="skeleton-line title-skel" />
          <div className="skeleton-line body-skel" />
          <p className="state-text">
            {language === "id" ? "Memuat proyek..." : "Loading projects..."}
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="state-box surface-card error-state" role="alert">
          <AlertCircle size={22} className="error-icon" aria-hidden="true" />
          <div>
            <h3 className="state-title">
              {language === "id" ? "Gagal memuat data proyek" : "Could not load projects"}
            </h3>
            <p className="state-text">{error}</p>
          </div>
          <button type="button" className="secondary-btn btn-sm" onClick={loadProjects}>
            <RefreshCw size={14} aria-hidden="true" />
            <span>{language === "id" ? "Coba Lagi" : "Retry"}</span>
          </button>
        </div>
      )}

      {!loading && !error && filteredProjects.length === 0 && (
        <div className="state-box surface-card">
          <p className="state-text">
            {language === "id"
              ? "Belum ada proyek di kategori ini."
              : "No projects found in this category."}
          </p>
        </div>
      )}

      {/* Compact Interactive Auto-Scroll + Drag-to-Scroll Carousel */}
      {!loading && !error && filteredProjects.length > 0 && (
        <div
          ref={scrollerRef}
          className={`project-carousel-track ${isDragging ? "is-dragging" : ""}`}
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
            stopDragging();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
        >
          {renderedItems.map((project, idx) => {
            const brand = getProjectBrandAssets(project);
            const title = language === "id" ? project.title_id : project.title_en;
            const desc = (language === "id" ? project.description_id : project.description_en) || "";

            return (
              <article
                key={`${project.id}-${idx}`}
                className={`compact-project-card surface-card ${brand.accent}`}
                onClick={() => handleCardClick(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCardClick(project);
                  }
                }}
                aria-label={`${language === "id" ? "Buka detail proyek" : "Open project details"} ${title}`}
              >
                {/* Compact 16:9 Visual Header */}
                <div className="compact-card-media">
                  {brand.cover ? (
                    <img
                      src={brand.cover}
                      alt={title}
                      width="360"
                      height="202"
                      loading="lazy"
                      draggable="false"
                    />
                  ) : (
                    <div className="compact-card-schematic">
                      <span className="compact-card-code">{brand.code}</span>
                      <span className="compact-card-schematic-sub">
                        {brand.sub}
                      </span>
                    </div>
                  )}
                  <span className="compact-role-badge">
                    {getRoleLabel(project.category, language)}
                  </span>
                </div>

                {/* Card Body */}
                <div className="compact-card-body">
                  <div className="compact-card-head">
                    <h3 className="compact-card-title">{title}</h3>
                  </div>

                  {project.highlight_metric && (
                    <div className="compact-card-metric">{project.highlight_metric}</div>
                  )}

                  <p className="compact-card-desc">
                    {desc.length > 118 ? `${desc.slice(0, 118)}...` : desc}
                  </p>

                  <div className="compact-card-tools">
                    {Array.isArray(project.tools) &&
                      project.tools.slice(0, 3).map((tool) => (
                        <span key={tool} className="skill-chip">
                          {tool}
                        </span>
                      ))}
                    {Array.isArray(project.tools) && project.tools.length > 3 && (
                      <span className="skill-chip">+{project.tools.length - 3}</span>
                    )}
                  </div>
                </div>

                {/* Card Footer Links */}
                <div
                  className="compact-card-footer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="compact-detail-trigger"
                    onClick={() => handleCardClick(project)}
                  >
                    {language === "id" ? "Detail 5 Pilar" : "5-Pillar Spec"}
                  </button>

                  <div className="compact-quick-links">
                    {project.github_repo && (
                      <a
                        href={`https://github.com/${project.github_repo}`}
                        target="_blank"
                        rel="noreferrer"
                        className="compact-link-btn"
                        aria-label={`GitHub ${title}`}
                        onClick={playClickSound}
                      >
                        <GithubIcon size={13} />
                        <span>Repo</span>
                      </a>
                    )}
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noreferrer"
                        className="compact-link-btn is-accent"
                        aria-label={`Live demo ${title}`}
                        onClick={playClickSound}
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                        <span>{project.demo_url.includes("doi.org") ? "DOI" : "Live"}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Projects;

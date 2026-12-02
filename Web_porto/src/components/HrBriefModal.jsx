import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { playClickSound } from "../utils/audio";
import { X, Copy, Check, ExternalLink } from "lucide-react";

const EMAIL = "galihputra9191@gmail.com";
const LINKEDIN_URL = "https://linkedin.com/in/galih-putra-pratama-8194bb255";
const GITHUB_URL = "https://github.com/User-Galih";
const CV_URL = "/assets/documents/CV_Galih_Putra_Pratama_ATS.pdf";

export const HrBriefModal = ({ onClose, onViewDocument }) => {
  const { language } = useLanguage();
  const [roleTab, setRoleTab] = useState("ai");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleCopyEmail = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div
      className="hr-brief-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hr-brief-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playClickSound();
          onClose();
        }
      }}
    >
      <div className="hr-brief-modal surface-card">
        <div className="hr-brief-header">
          <div>
            <span className="hr-brief-kicker">
              <span>
                {language === "id"
                  ? "HR QUICK BRIEF · RINGKASAN 30 DETIK"
                  : "HR QUICK BRIEF · 30-SECOND OVERVIEW"}
              </span>
            </span>
            <h2 id="hr-brief-title" className="hr-brief-name">
              Galih Putra Pratama
            </h2>
            <p className="hr-brief-role">
              {language === "id"
                ? "AI Engineer · Machine Learning Engineer · Data Analyst | UDINUS & BNSP RI"
                : "AI Engineer · Machine Learning Engineer · Data Analyst | UDINUS & BNSP RI"}
            </p>
          </div>
          <button
            type="button"
            className="hr-brief-close"
            onClick={() => {
              playClickSound();
              onClose();
            }}
            aria-label={language === "id" ? "Tutup HR Quick Brief" : "Close HR Quick Brief"}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* 3-Profession Role Fit Switcher */}
        <div className="hr-brief-tabs hr-brief-tabs-3" role="tablist" aria-label="Role fit view">
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "ai"}
            className={`hr-brief-tab ${roleTab === "ai" ? "active" : ""}`}
            onClick={() => {
              playClickSound();
              setRoleTab("ai");
            }}
          >
            <span>01 · AI Engineer</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "ml"}
            className={`hr-brief-tab ${roleTab === "ml" ? "active" : ""}`}
            onClick={() => {
              playClickSound();
              setRoleTab("ml");
            }}
          >
            <span>02 · ML Engineer</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "da"}
            className={`hr-brief-tab ${roleTab === "da" ? "active" : ""}`}
            onClick={() => {
              playClickSound();
              setRoleTab("da");
            }}
          >
            <span>03 · Data Analyst</span>
          </button>
        </div>

        <div className="hr-brief-body">
          {roleTab === "ai" && (
            <div className="hr-brief-grid">
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">NusaPolicy v2.0 (Hybrid RAG)</div>
                <div className="hr-brief-card-metric">98% Recall@5</div>
                <p>
                  {language === "id"
                    ? "Multi-Tenant Regulatory RAG (pgvector + FTS RRF), sitasi pasal resmi PP/UU PDP, Safe Refusal & Auto-Redliner."
                    : "Multi-Tenant Regulatory RAG (pgvector + FTS RRF), official statute citations, Safe Refusal & Auto-Redliner."}
                </p>
              </div>
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">SmartInvest Multi-Agent</div>
                <div className="hr-brief-card-metric">Gemini API + FastAPI</div>
                <p>
                  {language === "id"
                    ? "Orkestrasi multi-agent analisis sentimen, teknikal, dan sintesis portofolio dengan React 19 & Supabase."
                    : "Multi-agent sentiment, technical, and portfolio synthesis orchestrated with FastAPI, React 19 & Supabase."}
                </p>
              </div>
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">G-Prompt &amp; LLM Tooling</div>
                <div className="hr-brief-card-metric">Fullstack LLM App</div>
                <p>
                  {language === "id"
                    ? "Arsitektur fullstack terdistribusi Next.js + Python Flask dengan isolasi kunci API server-side."
                    : "Distributed Next.js + Python Flask fullstack architecture with server-side API key isolation."}
                </p>
              </div>
            </div>
          )}

          {roleTab === "ml" && (
            <div className="hr-brief-grid">
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">SmartInvest BiLSTM + Attention</div>
                <div className="hr-brief-card-metric">94.46% Blind Test</div>
                <p>
                  {language === "id"
                    ? "Model deret waktu 15 hari x 11 indikator teknikal untuk LQ45/IDX30 (Macro F1 93%) + optimasi MPT SciPy."
                    : "15-day x 11-indicator temporal model for LQ45/IDX30 (93% Macro F1) paired with SciPy MPT optimization."}
                </p>
              </div>
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">EcoVision CV Microservice</div>
                <div className="hr-brief-card-metric">Dockerized CV API</div>
                <p>
                  {language === "id"
                    ? "Klasifikasi citra sampah 12 kategori berbasis EfficientNetV2 dalam kontainer Docker + Web UI terpisah."
                    : "12-class waste image classification with EfficientNetV2 packaged in a Docker REST API + Web UI."}
                </p>
              </div>
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">JURIKTI Research &amp; QNN</div>
                <div className="hr-brief-card-metric">Published DOI · 42ms</div>
                <p>
                  {language === "id"
                    ? "Penulis Pertama komparasi SIFT vs AKAZE (dataset NIST) + eksperimen Quantum Neural Network 8-Qubit Qiskit."
                    : "First Author SIFT vs AKAZE benchmark (NIST dataset) + 8-Qubit Qiskit Quantum Neural Network study."}
                </p>
              </div>
            </div>
          )}

          {roleTab === "da" && (
            <div className="hr-brief-grid">
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">Power BI Executive Dashboard</div>
                <div className="hr-brief-card-metric">3 Pages · 68 Visuals</div>
                <p>
                  {language === "id"
                    ? "Summary, Marketing & Campaign ROI (ROAS, Avg CSAT), dan Product Analytics (AOV, Margin, % On-Time, Peta Indonesia)."
                    : "Summary, Marketing & Campaign ROI (ROAS, Avg CSAT), and Product Analytics (AOV, Margin, % On-Time, Indonesia Map)."}
                </p>
              </div>
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">Excel Retail Sales Dashboard</div>
                <div className="hr-brief-card-metric">1,200 Rows · Pure Pivot</div>
                <p>
                  {language === "id"
                    ? "Dashboard 2 tahun (50 produk) tanpa macro: Pivot Table berlapis, GETPIVOTDATA, IF + VLOOKUP checkbox dinamis, dan IFERROR."
                    : "2-year macro-free dashboard (50 products): layered Pivot Tables, GETPIVOTDATA, IF + VLOOKUP dynamic toggles, IFERROR."}
                </p>
              </div>
              <div className="hr-brief-card">
                <div className="hr-brief-card-label">BNSP Associate Data Scientist</div>
                <div className="hr-brief-card-metric">BNSP RI Certified</div>
                <p>
                  {language === "id"
                    ? "Lisensi profesi negara BNSP RI dengan penguasaan SQL, Python (Pandas/SciPy), dan storytelling KPI eksekutif."
                    : "National BNSP RI license backed by SQL, Python (Pandas/SciPy), and executive KPI storytelling."}
                </p>
              </div>
            </div>
          )}

          <div className="hr-brief-meta-strip">
            <span>
              {language === "id"
                ? "Siap Full-Time / Hybrid / Remote (WIB)"
                : "Ready for Full-Time / Hybrid / Remote (GMT+7)"}
            </span>
            <span>•</span>
            <span>Python · SQL · Power BI · Excel Pivot · TensorFlow · RAG · React</span>
          </div>
        </div>

        <div className="hr-brief-actions">
          <a
            href={CV_URL}
            download="CV_Galih_Putra_Pratama_ATS.pdf"
            className="primary-btn btn-sm"
            onClick={playClickSound}
          >
            <span>{language === "id" ? "Download CV ATS (PDF)" : "Download ATS CV (PDF)"}</span>
          </a>

          {onViewDocument && (
            <button
              type="button"
              className="secondary-btn btn-sm"
              onClick={() => {
                playClickSound();
                onClose();
                onViewDocument(CV_URL);
              }}
            >
              <span>{language === "id" ? "Pratinjau CV" : "Preview CV"}</span>
            </button>
          )}

          <button
            type="button"
            className="secondary-btn btn-sm"
            onClick={handleCopyEmail}
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>
              {copied
                ? language === "id"
                  ? "Email Disalin!"
                  : "Email Copied!"
                : language === "id"
                  ? "Salin Email"
                  : "Copy Email"}
            </span>
          </button>

          <a href={`mailto:${EMAIL}`} className="secondary-btn btn-sm" onClick={playClickSound}>
            <span>Email</span>
          </a>

          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="secondary-btn btn-sm" onClick={playClickSound}>
            <span>LinkedIn</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>

          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="secondary-btn btn-sm" onClick={playClickSound}>
            <span>GitHub</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HrBriefModal;

import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { X, ExternalLink } from "lucide-react";
import { playClickSound } from "../utils/audio";

const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const ProjectDetailModal = ({ project, onClose, onViewDocument }) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setActiveTab("overview");
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  if (!project) return null;

  const bp = project.blueprint || null;
  const laymanProofs = bp
    ? (language === "id" ? bp.layman_proof_id : bp.layman_proof_en) || []
    : [];
  const evalMetrics = bp && Array.isArray(bp.eval_metrics) ? bp.eval_metrics : [];
  const evalImages = Array.isArray(project.evaluation_images) ? project.evaluation_images : [];
  const archHtml = language === "id" ? project.architecture_id : project.architecture_en;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={() => {
        playClickSound();
        onClose();
      }}
    >
      <div className="modal-content-panel modal-dossier-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header-row">
          <div>
            <div className="modal-meta-badges">
              <span className="category-tag">{project.category || "AI Engineering"}</span>
              {project.highlight_metric && (
                <span className="flagship-metric-pill">{project.highlight_metric}</span>
              )}
            </div>
            <h2 id="modal-project-title" className="modal-title-heading">
              {language === "id" ? project.title_id : project.title_en}
            </h2>
            <p className="modal-subtitle-lead">
              {language === "id" ? project.subtitle_id : project.subtitle_en}
            </p>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={() => {
              playClickSound();
              onClose();
            }}
            aria-label={language === "id" ? "Tutup modal spesifikasi" : "Close specification modal"}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Action Strip */}
        <div className="modal-actions-bar">
          {project.github_repo && (
            <a
              href={`https://github.com/${project.github_repo}`}
              target="_blank"
              rel="noreferrer"
              className="primary-btn btn-sm"
              onClick={playClickSound}
            >
              <GithubIcon size={15} />
              <span>GitHub Repo</span>
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noreferrer"
              className="secondary-btn btn-sm"
              onClick={playClickSound}
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>{project.demo_url.includes("doi.org") ? "DOI Paper" : "Live Demo"}</span>
            </a>
          )}
          {project.video_url && (
            <a
              href={project.video_url}
              target="_blank"
              rel="noreferrer"
              className="secondary-btn btn-sm"
              onClick={playClickSound}
            >
              <span>Video Demo</span>
            </a>
          )}
          {project.presentation_url && onViewDocument && (
            <button
              type="button"
              className="secondary-btn btn-sm"
              onClick={() => {
                playClickSound();
                onViewDocument(project.presentation_url);
              }}
            >
              <span>Slide PDF</span>
            </button>
          )}
          {project.guide_url && onViewDocument && (
            <button
              type="button"
              className="secondary-btn btn-sm"
              onClick={() => {
                playClickSound();
                onViewDocument(project.guide_url);
              }}
            >
              <span>User Guide PDF</span>
            </button>
          )}
        </div>

        {/* Clean SaaS Tab Bar */}
        <div className="modal-dossier-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "overview"}
            className={`modal-dossier-tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => {
              playClickSound();
              setActiveTab("overview");
            }}
          >
            {language === "id" ? "01. Ringkasan & Bukti Awam" : "01. Overview & Layman Proof"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "architecture"}
            className={`modal-dossier-tab ${activeTab === "architecture" ? "active" : ""}`}
            onClick={() => {
              playClickSound();
              setActiveTab("architecture");
            }}
          >
            {language === "id" ? "02. Arsitektur & Evaluasi" : "02. Architecture & Metrics"}
          </button>
          {evalImages.length > 0 && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "evidence"}
              className={`modal-dossier-tab ${activeTab === "evidence" ? "active" : ""}`}
              onClick={() => {
                playClickSound();
                setActiveTab("evidence");
              }}
            >
              {language === "id" ? `03. Bukti Visual (${evalImages.length})` : `03. Visual Evidence (${evalImages.length})`}
            </button>
          )}
        </div>

        {/* TAB 1: Overview & 5-Pillar Business/Layman Proof */}
        {activeTab === "overview" && (
          <div className="modal-dossier-body">
            <p className="modal-body-text">
              {language === "id" ? project.description_id : project.description_en}
            </p>

            {bp && (
              <div className="modal-pillar-grid">
                <div className="modal-pillar-card">
                  <div className="modal-pillar-kicker">
                    {language === "id" ? "PILAR 01 · FUNGSI SISTEM" : "PILLAR 01 · SYSTEM PIPELINE"}
                  </div>
                  <p>{language === "id" ? bp.function_id : bp.function_en}</p>
                </div>

                <div className="modal-pillar-card">
                  <div className="modal-pillar-kicker">
                    {language === "id" ? "PILAR 02 · NILAI BISNIS" : "PILLAR 02 · BUSINESS VALUE"}
                  </div>
                  <p>{language === "id" ? bp.utility_id : bp.utility_en}</p>
                </div>

                <div className="modal-pillar-card">
                  <div className="modal-pillar-kicker">
                    {language === "id" ? "PILAR 03 · TARGET PENGGUNA" : "PILLAR 03 · TARGET AUDIENCE"}
                  </div>
                  <p>{language === "id" ? bp.target_id : bp.target_en}</p>
                </div>
              </div>
            )}

            {laymanProofs.length > 0 && (
              <div className="modal-layman-box">
                <div className="modal-pillar-kicker">
                  {language === "id"
                    ? "PILAR 04 · BUKTI KEBERHASILAN 10 DETIK (NON-TEKNIS)"
                    : "PILLAR 04 · 10-SECOND LAYMAN PROOF"}
                </div>
                <ul className="modal-layman-list">
                  {laymanProofs.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(project.tools) && project.tools.length > 0 && (
              <div className="modal-tools-row">
                {project.tools.map((t) => (
                  <span key={t} className="skill-chip">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Architecture & Evaluation Matrix */}
        {activeTab === "architecture" && (
          <div className="modal-dossier-body">
            {evalMetrics.length > 0 && (
              <div className="modal-eval-wrap">
                <div className="modal-pillar-kicker">
                  {language === "id"
                    ? "PILAR 05 · MATRIKS EVALUASI & ABLATION"
                    : "PILLAR 05 · EVALUATION & ABLATION MATRIX"}
                </div>
                <div className="modal-eval-table-scroll">
                  <table className="modal-eval-table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Baseline</th>
                        <th>Production / Optimized</th>
                        <th>Secondary / Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {evalMetrics.map((m, idx) => (
                        <tr key={idx}>
                          <td className="eval-comp">{m.component}</td>
                          <td>{m.baseline}</td>
                          <td className="eval-opt">{m.optimized}</td>
                          <td>{m.secondary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {archHtml && (
              <div
                className="modal-arch-html"
                dangerouslySetInnerHTML={{ __html: archHtml }}
              />
            )}
          </div>
        )}

        {/* TAB 3: Visual Evidence / Confusion Matrices */}
        {activeTab === "evidence" && evalImages.length > 0 && (
          <div className="modal-dossier-body">
            <div className="modal-evidence-grid">
              {evalImages.map((img, idx) => {
                const src = img.url.startsWith("/") ? img.url : `/${img.url}`;
                return (
                  <figure key={idx} className="modal-evidence-card">
                    <button
                      type="button"
                      className="modal-evidence-img-btn"
                      onClick={() => {
                        playClickSound();
                        if (onViewDocument) onViewDocument(src);
                      }}
                    >
                      <img
                        src={src}
                        alt={language === "id" ? img.title_id : img.title_en}
                        loading="lazy"
                      />
                    </button>
                    <figcaption>
                      <strong>{language === "id" ? img.title_id : img.title_en}</strong>
                      <p>{language === "id" ? img.description_id : img.description_en}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailModal;

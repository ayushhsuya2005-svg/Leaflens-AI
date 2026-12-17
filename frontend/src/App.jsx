import React, { useState } from 'react';
import axios from 'axios';
import { Loader2, Zap, AlertTriangle, CheckCircle2, Brain, BarChart3, Leaf } from 'lucide-react';
import ImageDropzone from './components/ImageDropzone';

// ─── LeafLens AI — Plant Disease Classes (PlantVillage Potato Dataset) ───
const CLASS_NAMES = [
  'Early Blight', 'Late Blight', 'Healthy'
];

const API_URL = 'http://127.0.0.1:8000/predict';

// Sorted top-N probabilities for the chart
function getTopProbs(rawProbs, classNames, topN = 10) {
  return rawProbs
    .map((p, i) => ({
      label: classNames[i] ?? `Class ${i}`,
      prob: p,
    }))
    .sort((a, b) => b.prob - a.prob)
    .slice(0, topN);
}

// LeafLens SVG Logo Icon
function LeafLensIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0D1B2A"/>
      <ellipse cx="16" cy="17" rx="7" ry="10" fill="#22c55e" opacity="0.9"/>
      <circle cx="16" cy="16" r="5" stroke="#06b6d4" strokeWidth="2" fill="none"/>
      <circle cx="16" cy="16" r="2" fill="#06b6d4"/>
      {/* Neural dots */}
      <circle cx="11" cy="12" r="0.8" fill="#06b6d4" opacity="0.5"/>
      <circle cx="21" cy="12" r="0.8" fill="#06b6d4" opacity="0.5"/>
      <circle cx="11" cy="22" r="0.8" fill="#06b6d4" opacity="0.5"/>
      <circle cx="21" cy="22" r="0.8" fill="#06b6d4" opacity="0.5"/>
    </svg>
  );
}

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail ||
        'Could not connect to the backend. Please make sure the FastAPI server is running on port 10000.'
      );
    } finally {
      setLoading(false);
    }
  };

  const topProbs = result?.raw_probabilities
    ? getTopProbs(result.raw_probabilities, CLASS_NAMES)
    : [];

  const topClass = topProbs[0];

  // Disease severity color
  const getSeverityColor = (className) => {
    if (className === 'Healthy') return 'var(--color-healthy)';
    if (className === 'Early Blight') return 'var(--color-early)';
    if (className === 'Late Blight') return 'var(--color-late)';
    return 'var(--accent)';
  };

  return (
    <>
      {/* Animated Background */}
      <div className="bg-scene" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>
      <div className="bg-grid" aria-hidden="true" />

      <div className="app-wrapper">
        {/* ── Navbar ── */}
        <nav className="navbar">
          <div className="nav-brand">
            <LeafLensIcon size={32} />
            <span className="nav-title">
              LeafLens <span className="nav-title-ai">AI</span>
            </span>
          </div>
          <span className="nav-badge">
            <Leaf size={11} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            Plant Disease Detector · Live
          </span>
        </nav>

        {/* ── Hero ── */}
        <header className="hero">
          <div className="hero-chip" aria-label="Status: Online">
            <span className="hero-chip-dot" />
            AI-Powered Leaf Disease Classification
          </div>
          <h1>
            See Beyond<br />
            <span className="gradient-text">the Surface</span>
          </h1>
          <p>
            Upload a potato leaf image and <strong>LeafLens AI</strong> instantly detects
            whether it's affected by Early Blight, Late Blight, or perfectly Healthy —
            powered by a deep CNN model.
          </p>
          <div className="stats-row" aria-label="Model statistics">
            <div className="stat-item">
              <div className="stat-value">CNN</div>
              <div className="stat-label">Architecture</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <div className="stat-value">3</div>
              <div className="stat-label">Disease Classes</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <div className="stat-value">256²</div>
              <div className="stat-label">Input Size</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <div className="stat-value">&lt;1s</div>
              <div className="stat-label">Inference</div>
            </div>
          </div>

          {/* Disease legend pills */}
          <div className="disease-legend" aria-label="Detectable diseases">
            <span className="legend-pill legend-healthy">🟢 Healthy</span>
            <span className="legend-pill legend-early">🟡 Early Blight</span>
            <span className="legend-pill legend-late">🔴 Late Blight</span>
          </div>
        </header>

        {/* ── Main Card ── */}
        <main className="main-card">
          {/* Dropzone */}
          <ImageDropzone file={file} setFile={setFile} />

          {/* Action Button */}
          <div className="action-area">
            <button
              id="predict-btn"
              className="btn-analyze"
              onClick={handlePredict}
              disabled={!file || loading}
              aria-label="Analyze leaf image with LeafLens AI"
            >
              {loading ? (
                <>
                  <Loader2 className="spinner" aria-hidden="true" />
                  Scanning Leaf…
                </>
              ) : (
                <>
                  <Leaf size={20} aria-hidden="true" />
                  Scan with LeafLens AI
                </>
              )}
            </button>

            {loading && (
              <div className="loading-bar" role="progressbar" aria-label="Processing">
                <div className="loading-bar-fill" />
              </div>
            )}

            {!file && !loading && (
              <p className="btn-hint">Upload a potato leaf image above to get started</p>
            )}
          </div>

          {/* ── Error ── */}
          {error && (
            <div className="error-card" role="alert">
              <AlertTriangle size={18} className="error-icon" aria-hidden="true" />
              <div>
                <div className="error-title">Scan Failed</div>
                <div className="error-message">{error}</div>
              </div>
            </div>
          )}

          {/* ── Result ── */}
          {result && topClass && (
            <section className="result-card" aria-label="Prediction result">
              {/* Banner */}
              <div className="result-header-banner">
                <div className="result-label">
                  <span className="result-label-dot" aria-hidden="true" />
                  Scan Complete
                </div>
                <div className="result-check-icon" aria-hidden="true">
                  <CheckCircle2 size={16} />
                </div>
              </div>

              {/* Body */}
              <div className="result-body">
                {/* Top class */}
                <div
                  className="result-class-name"
                  style={{ color: getSeverityColor(result.class_name) }}
                >
                  {result.class_name === 'Healthy' ? '🌿' : result.class_name === 'Early Blight' ? '⚠️' : '🚨'}{' '}
                  {result.class_name}
                </div>
                <div className="result-class-sub">
                  LeafLens AI diagnosis · PlantVillage Potato Dataset
                </div>

                {/* Confidence Bar */}
                <div className="confidence-section">
                  <div className="confidence-header">
                    <span className="confidence-label">
                      <Brain size={13} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} aria-hidden="true" />
                      Confidence
                    </span>
                    <span className="confidence-value">
                      {result.confidence_percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="confidence-bar-track">
                    <div
                      className="confidence-bar-fill"
                      style={{ width: `${result.confidence_percentage}%` }}
                      role="meter"
                      aria-valuenow={result.confidence_percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                </div>

                {/* Probability Distribution */}
                {topProbs.length > 0 && (
                  <div>
                    <div className="prob-section-title">
                      <BarChart3 size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} aria-hidden="true" />
                      All Class Probabilities
                    </div>
                    <div className="prob-list" role="list">
                      {topProbs.map((item, idx) => {
                        const isTop = idx === 0;
                        const pct = (item.prob * 100).toFixed(1);
                        return (
                          <div key={item.label} className="prob-row" role="listitem">
                            <div className={`prob-label ${isTop ? 'is-top' : ''}`}>
                              {item.label}
                            </div>
                            <div className="prob-track">
                              <div
                                className={`prob-fill ${isTop ? 'is-top' : 'is-other'}`}
                                style={{ width: `${item.prob * 100}%` }}
                              />
                            </div>
                            <div className={`prob-pct ${isTop ? 'is-top' : ''}`}>
                              {pct}%
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>

        {/* ── Footer ── */}
        <footer className="footer">
          <p>
            <LeafLensIcon size={14} />
            {' '}Built with FastAPI · React · TensorFlow · CNN Deep Learning
          </p>
          <p>© 2026 <strong>LeafLens AI</strong>. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}

export default App;

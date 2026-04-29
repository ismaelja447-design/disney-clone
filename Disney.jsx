// main.jsx (yoki index.js)
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './DisneyApp'

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
import { useState, useEffect, useCallback } from "react";

// ─── Google Fonts ────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

// ─── MOVIE DATA ──────────────────────────────────────────────
const MOVIES = [
  { id: 1,  type: "cartoon", title: "Princess and the Frog", img: "images/princess-frog.jpg",    year: 2009, rating: 7.1, desc: "A young girl dreams of opening her own restaurant while magically transformed into a frog." },
  { id: 2,  type: "cartoon", title: "Onward",                img: "images/Onward.jpg",            year: 2020, rating: 7.4, desc: "Two elf brothers embark on a quest to bring their father back for one day." },
  { id: 3,  type: "cartoon", title: "Incredibles 2",         img: "images/Incredibles2.jpg",      year: 2018, rating: 7.6, desc: "Elastigirl springs into action to save the day while Mr. Incredible faces a different challenge." },
  { id: 4,  type: "cartoon", title: "Toy Story",             img: "images/toy-story.jpg",         year: 1995, rating: 8.3, desc: "A cowboy doll is profoundly threatened when a new spaceman toy takes his place." },
  { id: 5,  type: "movie",   title: "Avengers",              img: "images/Avangers.jpg",          year: 2012, rating: 8.0, desc: "Earth's mightiest heroes must come together to stop the Asgardian Loki." },
  { id: 6,  type: "movie",   title: "Beauty and the Beast",  img: "images/beauty_and_the_beast.jpg", year: 2017, rating: 7.1, desc: "An enchanted prince and a bibliophile discover that true beauty is found within." },
  { id: 7,  type: "movie",   title: "The Wizard of Oz 2",    img: "images/oz.jpg",                year: 2023, rating: 6.8, desc: "Dorothy returns to the magical land of Oz for a brand new adventure." },
  { id: 8,  type: "series",  title: "Loki",                  img: "images/loki.jpg",              year: 2021, rating: 8.2, desc: "The mercurial villain Loki resumes his role as the God of Mischief in a new TVA adventure." },
];

const NAV_ITEMS = [
  { label: "Home",     filter: "all"     },
  { label: "Movies",   filter: "movie"   },
  { label: "Series",   filter: "series"  },
  { label: "Cartoons", filter: "cartoon" },
];

const SECTION_TITLES = {
  all:     "All Titles",
  movie:   "Popular Movies",
  series:  "Popular Series",
  cartoon: "Popular Cartoons",
};

// ─── STYLES ──────────────────────────────────────────────────
const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg-base:        #06080f;
    --bg-surface:     #0c1022;
    --bg-glass:       rgba(255,255,255,0.04);
    --bg-glass-hover: rgba(255,255,255,0.08);
    --border-glass:   rgba(255,255,255,0.08);
    --border-accent:  rgba(255,214,0,0.35);
    --text-primary:   #f0edff;
    --text-secondary: #8b8fa8;
    --text-muted:     #484c63;
    --accent:         #ffd600;
    --accent-glow:    rgba(255,214,0,0.25);
    --accent-dim:     rgba(255,214,0,0.10);
    --accent-hover:   #ffe033;
    --shadow-card:    0 8px 32px rgba(0,0,0,0.6);
    --shadow-hover:   0 24px 64px rgba(0,0,0,0.7), 0 0 0 1px var(--border-accent), 0 0 30px var(--accent-glow);
    --radius-sm:  12px;
    --radius-md:  20px;
    --radius-lg:  28px;
    --trans:      0.35s cubic-bezier(0.4,0,0.2,1);
    --font-d:     'Syne', sans-serif;
    --font-b:     'DM Sans', sans-serif;
  }

  .light {
    --bg-base:        #eef2ff;
    --bg-surface:     #e0e8ff;
    --bg-glass:       rgba(255,255,255,0.6);
    --bg-glass-hover: rgba(255,255,255,0.85);
    --border-glass:   rgba(100,120,255,0.15);
    --border-accent:  rgba(90,60,200,0.35);
    --text-primary:   #0f1133;
    --text-secondary: #3a3f6e;
    --text-muted:     #9099cc;
    --accent:         #5a3cc8;
    --accent-glow:    rgba(90,60,200,0.2);
    --accent-dim:     rgba(90,60,200,0.08);
    --accent-hover:   #7255e0;
    --shadow-card:    0 8px 32px rgba(60,80,200,0.1);
    --shadow-hover:   0 24px 64px rgba(60,80,200,0.2), 0 0 0 1px var(--border-accent);
  }

  body {
    font-family: var(--font-b);
    background: var(--bg-base);
    color: var(--text-primary);
    overflow-x: hidden;
    transition: background var(--trans), color var(--trans);
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
  }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg-base); }
  ::-webkit-scrollbar-thumb { background: var(--text-muted); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--accent); }
  ::selection { background: var(--accent-dim); color: var(--accent); }

  /* ── HEADER ── */
  .header {
    position: sticky; top: 16px; z-index: 100;
    max-width: 1380px; margin: 20px auto 0; padding: 0 24px;
    animation: slideDown 0.7s cubic-bezier(0.22,1,0.36,1) both;
  }
  @keyframes slideDown {
    from { transform: translateY(-48px); opacity: 0; }
    to   { transform: translateY(0);     opacity: 1; }
  }
  .header-inner {
    background: var(--bg-glass);
    border: 1px solid var(--border-glass);
    border-radius: var(--radius-lg);
    backdrop-filter: blur(24px) saturate(180%);
    box-shadow: var(--shadow-card), inset 0 1px 0 rgba(255,255,255,0.06);
    padding: 10px 28px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    transition: background var(--trans);
  }

  /* ── LOGO ── */
  .logo {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--font-d); font-size: 24px; font-weight: 800;
    letter-spacing: 2px; color: var(--accent); text-decoration: none;
    transition: var(--trans); cursor: pointer; flex-shrink: 0;
  }
  .logo-plus { color: var(--text-primary); opacity: 0.4; font-weight: 300; }
  .logo-icon {
    width: 40px; height: 40px; border-radius: 10px; object-fit: cover;
    filter: drop-shadow(0 0 8px var(--accent-glow));
    transition: var(--trans);
  }
  .logo:hover { color: var(--accent-hover); }
  .logo:hover .logo-icon { transform: rotate(12deg) scale(1.1); }

  /* ── NAV ── */
  .nav { display: flex; align-items: center; gap: 4px; }
  .nav-btn {
    font-family: var(--font-b); font-size: 13px; font-weight: 500;
    color: var(--text-secondary); background: transparent;
    border: 1px solid transparent; border-radius: var(--radius-sm);
    padding: 7px 15px; cursor: pointer; transition: var(--trans); white-space: nowrap;
  }
  .nav-btn:hover { color: var(--accent); background: var(--accent-dim); border-color: var(--border-accent); }
  .nav-btn.active { color: var(--accent); background: var(--accent-dim); border-color: var(--border-accent); }

  /* ── HEADER ACTIONS ── */
  .header-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }

  /* ── SEARCH BOX ── */
  .search-wrap {
    position: relative; display: flex; align-items: center;
    transition: var(--trans);
  }
  .search-icon {
    position: absolute; left: 12px; font-size: 14px;
    color: var(--text-muted); pointer-events: none; z-index: 1;
  }
  .search-input {
    font-family: var(--font-b); font-size: 13px;
    background: var(--bg-glass); border: 1px solid var(--border-glass);
    border-radius: 999px; color: var(--text-primary);
    padding: 8px 16px 8px 36px; width: 200px;
    outline: none; transition: var(--trans);
  }
  .search-input::placeholder { color: var(--text-muted); }
  .search-input:focus {
    border-color: var(--border-accent); background: var(--bg-glass-hover);
    box-shadow: 0 0 0 3px var(--accent-dim); width: 240px;
  }

  /* ── ICON BTNS ── */
  .icon-btn {
    width: 40px; height: 40px; border-radius: 50%;
    background: var(--bg-glass); border: 1px solid var(--border-glass);
    color: var(--text-secondary); font-size: 17px;
    cursor: pointer; transition: var(--trans);
    display: flex; align-items: center; justify-content: center;
  }
  .icon-btn:hover {
    background: var(--accent-dim); border-color: var(--border-accent);
    color: var(--accent); transform: scale(1.1);
  }
  .icon-btn.fav-active { background: var(--accent-dim); border-color: var(--border-accent); color: var(--accent); }

  /* ── HERO ── */
  .hero {
    max-width: 1380px; margin: 16px auto 0; padding: 0 24px;
    animation: heroReveal 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s both;
  }
  @keyframes heroReveal {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .hero-inner {
    background: var(--bg-glass);
    border: 1px solid var(--border-glass);
    border-radius: var(--radius-lg);
    backdrop-filter: blur(24px) saturate(180%);
    box-shadow: var(--shadow-card), inset 0 1px 0 rgba(255,255,255,0.05);
    padding: 60px 64px;
    display: flex; align-items: center; justify-content: space-between; gap: 48px;
    position: relative; overflow: hidden;
  }
  .hero-inner::before {
    content: ''; position: absolute; top: 0; right: 0;
    width: 50%; height: 100%;
    background: radial-gradient(ellipse at 80% 40%, rgba(74,144,255,0.07) 0%, transparent 65%);
    pointer-events: none;
  }
  .hero-inner::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 40%; height: 3px;
    background: linear-gradient(to right, var(--accent), transparent);
    border-radius: 0 0 0 var(--radius-lg);
  }
  .hero-text { max-width: 500px; z-index: 2; }
  .hero-eyebrow {
    font-size: 11px; font-weight: 500; letter-spacing: 3px;
    text-transform: uppercase; color: var(--accent); opacity: 0.85; margin-bottom: 14px;
  }
  .hero-text h2 {
    font-family: var(--font-d); font-size: 48px; font-weight: 800;
    line-height: 1.15; letter-spacing: -1px; margin-bottom: 16px;
    background: linear-gradient(135deg, var(--text-primary) 40%, var(--accent) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .hero-sub {
    font-size: 15px; line-height: 1.75; color: var(--text-secondary);
    font-weight: 300; margin-bottom: 28px;
  }
  .hero-badges { display: flex; gap: 10px; flex-wrap: wrap; }
  .badge {
    padding: 7px 16px; border-radius: 999px;
    background: var(--accent-dim); border: 1px solid var(--border-accent);
    color: var(--accent); font-size: 12px; font-weight: 500; letter-spacing: 0.3px;
    transition: var(--trans); cursor: default;
  }
  .badge:hover { background: var(--accent); color: #000; transform: translateY(-2px); }
  .hero-img-wrap { position: relative; z-index: 2; flex-shrink: 0; }
  .hero-img {
    width: 320px; max-width: 100%;
    filter: drop-shadow(0 20px 48px rgba(0,0,0,0.5));
    animation: float 4s ease-in-out infinite;
  }
  @keyframes float {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-18px); }
  }

  /* ── SECTION ── */
  .section {
    max-width: 1380px; margin: 0 auto; padding: 48px 24px 64px;
  }
  .section-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 32px;
  }
  .section-title {
    font-family: var(--font-d); font-size: 26px; font-weight: 700;
    letter-spacing: -0.4px; display: flex; align-items: center; gap: 12px;
  }
  .section-title::before {
    content: ''; display: inline-block; width: 4px; height: 26px;
    background: var(--accent); border-radius: 2px;
    box-shadow: 0 0 12px var(--accent-glow);
  }
  .count-badge {
    font-family: var(--font-b); font-size: 12px; font-weight: 500;
    color: var(--text-muted); background: var(--bg-glass);
    border: 1px solid var(--border-glass); border-radius: 999px;
    padding: 3px 12px; margin-left: 8px;
  }

  /* ── EMPTY STATE ── */
  .empty {
    text-align: center; padding: 80px 0; color: var(--text-muted);
    font-size: 15px; font-family: var(--font-b);
  }
  .empty-icon { font-size: 48px; margin-bottom: 12px; opacity: 0.4; }

  /* ── GRID ── */
  .grid { display: flex; gap: 20px; flex-wrap: wrap; }

  /* ── MOVIE CARD ── */
  .card-wrap { text-decoration: none; color: inherit; }
  .card {
    width: 185px; height: 278px; position: relative;
    border-radius: var(--radius-md); overflow: hidden;
    background: var(--bg-surface); cursor: pointer;
    border: 1px solid var(--border-glass);
    box-shadow: var(--shadow-card);
    transition: transform var(--trans), box-shadow var(--trans), border-color var(--trans);
    animation: fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .card:hover {
    transform: translateY(-14px) scale(1.02);
    box-shadow: var(--shadow-hover);
    border-color: var(--border-accent);
  }
  .card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s cubic-bezier(0.4,0,0.2,1); display: block; }
  .card:hover img { transform: scale(1.08); }

  .card-label {
    position: absolute; left: 0; right: 0; bottom: 0;
    padding: 44px 14px 14px;
    font-size: 13px; font-weight: 600; color: #fff; letter-spacing: 0.1px;
    background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
    pointer-events: none;
  }
  .card-type {
    position: absolute; top: 10px; left: 10px;
    background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.12);
    backdrop-filter: blur(8px); color: rgba(255,255,255,0.7);
    font-size: 10px; font-weight: 600; letter-spacing: 1px;
    text-transform: uppercase; padding: 3px 9px; border-radius: 6px;
    opacity: 0; transform: translateY(-4px); transition: opacity 0.3s, transform 0.3s;
    pointer-events: none;
  }
  .card:hover .card-type { opacity: 1; transform: translateY(0); }

  /* Fav btn on card */
  .card-fav {
    position: absolute; top: 8px; right: 8px;
    width: 32px; height: 32px; border-radius: 50%;
    background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.12);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    font-size: 15px; cursor: pointer;
    opacity: 0; transform: scale(0.8);
    transition: opacity 0.3s, transform 0.3s, background 0.2s;
    z-index: 3;
  }
  .card:hover .card-fav, .card-fav.visible { opacity: 1; transform: scale(1); }
  .card-fav:hover { background: rgba(255,214,0,0.25); transform: scale(1.15); }

  /* ── MODAL ── */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(6,8,15,0.85);
    backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
    animation: fadeIn 0.25s ease both;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: var(--bg-surface);
    border: 1px solid var(--border-glass);
    border-radius: var(--radius-lg);
    box-shadow: 0 32px 80px rgba(0,0,0,0.8);
    max-width: 680px; width: 100%;
    overflow: hidden; position: relative;
    animation: modalUp 0.35s cubic-bezier(0.22,1,0.36,1) both;
  }
  @keyframes modalUp {
    from { opacity: 0; transform: translateY(32px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0)    scale(1);    }
  }
  .modal-img {
    width: 100%; height: 300px; object-fit: cover; display: block;
    position: relative;
  }
  .modal-img-overlay {
    position: absolute; top: 0; left: 0; right: 0; height: 300px;
    background: linear-gradient(to bottom, transparent 40%, var(--bg-surface) 100%);
    pointer-events: none;
  }
  .modal-body { padding: 28px 32px 36px; }
  .modal-meta {
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 12px; flex-wrap: wrap;
  }
  .modal-type {
    font-size: 11px; font-weight: 600; letter-spacing: 1.5px;
    text-transform: uppercase; color: var(--accent);
    background: var(--accent-dim); border: 1px solid var(--border-accent);
    padding: 3px 10px; border-radius: 6px;
  }
  .modal-year { font-size: 13px; color: var(--text-muted); }
  .modal-rating {
    font-size: 13px; font-weight: 600; color: var(--accent);
    background: var(--accent-dim); border-radius: 6px; padding: 2px 9px;
  }
  .modal-title {
    font-family: var(--font-d); font-size: 32px; font-weight: 800;
    letter-spacing: -0.5px; margin-bottom: 12px; color: var(--text-primary);
  }
  .modal-desc { font-size: 14px; line-height: 1.75; color: var(--text-secondary); margin-bottom: 28px; }
  .modal-actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-play {
    display: flex; align-items: center; gap: 8px;
    background: var(--accent); color: #000;
    font-family: var(--font-b); font-size: 14px; font-weight: 700;
    border: none; border-radius: var(--radius-sm); padding: 12px 28px;
    cursor: pointer; transition: var(--trans); letter-spacing: 0.3px;
  }
  .btn-play:hover { background: var(--accent-hover); transform: scale(1.04); }
  .btn-fav-modal {
    display: flex; align-items: center; gap: 8px;
    background: var(--bg-glass); color: var(--text-secondary);
    font-family: var(--font-b); font-size: 14px; font-weight: 500;
    border: 1px solid var(--border-glass); border-radius: var(--radius-sm);
    padding: 12px 24px; cursor: pointer; transition: var(--trans);
  }
  .btn-fav-modal:hover { background: var(--accent-dim); color: var(--accent); border-color: var(--border-accent); }
  .btn-fav-modal.active { background: var(--accent-dim); color: var(--accent); border-color: var(--border-accent); }
  .modal-close {
    position: absolute; top: 14px; right: 14px; z-index: 10;
    width: 36px; height: 36px; border-radius: 50%;
    background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.12);
    backdrop-filter: blur(8px); color: #fff; font-size: 18px;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: var(--trans);
  }
  .modal-close:hover { background: rgba(255,214,0,0.2); color: var(--accent); transform: scale(1.1); }

  /* ── FOOTER ── */
  .footer {
    max-width: 1380px; margin: 0 auto 40px; padding: 0 24px;
  }
  .footer-inner {
    background: var(--bg-glass); border: 1px solid var(--border-glass);
    border-radius: var(--radius-lg); backdrop-filter: blur(24px);
    padding: 24px 32px; text-align: center;
    font-size: 12px; color: var(--text-muted); letter-spacing: 0.3px;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .header-inner { padding: 10px 16px; }
    .search-input { width: 140px; }
    .search-input:focus { width: 170px; }
    .hero-inner { flex-direction: column; text-align: center; padding: 44px 28px; gap: 32px; }
    .hero-text h2 { font-size: 34px; }
    .hero-badges { justify-content: center; }
    .hero-img { width: 240px; }
    .hero-inner::after { display: none; }
    .grid { justify-content: center; }
    .modal-title { font-size: 24px; }
    .modal-body { padding: 20px 22px 28px; }
  }
  @media (max-width: 480px) {
    .nav-btn { font-size: 11px; padding: 6px 10px; }
    .card { width: 150px; height: 225px; }
    .card-label { font-size: 11px; }
    .search-input { width: 110px; }
  }
`;

// ─── INJECT STYLES ────────────────────────────────────────────
const styleEl = document.createElement("style");
styleEl.textContent = css;
document.head.appendChild(styleEl);

// ════════════════════════════════════════════════════════════════
// COMPONENTS
// ════════════════════════════════════════════════════════════════

// ── MovieCard ────────────────────────────────────────────────
function MovieCard({ movie, isFav, onFavToggle, onOpenModal, delay = 0 }) {
  const typeLabel = movie.type.charAt(0).toUpperCase() + movie.type.slice(1);

  return (
    <div
      className="card"
      style={{ animationDelay: `${delay}s` }}
      onClick={() => onOpenModal(movie)}
    >
      <img src={movie.img} alt={movie.title} loading="lazy" />
      <div className="card-type">{typeLabel}</div>

      <button
        className={`card-fav${isFav ? " visible" : ""}`}
        onClick={(e) => { e.stopPropagation(); onFavToggle(movie.id); }}
        title={isFav ? "Remove from favorites" : "Add to favorites"}
        aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
      >
        {isFav ? "❤️" : "🤍"}
      </button>

      <div className="card-label">{movie.title}</div>
    </div>
  );
}

// ── Modal ────────────────────────────────────────────────────
function Modal({ movie, isFav, onFavToggle, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div style={{ position: "relative" }}>
          <img className="modal-img" src={movie.img} alt={movie.title} />
          <div className="modal-img-overlay" />
        </div>

        <div className="modal-body">
          <div className="modal-meta">
            <span className="modal-type">{movie.type}</span>
            <span className="modal-year">{movie.year}</span>
            <span className="modal-rating">⭐ {movie.rating}</span>
          </div>

          <h2 className="modal-title">{movie.title}</h2>
          <p className="modal-desc">{movie.desc}</p>

          <div className="modal-actions">
            <button className="btn-play">▶ Play Now</button>
            <button
              className={`btn-fav-modal${isFav ? " active" : ""}`}
              onClick={() => onFavToggle(movie.id)}
            >
              {isFav ? "❤️ Saved" : "🤍 Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// MAIN APP
// ════════════════════════════════════════════════════════════════
export default function App() {
  const [theme,     setTheme]     = useState(() => localStorage.getItem("theme") || "dark");
  const [filter,    setFilter]    = useState("all");
  const [search,    setSearch]    = useState("");
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("disney_favs") || "[]"); }
    catch { return []; }
  });
  const [showFavs,  setShowFavs]  = useState(false);
  const [modal,     setModal]     = useState(null);

  // Sync theme class & localStorage
  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem("disney_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  const toggleFav = useCallback((id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }, []);

  // Filtered + searched list
  const displayed = MOVIES.filter(m => {
    const byFav    = showFavs ? favorites.includes(m.id) : true;
    const byFilter = filter === "all" || m.type === filter;
    const bySearch = m.title.toLowerCase().includes(search.toLowerCase().trim());
    return byFav && byFilter && bySearch;
  });

  const sectionTitle = showFavs
    ? "My Favorites"
    : SECTION_TITLES[filter];

  return (
    <>
      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-inner">
          {/* Logo */}
          <a className="logo" href="#">
            <img className="logo-icon" src="images/disney_icon.jpg" alt="Disney" />
            Disney<span className="logo-plus">+</span>
          </a>

          {/* Nav filters */}
          <nav className="nav" aria-label="Filter navigation">
            {NAV_ITEMS.map(item => (
              <button
                key={item.filter}
                className={`nav-btn${filter === item.filter && !showFavs ? " active" : ""}`}
                onClick={() => { setFilter(item.filter); setShowFavs(false); }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="header-actions">
            {/* Search */}
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                aria-label="Search movies"
              />
            </div>

            {/* Favorites toggle */}
            <button
              className={`icon-btn${showFavs ? " fav-active" : ""}`}
              onClick={() => setShowFavs(v => !v)}
              title="My Favorites"
              aria-label="Toggle favorites"
            >
              {showFavs ? "❤️" : "🤍"}
            </button>

            {/* Theme */}
            <button
              className="icon-btn"
              onClick={toggleTheme}
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="hero" aria-label="Hero banner">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-eyebrow">Stream Unlimited</p>
            <h2>Your favorite movies<br />in one place</h2>
            <p className="hero-sub">Marvel, Pixar, Star Wars and more — all in stunning quality.</p>
            <div className="hero-badges">
              <span className="badge">🎬 Movies</span>
              <span className="badge">📺 Series</span>
              <span className="badge">✨ Cartoons</span>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img className="hero-img" src="images/mikki.png" alt="Mickey Mouse" />
          </div>
        </div>
      </section>

      {/* ── MOVIES SECTION ── */}
      <section className="section" aria-label="Content library">
        <div className="section-header">
          <h3 className="section-title">
            {sectionTitle}
            <span className="count-badge">{displayed.length}</span>
          </h3>
        </div>

        {displayed.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">{showFavs ? "💔" : "🎬"}</div>
            <p>
              {showFavs
                ? "No favorites yet — click 🤍 on any card!"
                : search
                  ? `No results for "${search}"`
                  : "Nothing found."}
            </p>
          </div>
        ) : (
          <div className="grid">
            {displayed.map((movie, i) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFav={favorites.includes(movie.id)}
                onFavToggle={toggleFav}
                onOpenModal={setModal}
                delay={i * 0.06}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          © 2025 Disney Clone — Educational project only.
        </div>
      </footer>

      {/* ── MODAL ── */}
      {modal && (
        <Modal
          movie={modal}
          isFav={favorites.includes(modal.id)}
          onFavToggle={toggleFav}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

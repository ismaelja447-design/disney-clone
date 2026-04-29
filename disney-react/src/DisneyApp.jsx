
import { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";

const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const MOVIES = [
  { id: 1, type: "cartoon", title: "Princess and the Frog", img: "/images/princess-frog.jpg", year: 2009, rating: 7.1, desc: "A young girl dreams of opening her own restaurant while magically transformed into a frog." },
  { id: 2, type: "cartoon", title: "Onward", img: "/images/Onward.jpg", year: 2020, rating: 7.4, desc: "Two elf brothers embark on a quest to bring their father back for one day." },
  { id: 3, type: "cartoon", title: "Incredibles 2", img: "/images/Incredibles2.jpg", year: 2018, rating: 7.6, desc: "Elastigirl springs into action to save the day." },
  { id: 4, type: "cartoon", title: "Toy Story", img: "/images/toy-story.jpg", year: 1995, rating: 8.3, desc: "A cowboy doll is threatened when a new spaceman toy takes his place." },
  { id: 5, type: "movie", title: "Avengers", img: "/images/Avangers.jpg", year: 2012, rating: 8.0, desc: "Earth's mightiest heroes must come together to stop Loki." },
  { id: 6, type: "movie", title: "Beauty and the Beast", img: "/images/beauty_and_the_beast.jpg", year: 2017, rating: 7.1, desc: "An enchanted prince and a bibliophile discover true beauty." },
  { id: 7, type: "movie", title: "The Wizard of Oz 2", img: "/images/oz.jpg", year: 2023, rating: 6.8, desc: "Dorothy returns to the magical land of Oz." },
  { id: 8, type: "series", title: "Loki", img: "/images/loki.jpg", year: 2021, rating: 8.2, desc: "The mercurial villain Loki resumes his role as the God of Mischief." },
  {
  id: 9,
  type: "movie",
  title: "Aladdin",
  img: "/images/Aladdin.jpg",
  year: 2019,
  rating: 7.0,
  desc: "A street boy finds a magic lamp and meets a genie."
}
];

const NAV_ITEMS = [
  { label: "Home", filter: "all" },
  { label: "Movies", filter: "movie" },
  { label: "Series", filter: "series" },
  { label: "Cartoons", filter: "cartoon" },
];

const SECTION_TITLES = { all: "All Titles", movie: "Popular Movies", series: "Popular Series", cartoon: "Popular Cartoons" };

const css = `
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{--bg-base:#06080f;--bg-surface:#0c1022;--bg-glass:rgba(255,255,255,0.04);--bg-glass-hover:rgba(255,255,255,0.08);--border-glass:rgba(255,255,255,0.08);--border-accent:rgba(255,214,0,0.35);--text-primary:#f0edff;--text-secondary:#8b8fa8;--text-muted:#484c63;--accent:#ffd600;--accent-glow:rgba(255,214,0,0.25);--accent-dim:rgba(255,214,0,0.10);--accent-hover:#ffe033;--shadow-card:0 8px 32px rgba(0,0,0,0.6);--shadow-hover:0 24px 64px rgba(0,0,0,0.7),0 0 0 1px var(--border-accent),0 0 30px var(--accent-glow);--radius-sm:12px;--radius-md:20px;--radius-lg:28px;--trans:0.35s cubic-bezier(0.4,0,0.2,1);--font-d:'Syne',sans-serif;--font-b:'DM Sans',sans-serif}
  .light{--bg-base:#eef2ff;--bg-surface:#e0e8ff;--bg-glass:rgba(255,255,255,0.6);--bg-glass-hover:rgba(255,255,255,0.85);--border-glass:rgba(100,120,255,0.15);--border-accent:rgba(90,60,200,0.35);--text-primary:#0f1133;--text-secondary:#3a3f6e;--text-muted:#9099cc;--accent:#5a3cc8;--accent-glow:rgba(90,60,200,0.2);--accent-dim:rgba(90,60,200,0.08);--accent-hover:#7255e0;--shadow-card:0 8px 32px rgba(60,80,200,0.1);--shadow-hover:0 24px 64px rgba(60,80,200,0.2),0 0 0 1px var(--border-accent)}
  body{font-family:var(--font-b);background:var(--bg-base);color:var(--text-primary);overflow-x:hidden;transition:background var(--trans),color var(--trans);-webkit-font-smoothing:antialiased;min-height:100vh}
  ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:var(--bg-base)}::-webkit-scrollbar-thumb{background:var(--text-muted);border-radius:3px}::-webkit-scrollbar-thumb:hover{background:var(--accent)}
  ::selection{background:var(--accent-dim);color:var(--accent)}

  /* HEADER */
  .header{position:sticky;top:16px;z-index:100;max-width:1380px;margin:20px auto 0;padding:0 24px;animation:slideDown 0.7s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes slideDown{from{transform:translateY(-48px);opacity:0}to{transform:translateY(0);opacity:1}}
  .header-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);backdrop-filter:blur(24px) saturate(180%);box-shadow:var(--shadow-card),inset 0 1px 0 rgba(255,255,255,0.06);padding:10px 28px;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .logo{display:flex;align-items:center;gap:10px;font-family:var(--font-d);font-size:24px;font-weight:800;letter-spacing:2px;color:var(--accent);text-decoration:none;transition:var(--trans);flex-shrink:0;cursor:pointer}
  .logo-plus{color:var(--text-primary);opacity:0.4;font-weight:300}
  .logo-icon{width:40px;height:40px;border-radius:10px;object-fit:cover;filter:drop-shadow(0 0 8px var(--accent-glow));transition:var(--trans)}
  .logo:hover{color:var(--accent-hover)}.logo:hover .logo-icon{transform:rotate(12deg) scale(1.1)}
  .nav{display:flex;align-items:center;gap:4px}
  .nav-btn{font-family:var(--font-b);font-size:13px;font-weight:500;color:var(--text-secondary);background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);padding:7px 15px;cursor:pointer;transition:var(--trans);white-space:nowrap}
  .nav-btn:hover,.nav-btn.active{color:var(--accent);background:var(--accent-dim);border-color:var(--border-accent)}
  .header-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
  .search-wrap{position:relative;display:flex;align-items:center}
  .search-icon{position:absolute;left:12px;font-size:14px;color:var(--text-muted);pointer-events:none;z-index:1}
  .search-input{font-family:var(--font-b);font-size:13px;background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:999px;color:var(--text-primary);padding:8px 16px 8px 36px;width:200px;outline:none;transition:var(--trans)}
  .search-input::placeholder{color:var(--text-muted)}
  .search-input:focus{border-color:var(--border-accent);background:var(--bg-glass-hover);box-shadow:0 0 0 3px var(--accent-dim);width:240px}
  .icon-btn{width:40px;height:40px;border-radius:50%;background:var(--bg-glass);border:1px solid var(--border-glass);color:var(--text-secondary);font-size:17px;cursor:pointer;transition:var(--trans);display:flex;align-items:center;justify-content:center}
  .icon-btn:hover{background:var(--accent-dim);border-color:var(--border-accent);color:var(--accent);transform:scale(1.1)}
  .icon-btn.fav-active{background:var(--accent-dim);border-color:var(--border-accent)}

  /* HERO */
  .hero{max-width:1380px;margin:16px auto 0;padding:0 24px;animation:heroReveal 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s both}
  @keyframes heroReveal{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  .hero-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);backdrop-filter:blur(24px) saturate(180%);box-shadow:var(--shadow-card),inset 0 1px 0 rgba(255,255,255,0.05);padding:60px 64px;display:flex;align-items:center;justify-content:space-between;gap:48px;position:relative;overflow:hidden}
  .hero-inner::before{content:'';position:absolute;top:0;right:0;width:50%;height:100%;background:radial-gradient(ellipse at 80% 40%,rgba(74,144,255,0.07) 0%,transparent 65%);pointer-events:none}
  .hero-inner::after{content:'';position:absolute;bottom:0;left:0;width:40%;height:3px;background:linear-gradient(to right,var(--accent),transparent)}
  .hero-text{max-width:500px;z-index:2}
  .hero-eyebrow{font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:var(--accent);opacity:0.85;margin-bottom:14px}
  .hero-text h2{font-family:var(--font-d);font-size:48px;font-weight:800;line-height:1.15;letter-spacing:-1px;margin-bottom:16px;background:linear-gradient(135deg,var(--text-primary) 40%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .hero-sub{font-size:15px;line-height:1.75;color:var(--text-secondary);font-weight:300;margin-bottom:28px}
  .hero-badges{display:flex;gap:10px;flex-wrap:wrap}
  .badge{padding:7px 16px;border-radius:999px;background:var(--accent-dim);border:1px solid var(--border-accent);color:var(--accent);font-size:12px;font-weight:500;transition:var(--trans);cursor:default}
  .badge:hover{background:var(--accent);color:#000;transform:translateY(-2px)}
  .hero-img-wrap{position:relative;z-index:2;flex-shrink:0}
  .hero-img{width:320px;max-width:100%;filter:drop-shadow(0 20px 48px rgba(0,0,0,0.5));animation:float 4s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}

  /* SECTION */
  .section{max-width:1380px;margin:0 auto;padding:48px 24px 64px}
  .section-header{display:flex;align-items:center;margin-bottom:32px}
  .section-title{font-family:var(--font-d);font-size:26px;font-weight:700;letter-spacing:-0.4px;display:flex;align-items:center;gap:12px}
  .section-title::before{content:'';display:inline-block;width:4px;height:26px;background:var(--accent);border-radius:2px;box-shadow:0 0 12px var(--accent-glow)}
  .count-badge{font-family:var(--font-b);font-size:12px;font-weight:500;color:var(--text-muted);background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:999px;padding:3px 12px;margin-left:8px}
  .empty{text-align:center;padding:80px 0;color:var(--text-muted);font-size:15px}
  .empty-icon{font-size:48px;margin-bottom:12px;opacity:0.4}
  .grid{display:flex;gap:20px;flex-wrap:wrap}

  /* CARD */
  .card{width:185px;height:278px;position:relative;border-radius:var(--radius-md);overflow:hidden;background:var(--bg-surface);cursor:pointer;border:1px solid var(--border-glass);box-shadow:var(--shadow-card);transition:transform var(--trans),box-shadow var(--trans),border-color var(--trans);animation:fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  .card:hover{transform:translateY(-14px) scale(1.02);box-shadow:var(--shadow-hover);border-color:var(--border-accent)}
  .card img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s cubic-bezier(0.4,0,0.2,1);display:block}
  .card:hover img{transform:scale(1.08)}
  .card-label{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;font-size:13px;font-weight:600;color:#fff;background:linear-gradient(to top,rgba(0,0,0,0.9) 0%,transparent 100%);pointer-events:none}
  .card-type{position:absolute;top:10px;left:10px;background:rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(8px);color:rgba(255,255,255,0.7);font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;padding:3px 9px;border-radius:6px;opacity:0;transform:translateY(-4px);transition:opacity 0.3s,transform 0.3s;pointer-events:none}
  .card:hover .card-type{opacity:1;transform:translateY(0)}
  .card-fav{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;font-size:15px;cursor:pointer;opacity:0;transform:scale(0.8);transition:opacity 0.3s,transform 0.3s,background 0.2s;z-index:3}
  .card:hover .card-fav,.card-fav.visible{opacity:1;transform:scale(1)}
  .card-fav:hover{background:rgba(255,214,0,0.25);transform:scale(1.15)}

  /* DETAIL PAGE */
  .detail-page{min-height:100vh;animation:fadeIn 0.4s ease both}
  .detail-backdrop{width:100%;height:480px;position:relative;overflow:hidden}
  .detail-backdrop img{width:100%;height:100%;object-fit:cover;object-position:center top;filter:brightness(0.45)}
  .detail-backdrop-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,var(--bg-base) 100%)}
  .detail-content{max-width:1100px;margin:-160px auto 0;padding:0 40px 80px;position:relative;z-index:2}
  .detail-inner{display:flex;gap:48px;align-items:flex-start}
  .detail-poster{flex-shrink:0;width:260px;border-radius:var(--radius-md);overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,0.7);border:1px solid var(--border-glass)}
  .detail-poster img{width:100%;display:block}
  .detail-info{flex:1;padding-top:100px}
  .detail-type{font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--accent);background:var(--accent-dim);border:1px solid var(--border-accent);padding:4px 12px;border-radius:6px;display:inline-block;margin-bottom:16px}
  .detail-title{font-family:var(--font-d);font-size:52px;font-weight:800;letter-spacing:-2px;line-height:1.1;margin-bottom:16px;background:linear-gradient(135deg,var(--text-primary) 60%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .detail-meta{display:flex;align-items:center;gap:16px;margin-bottom:24px;flex-wrap:wrap}
  .detail-year{font-size:14px;color:var(--text-muted)}
  .detail-rating{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600;color:var(--accent);background:var(--accent-dim);border:1px solid var(--border-accent);padding:4px 12px;border-radius:999px}
  .detail-desc{font-size:16px;line-height:1.8;color:var(--text-secondary);font-weight:300;margin-bottom:36px;max-width:560px}
  .detail-actions{display:flex;gap:12px;flex-wrap:wrap}
  .btn-play{display:flex;align-items:center;gap:8px;background:var(--accent);color:#000;font-family:var(--font-b);font-size:15px;font-weight:700;border:none;border-radius:var(--radius-sm);padding:14px 32px;cursor:pointer;transition:var(--trans)}
  .btn-play:hover{background:var(--accent-hover);transform:scale(1.04)}
  .btn-back{display:flex;align-items:center;gap:8px;background:var(--bg-glass);color:var(--text-secondary);font-family:var(--font-b);font-size:15px;font-weight:500;border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:14px 24px;cursor:pointer;transition:var(--trans)}
  .btn-back:hover{background:var(--accent-dim);color:var(--accent);border-color:var(--border-accent)}
  .btn-fav-detail{display:flex;align-items:center;gap:8px;background:var(--bg-glass);color:var(--text-secondary);font-family:var(--font-b);font-size:15px;font-weight:500;border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:14px 24px;cursor:pointer;transition:var(--trans)}
  .btn-fav-detail:hover,.btn-fav-detail.active{background:var(--accent-dim);color:var(--accent);border-color:var(--border-accent)}

  /* RELATED */
  .related{max-width:1100px;margin:0 auto;padding:0 40px 80px}
  .related-title{font-family:var(--font-d);font-size:22px;font-weight:700;margin-bottom:24px;display:flex;align-items:center;gap:10px}
  .related-title::before{content:'';display:inline-block;width:4px;height:22px;background:var(--accent);border-radius:2px}
  .related-grid{display:flex;gap:16px;flex-wrap:wrap}

  /* FOOTER */
  .footer{max-width:1380px;margin:0 auto 40px;padding:0 24px}
  .footer-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);backdrop-filter:blur(24px);padding:24px 32px;text-align:center;font-size:12px;color:var(--text-muted);letter-spacing:0.3px}

  @keyframes fadeIn{from{opacity:0}to{opacity:1}}

  /* RESPONSIVE */
  @media(max-width:768px){
    .header-inner{padding:10px 16px}
    .search-input{width:140px}.search-input:focus{width:170px}
    .hero-inner{flex-direction:column;text-align:center;padding:44px 28px;gap:32px}
    .hero-text h2{font-size:34px}.hero-badges{justify-content:center}.hero-img{width:240px}
    .grid{justify-content:center}
    .detail-backdrop{height:300px}
    .detail-content{margin-top:-80px;padding:0 20px 60px}
    .detail-inner{flex-direction:column;gap:24px}
    .detail-poster{width:160px}
    .detail-info{padding-top:0}
    .detail-title{font-size:32px}
    .related{padding:0 20px 60px}
  }
  @media(max-width:480px){
    .nav-btn{font-size:11px;padding:6px 10px}
    .card{width:150px;height:225px}
    .card-label{font-size:11px}
    .search-input{width:110px}
  }
`;

const styleEl = document.createElement("style");
styleEl.textContent = css;
document.head.appendChild(styleEl);

// ── SHARED HEADER ─────────────────────────────────────────────
function Header({ theme, setTheme, filter, setFilter, showFavs, setShowFavs, search, setSearch, hideNav }) {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={() => navigate("/")}>
          <img className="logo-icon" src="/images/disney_icon.jpg" alt="Disney" />
          Disney<span className="logo-plus">+</span>
        </div>

        {!hideNav && (
          <nav className="nav">
            {[{ label: "Home", filter: "all" }, { label: "Movies", filter: "movie" }, { label: "Series", filter: "series" }, { label: "Cartoons", filter: "cartoon" }].map(item => (
              <button key={item.filter}
                className={`nav-btn${filter === item.filter && !showFavs ? " active" : ""}`}
                onClick={() => { setFilter(item.filter); setShowFavs(false); navigate("/"); }}>
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="header-actions">
          {!hideNav && (
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input className="search-input" type="text" placeholder="Search..."
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          )}
          {!hideNav && (
            <button className={`icon-btn${showFavs ? " fav-active" : ""}`}
              onClick={() => setShowFavs(v => !v)}>
              {showFavs ? "❤️" : "🤍"}
            </button>
          )}
          <button className="icon-btn" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}

// ── MOVIE CARD ────────────────────────────────────────────────
function MovieCard({ movie, isFav, onFavToggle, delay = 0 }) {
  const navigate = useNavigate();
  const typeLabel = movie.type.charAt(0).toUpperCase() + movie.type.slice(1);
  return (
    <div className="card" style={{ animationDelay: `${delay}s` }} onClick={() => navigate(`/movie/${movie.id}`)}>
      <img src={movie.img} alt={movie.title} loading="lazy" />
      <div className="card-type">{typeLabel}</div>
      <button className={`card-fav${isFav ? " visible" : ""}`}
        onClick={(e) => { e.stopPropagation(); onFavToggle(movie.id); }}
        aria-label={isFav ? "Remove" : "Add to favorites"}>
        {isFav ? "❤️" : "🤍"}
      </button>
      <div className="card-label">{movie.title}</div>
    </div>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────
function HomePage({ theme, setTheme, favorites, toggleFav }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showFavs, setShowFavs] = useState(false);

  const displayed = MOVIES.filter(m => {
    const byFav = showFavs ? favorites.includes(m.id) : true;
    const byFilter = filter === "all" || m.type === filter;
    const bySearch = m.title.toLowerCase().includes(search.toLowerCase().trim());
    return byFav && byFilter && bySearch;
  });

  return (
    <>
      <Header theme={theme} setTheme={setTheme} filter={filter} setFilter={setFilter}
        showFavs={showFavs} setShowFavs={setShowFavs} search={search} setSearch={setSearch} />

      <section className="hero">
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
            <img className="hero-img" src="/images/mikki.png" alt="Mickey Mouse" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h3 className="section-title">
            {showFavs ? "My Favorites" : SECTION_TITLES[filter]}
            <span className="count-badge">{displayed.length}</span>
          </h3>
        </div>
        {displayed.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">{showFavs ? "💔" : "🎬"}</div>
            <p>{showFavs ? "No favorites yet!" : search ? `No results for "${search}"` : "Nothing found."}</p>
          </div>
        ) : (
          <div className="grid">
            {displayed.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie}
                isFav={favorites.includes(movie.id)}
                onFavToggle={toggleFav} delay={i * 0.06} />
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <div className="footer-inner">© 2025 Disney Clone — Educational project only.</div>
      </footer>
    </>
  );
}

// ── DETAIL PAGE ───────────────────────────────────────────────
function DetailPage({ theme, setTheme, favorites, toggleFav }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = MOVIES.find(m => m.id === Number(id));
  const related = MOVIES.filter(m => m.type === movie?.type && m.id !== movie?.id);
  const isFav = favorites.includes(movie?.id);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!movie) return (
    <div style={{ textAlign: "center", padding: "100px 20px", color: "var(--text-muted)" }}>
      <p style={{ fontSize: 48, marginBottom: 16 }}>🎬</p>
      <p>Film topilmadi</p>
      <button className="btn-back" style={{ margin: "24px auto", display: "flex" }} onClick={() => navigate("/")}>← Orqaga</button>
    </div>
  );

  return (
    <div className="detail-page">
      <Header theme={theme} setTheme={setTheme} hideNav filter="all"
        setFilter={() => {}} showFavs={false} setShowFavs={() => {}} search="" setSearch={() => {}} />

      {/* Backdrop */}
      <div className="detail-backdrop">
        <img src={movie.img} alt={movie.title} />
        <div className="detail-backdrop-overlay" />
      </div>

      {/* Content */}
      <div className="detail-content">
        <div className="detail-inner">
          <div className="detail-poster">
            <img src={movie.img} alt={movie.title} />
          </div>
          <div className="detail-info">
            <span className="detail-type">{movie.type}</span>
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta">
              <span className="detail-year">📅 {movie.year}</span>
              <span className="detail-rating">⭐ {movie.rating} / 10</span>
            </div>
            <p className="detail-desc">{movie.desc}</p>
            <div className="detail-actions">
              <button className="btn-play">▶ Play Now</button>
              <button className={`btn-fav-detail${isFav ? " active" : ""}`} onClick={() => toggleFav(movie.id)}>
                {isFav ? "❤️ Saved" : "🤍 Add to Favorites"}
              </button>
              <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="related">
          <h3 className="related-title">Similar {movie.type}s</h3>
          <div className="related-grid">
            {related.map((m, i) => (
              <MovieCard key={m.id} movie={m}
                isFav={favorites.includes(m.id)}
                onFavToggle={toggleFav} delay={i * 0.08} />
            ))}
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-inner">© 2025 Disney Clone — Educational project only.</div>
      </footer>
    </div>
  );
}

// ── ROOT APP ──────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("disney_favs") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("disney_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = useCallback((id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);

  const sharedProps = { theme, setTheme, favorites, toggleFav };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage {...sharedProps} />} />
        <Route path="/movie/:id" element={<DetailPage {...sharedProps} />} />
      </Routes>
    </BrowserRouter>
  );
}

const fs = require('fs');

const fileContent = `import React, { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams, useLocation } from "react-router-dom";

interface Movie { id: number; type: string; title: string; img: string; year: number; rating: number; desc: string; }

const MOVIES: Movie[] = [
  { id: 1, type: "cartoon", title: "Princess and the Frog", img: "/images/princess-frog.jpg", year: 2009, rating: 7.1, desc: "A young girl dreams of opening her own restaurant while magically transformed into a frog." },
  { id: 2, type: "cartoon", title: "Onward", img: "/images/onward.jpg", year: 2020, rating: 7.4, desc: "Two elf brothers embark on a quest to bring their father back for one day." },
  { id: 3, type: "cartoon", title: "Incredibles 2", img: "/images/incredibles2.jpg", year: 2018, rating: 7.6, desc: "Elastigirl springs into action to save the day." },
  { id: 4, type: "cartoon", title: "Toy Story", img: "/images/toy-story.jpg", year: 1995, rating: 8.3, desc: "A cowboy doll is threatened when a new spaceman toy takes his place." },
  { id: 5, type: "movie", title: "Avengers", img: "/images/avengers.jpg", year: 2012, rating: 8.0, desc: "Earth's mightiest heroes must come together to stop Loki." },
  { id: 6, type: "movie", title: "Beauty and the Beast", img: "/images/beauty_and_the_beast.jpg", year: 2017, rating: 7.1, desc: "An enchanted prince and a bibliophile discover true beauty." },
  { id: 7, type: "movie", title: "The Wizard of Oz 2", img: "/images/oz.jpg", year: 2023, rating: 6.8, desc: "Dorothy returns to the magical land of Oz." },
  { id: 8, type: "series", title: "Loki", img: "/images/loki.jpg", year: 2021, rating: 8.2, desc: "The mercurial villain Loki resumes his role as the God of Mischief." },
  { id: 9, type: "movie", title: "Aladdin", img: "/images/aladdin.jpg", year: 2019, rating: 7.0, desc: "A street boy finds a magic lamp and meets a genie." }
];

const BRANDS = [
  { name: "Disney", icon: "🏰" },
  { name: "Pixar", icon: "🚀" },
  { name: "Marvel", icon: "🦸‍♂️" },
  { name: "Star Wars", icon: "⚔️" },
  { name: "Nat Geo", icon: "🌍" }
];

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Movies", path: "/movies" },
  { label: "Series", path: "/series" },
  { label: "Cartoons", path: "/cartoons" },
];

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <h3>Walt Disney Studios</h3>
        <p>Bringing magic, animation, and storytelling to millions worldwide since 1923.</p>
      </div>
      <div className="footer-copy">© 2026 Disney Clone — Educational project. All rights reserved.</div>
    </div>
  </footer>
);

interface HeaderProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  search?: string;
  setSearch?: (s: string) => void;
  hideNav?: boolean;
}

function Header({ theme, setTheme, search, setSearch, hideNav = false }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={() => navigate("/")}>
          <img className="logo-icon" src="/images/disney_icon.jpg" alt="Disney" />
          Disney<span className="logo-plus">+</span>
        </div>

        {!hideNav && (
          <nav className="nav">
            {NAV_ITEMS.map(item => (
              <button
                key={item.path}
                className={"nav-btn" + (location.pathname === item.path ? " active" : "")}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="header-actions">
          {!hideNav && setSearch && (
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          )}

          {!hideNav && (
            <button
              className={"icon-btn" + (location.pathname === "/favorites" ? " fav-active" : "")}
              onClick={() => navigate("/favorites")}
              title="My Favorites"
            >
              {location.pathname === "/favorites" ? "❤️" : "🤍"}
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

interface MovieCardProps { movie: Movie; isFav: boolean; onFavToggle: (id: number) => void; delay?: number; }

function MovieCard({ movie, isFav, onFavToggle, delay = 0 }: MovieCardProps) {
  const navigate = useNavigate();
  return (
    <div className="card" style={{ animationDelay: \`\${delay}s\` }} onClick={() => navigate(\`/movie/\${movie.id}\`)}>
      <img src={movie.img} alt={movie.title} loading="lazy" />
      <div className="card-type">{movie.type}</div>
      <button className={"card-fav" + (isFav ? " visible" : "")} onClick={(e) => { e.stopPropagation(); onFavToggle(movie.id); }}>
        {isFav ? "❤️" : "🤍"}
      </button>
      <div className="card-label">{movie.title}</div>
    </div>
  );
}

interface SharedProps { theme: string; setTheme: React.Dispatch<React.SetStateAction<string>>; favorites: number[]; toggleFav: (id: number) => void; }

function HomePage({ theme, setTheme, favorites, toggleFav }: SharedProps) {
  const navigate = useNavigate();
  const featuredMovies = MOVIES.slice(0, 4);

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-eyebrow">Welcome to Disney Platform</p>
            <h2>The Magic of Storytelling</h2>
            <p className="hero-sub">
              100 yildan ortiq vaqt davomida The Walt Disney Company dunyo bo'ylab millionlab insonlarga quvonch va unutilmas xotiralarni taqdim etib kelmoqda.
            </p>
            <div className="hero-actions-btn">
              <button className="btn-primary" onClick={() => navigate("/movies")}>Filmlarni Ko'rish</button>
              <button className="btn-secondary" onClick={() => navigate("/cartoons")}>Multfilmlar</button>
            </div>
          </div>
          <div className="hero-img-wrap"><img className="hero-img" src="/images/mikki.png" alt="Mickey Mouse" /></div>
        </div>
      </section>

      <section className="section">
        <h3 className="section-title">Studiyalar va Franchayzalar</h3>
        <div className="brand-grid">
          {BRANDS.map(brand => (
            <div key={brand.name} className="brand-card">
              <span className="brand-icon">{brand.icon}</span>
              <span className="brand-name">{brand.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section history-section">
        <div className="history-container">
          <div className="history-text">
            <span className="badge">1923-yildan beri</span>
            <h3>Walt Disney Kompaniyasi Tarixi</h3>
            <p>
              Disney 1923-yil 16-oktabrda aka-uka <strong>Walt Disney</strong> va <strong>Roy O. Disney</strong> tomonidan asos solingan. 
              Gollivudning kichik animatsiya studiyasidan boshlangan kompaniya bugungi kunda dunyodagi eng yirik media-konglomeratlardan biriga aylandi.
            </p>
            <p>
              1928-yilda taqdim etilgan <i>Steamboat Willie</i> va Mikki Maus obrazi kompaniyaga jahon miqyosida shon-shuhrat keltirdi. Bugungi kunda Disney tarkibiga Pixar, Marvel Studios, Lucasfilm va National Geographic kabi afsonaviy studiyalar kiradi.
            </p>
          </div>
          <div className="history-stats">
            <div className="stat-card">
              <h4>100+</h4>
              <p>Yillik Tirik Meros</p>
            </div>
            <div className="stat-card">
              <h4>5+</h4>
              <p>Afsonaviy Studiyalar</p>
            </div>
            <div className="stat-card">
              <h4>135K+</h4>
              <p>Xodimlar va Ijodiy Jamoa</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h3 className="section-title">Tavsiya etilayotgan Trendlar</h3>
          <button className="view-all-btn" onClick={() => navigate("/movies")}>Barchasini ko'rish →</button>
        </div>
        <div className="grid">
          {featuredMovies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} isFav={favorites.includes(movie.id)} onFavToggle={toggleFav} delay={i * 0.05} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

function CatalogPage({ theme, setTheme, favorites, toggleFav, type, title }: SharedProps & { type?: string; title: string }) {
  const [search, setSearch] = useState("");

  const filteredMovies = MOVIES.filter(m => {
    const byType = type === "fav" ? favorites.includes(m.id) : (type ? m.type === type : true);
    const bySearch = m.title.toLowerCase().includes(search.toLowerCase().trim());
    return byType && bySearch;
  });

  return (
    <>
      <Header theme={theme} setTheme={setTheme} search={search} setSearch={setSearch} />
      <section className="section catalog-section">
        <div className="section-header">
          <h3 className="section-title">
            {title}
            <span className="count-badge">{filteredMovies.length}</span>
          </h3>
        </div>
        {filteredMovies.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">{type === "fav" ? "💔" : "🎬"}</div>
            <p>{type === "fav" ? "Sevimli kinolar mavjud emas!" : search ? \`"\${search}" bo'yicha hech narsa topilmadi\` : "Mavjud emas."}</p>
          </div>
        ) : (
          <div className="grid">
            {filteredMovies.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} isFav={favorites.includes(movie.id)} onFavToggle={toggleFav} delay={i * 0.05} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </>
  );
}

function DetailPage({ theme, setTheme, favorites, toggleFav }: SharedProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const movie = MOVIES.find(m => m.id === Number(id));
  const related = MOVIES.filter(m => m.type === movie?.type && m.id !== movie?.id);
  const isFav = movie ? favorites.includes(movie.id) : false;

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!movie) return (
    <div style={{ textAlign: "center", padding: "100px 20px", color: "var(--text-muted)" }}>
      <p style={{ fontSize: 48 }}>🎬</p><p>Film topilmadi</p>
      <button className="btn-back" style={{ margin: "24px auto" }} onClick={() => navigate("/")}>← Orqaga</button>
    </div>
  );

  return (
    <div className="detail-page">
      <Header theme={theme} setTheme={setTheme} hideNav />
      <div className="detail-backdrop"><img src={movie.img} alt={movie.title} /><div className="detail-backdrop-overlay" /></div>
      <div className="detail-content">
        <div className="detail-inner">
          <div className="detail-poster"><img src={movie.img} alt={movie.title} /></div>
          <div className="detail-info">
            <span className="detail-type">{movie.type}</span>
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta"><span>📅 {movie.year}</span><span className="detail-rating">⭐ {movie.rating} / 10</span></div>
            <p className="detail-desc">{movie.desc}</p>
            <div className="detail-actions">
              <button className="btn-play">▶ Tomosha qilish</button>
              <button className={"btn-fav-detail" + (isFav ? " active" : "")} onClick={() => toggleFav(movie.id)}>
                {isFav ? "❤️ Saqlangan" : "🤍 Saqlash"}
              </button>
              <button className="btn-back" onClick={() => navigate(-1)}>← Orqaga</button>
            </div>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="related">
          <h3 className="related-title">O'xshash {movie.type}lar</h3>
          <div className="related-grid">
            {related.map((m, i) => <MovieCard key={m.id} movie={m} isFav={favorites.includes(m.id)} onFavToggle={toggleFav} delay={i * 0.05} />)}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [favorites, setFavorites] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem("disney_favs") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.href = "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap";
    fontLink.rel = "stylesheet";
    document.head.appendChild(fontLink);

    const styleEl = document.createElement("style");
    styleEl.textContent = STYLES_STRING;
    document.head.appendChild(styleEl);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(styleEl);
    };
  }, []);

  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem("disney_favs", JSON.stringify(favorites)); }, [favorites]);

  const toggleFav = useCallback((id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage theme={theme} setTheme={setTheme} favorites={favorites} toggleFav={toggleFav} />} />
        <Route path="/movies" element={<CatalogPage theme={theme} setTheme={setTheme} favorites={favorites} toggleFav={toggleFav} type="movie" title="Barcha Filmlar" />} />
        <Route path="/series" element={<CatalogPage theme={theme} setTheme={setTheme} favorites={favorites} toggleFav={toggleFav} type="series" title="Seriallar" />} />
        <Route path="/cartoons" element={<CatalogPage theme={theme} setTheme={setTheme} favorites={favorites} toggleFav={toggleFav} type="cartoon" title="Multfilmlar" />} />
        <Route path="/favorites" element={<CatalogPage theme={theme} setTheme={setTheme} favorites={favorites} toggleFav={toggleFav} type="fav" title="Sevimli Kolleksiyam" />} />
        <Route path="/movie/:id" element={<DetailPage theme={theme} setTheme={setTheme} favorites={favorites} toggleFav={toggleFav} />} />
      </Routes>
    </BrowserRouter>
  );
}

const STYLES_STRING = \`
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg-base:#030611;
    --bg-surface:#0a0d22;
    --bg-glass:rgba(13, 11, 44, 0.65);
    --bg-glass-hover:rgba(168, 11, 248, 0.05);
    --border-glass:rgba(141, 110, 255, 0.15);
    --border-accent:rgba(157, 0, 255, 0.45);
    --text-primary:#f1f0ff;
    --text-secondary:#a2a5cc;
    --text-muted:#50537a;
    --accent:#af40ff;
    --accent-glow:rgba(157, 0, 255, 0.35);
    --accent-dim:rgba(157, 0, 255, 0.1);
    --accent-hover:#c570ff;
    --shadow-card:0 8px 32px rgba(5, 2, 20, 0.7);
    --shadow-hover:0 20px 48px rgba(157, 0, 255, 0.25), 0 0 0 1px var(--border-accent), 0 0 25px var(--accent-glow);
    --radius-sm:12px;--radius-md:20px;--radius-lg:28px;--trans:0.35s cubic-bezier(0.4,0,0.2,1);--font-d:'Syne',sans-serif;--font-b:'DM Sans',sans-serif
  }
  .light{
    --bg-base:#f4f3ff;
    --bg-surface:#e6e3ff;
    --bg-glass:rgba(255, 255, 255, 0.75);
    --bg-glass-hover:rgba(157, 0, 255, 0.05);
    --border-glass:rgba(110, 0, 255, 0.1);
    --border-accent:rgba(110, 0, 255, 0.4);
    --text-primary:#0d0933;
    --text-secondary:#4c4775;
    --text-muted:#9894bd;
    --accent:#7000e0;
    --accent-glow:rgba(112, 0, 224, 0.2);
    --accent-dim:rgba(112, 0, 224, 0.08);
    --accent-hover:#5500aa;
    --shadow-card:0 8px 32px rgba(110, 0, 255, 0.06);
    --shadow-hover:0 24px 64px rgba(110, 0, 255, 0.18), 0 0 0 1px var(--border-accent)
  }
  body{font-family:var(--font-b);background:var(--bg-base);color:var(--text-primary);overflow-x:hidden;transition:background var(--trans),color var(--trans);min-height:100vh;-webkit-font-smoothing:antialiased}
  ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:var(--text-muted);border-radius:3px}::-webkit-scrollbar-thumb:hover{background:var(--accent)}
  .header{position:sticky;top:16px;z-index:100;max-width:1380px;margin:20px auto 0;padding:0 24px;animation:slideDown 0.7s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes slideDown{from{transform:translateY(-48px);opacity:0}to{transform:translateY(0);opacity:1}}
  .header-inner{background:var(--bg-surface);border:1px solid var(--border-glass);border-radius:var(--radius-lg);box-shadow:var(--shadow-card);padding:10px 28px;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .logo{display:flex;align-items:center;gap:10px;font-family:var(--font-d);font-size:24px;font-weight:800;letter-spacing:2px;color:var(--text-primary);text-decoration:none;cursor:pointer;transition:var(--trans)}
  .logo-plus{color:var(--accent);font-weight:800;text-shadow:0 0 10px var(--accent-glow)}
  .logo-icon{width:40px;height:40px;border-radius:10px;object-fit:cover;transition:var(--trans)}
  .logo:hover{color:var(--accent-hover)}.logo:hover .logo-icon{transform:rotate(12deg) scale(1.1)}
  .nav{display:flex;align-items:center;gap:4px}
  .nav-btn{font-family:var(--font-b);font-size:13px;font-weight:500;color:var(--text-secondary);background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);padding:7px 15px;cursor:pointer;transition:var(--trans)}
  .nav-btn:hover,.nav-btn.active{color:var(--accent);background:var(--accent-dim);border-color:var(--border-accent)}
  .header-actions{display:flex;align-items:center;gap:10px}
  .search-wrap{position:relative;display:flex;align-items:center}
  .search-icon{position:absolute;left:12px;font-size:14px;color:var(--text-muted)}
  .search-input{font-family:var(--font-b);font-size:13px;background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:999px;color:var(--text-primary);padding:8px 16px 8px 36px;width:200px;outline:none;transition:var(--trans)}
  .search-input:focus{border-color:var(--border-accent);background:var(--bg-glass-hover);width:240px;box-shadow:0 0 15px var(--accent-glow)}
  .icon-btn{width:40px;height:40px;border-radius:50%;background:var(--bg-glass);border:1px solid var(--border-glass);color:var(--text-secondary);font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:var(--trans)}
  .icon-btn:hover,.icon-btn.fav-active{background:var(--accent-dim);border-color:var(--border-accent);color:var(--accent);transform:scale(1.1)}
  
  .hero{max-width:1380px;margin:24px auto 0;padding:0 24px;animation:heroReveal 0.9s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes heroReveal{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  .hero-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);backdrop-filter:blur(24px);padding:60px 64px;display:flex;align-items:center;justify-content:space-between;gap:48px;position:relative;overflow:hidden}
  .hero-text{max-width:550px;z-index:2}
  .hero-eyebrow{font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--accent);margin-bottom:14px}
  .hero-text h2{font-family:var(--font-d);font-size:46px;font-weight:800;line-height:1.15;margin-bottom:16px;background:linear-gradient(135deg,var(--text-primary) 30%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .hero-sub{font-size:15px;line-height:1.75;color:var(--text-secondary);margin-bottom:28px;font-weight:300}
  .hero-actions-btn{display:flex;gap:12px}
  .btn-primary{background:linear-gradient(135deg, #9d00ff, #3a00ff);color:#fff;font-weight:700;border:none;border-radius:var(--radius-sm);padding:12px 28px;cursor:pointer;transition:var(--trans);box-shadow:0 4px 20px rgba(157,0,255,0.4)}
  .btn-primary:hover{transform:scale(1.04);box-shadow:0 6px 24px rgba(157,0,255,0.6)}
  .btn-secondary{background:var(--bg-glass);color:var(--text-secondary);border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:12px 24px;cursor:pointer;transition:var(--trans)}
  .btn-secondary:hover{background:var(--accent-dim);color:var(--accent);border-color:var(--border-accent)}
  .hero-img{width:300px;animation:float 4s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}

  .section{max-width:1380px;margin:0 auto;padding:40px 24px}
  .catalog-section{padding-top:40px}
  .section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:28px}
  .section-title{font-family:var(--font-d);font-size:24px;font-weight:700;display:flex;align-items:center;gap:12px}
  .section-title::before{content:'';display:inline-block;width:4px;height:24px;background:linear-gradient(to bottom, var(--text-primary), var(--accent));border-radius:2px}
  .view-all-btn{background:transparent;border:none;color:var(--accent);font-weight:600;font-size:14px;cursor:pointer;transition:var(--trans)}
  .view-all-btn:hover{color:var(--accent-hover);transform:translateX(4px)}

  .brand-grid{display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;margin-top:20px}
  .brand-card{background:var(--bg-surface);border:1px solid var(--border-glass);border-radius:var(--radius-md);padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;cursor:pointer;transition:var(--trans)}
  .brand-card:hover{transform:translateY(-6px);border-color:var(--border-accent);box-shadow:var(--shadow-hover)}
  .brand-icon{font-size:36px}
  .brand-name{font-family:var(--font-d);font-weight:700;font-size:16px;color:var(--text-primary)}

  .history-section{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);margin-top:20px}
  .history-container{display:flex;gap:48px;padding:48px;align-items:center}
  .history-text{flex:1}
  .history-text h3{font-family:var(--font-d);font-size:32px;margin:16px 0;background:linear-gradient(135deg,var(--text-primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .history-text p{font-size:15px;line-height:1.8;color:var(--text-secondary);margin-bottom:16px}
  .history-stats{display:flex;flex-direction:column;gap:16px;min-width:240px}
  .stat-card{background:var(--bg-surface);border:1px solid var(--border-glass);border-radius:var(--radius-md);padding:20px;text-align:center}
  .stat-card h4{font-family:var(--font-d);font-size:32px;color:var(--accent);margin-bottom:4px}
  .stat-card p{font-size:12px;color:var(--text-muted)}

  .count-badge{font-size:12px;color:var(--text-muted);background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:999px;padding:3px 12px;margin-left:8px}
  .empty{text-align:center;padding:80px 0;color:var(--text-muted)}
  .empty-icon{font-size:48px;margin-bottom:12px;opacity:0.4}
  .grid{display:flex;gap:20px;flex-wrap:wrap}
  .card{width:185px;height:278px;position:relative;border-radius:var(--radius-md);overflow:hidden;background:var(--bg-surface);cursor:pointer;border:1px solid var(--border-glass);box-shadow:var(--shadow-card);transition:var(--trans);animation:fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  .card:hover{transform:translateY(-14px);box-shadow:var(--shadow-hover);border-color:var(--border-accent)}
  .card img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s}
  .card:hover img{transform:scale(1.08)}
  .card-label{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;font-size:13px;font-weight:600;color:#fff;background:linear-gradient(to top,rgba(3,6,17,0.95),transparent)}
  .card-type{position:absolute;top:10px;left:10px;background:rgba(10,13,34,0.75);border:1px solid var(--border-glass);color:var(--text-primary);font-size:10px;font-weight:600;text-transform:uppercase;padding:3px 9px;border-radius:6px;opacity:0;transition:var(--trans)}
  .card:hover .card-type{opacity:1}
  .card-fav{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;background:rgba(10,13,34,0.75);border:1px solid var(--border-glass);display:flex;align-items:center;justify-content:center;opacity:0;transition:var(--trans);z-index:3}
  .card:hover .card-fav,.card-fav.visible{opacity:1}
  .card-fav:hover{background:var(--accent-dim);border-color:var(--border-accent);transform:scale(1.15)}

  .detail-backdrop{width:100%;height:480px;position:relative}
  .detail-backdrop img{width:100%;height:100%;object-fit:cover;filter:brightness(0.45)}
  .detail-backdrop-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,var(--bg-base))}
  .detail-content{max-width:1100px;margin:-160px auto 0;padding:0 40px 80px;position:relative;z-index:2}
  .detail-inner{display:flex;gap:48px}
  .detail-poster{width:260px;border-radius:var(--radius-md);overflow:hidden;border:1px solid var(--border-glass)}
  .detail-poster img{width:100%;display:block}
  .detail-info{flex:1;padding-top:100px}
  .detail-type{font-size:11px;font-weight:600;text-transform:uppercase;color:var(--accent);background:var(--accent-dim);border:1px solid var(--border-accent);padding:4px 12px;border-radius:6px;display:inline-block;margin-bottom:16px}
  .detail-title{font-family:var(--font-d);font-size:52px;font-weight:800;line-height:1.1;margin-bottom:16px;background:linear-gradient(135deg,var(--text-primary) 50%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .detail-meta{display:flex;align-items:center;gap:16px;margin-bottom:24px;color:var(--text-muted)}
  .detail-rating{color:var(--accent);background:var(--accent-dim);border:1px solid var(--border-accent);padding:4px 12px;border-radius:999px;font-weight:600;box-shadow:0 0 10px var(--accent-glow)}
  .detail-desc{font-size:16px;line-height:1.8;color:var(--text-secondary);margin-bottom:36px;max-width:560px;font-weight:300}
  .detail-actions{display:flex;gap:12px;flex-wrap:wrap}
  .btn-play{background:linear-gradient(135deg, #9d00ff, #3a00ff);color:#fff;font-weight:700;border:none;border-radius:var(--radius-sm);padding:14px 32px;cursor:pointer;transition:var(--trans);box-shadow:0 4px 20px rgba(157,0,255,0.4)}
  .btn-play:hover{transform:scale(1.04);box-shadow:0 6px 24px rgba(157,0,255,0.6)}
  .btn-back,.btn-fav-detail{background:var(--bg-glass);color:var(--text-secondary);border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:14px 24px;cursor:pointer;transition:var(--trans)}
  .btn-back:hover,.btn-fav-detail:hover,.btn-fav-detail.active{background:var(--accent-dim);color:var(--accent);border-color:var(--border-accent);box-shadow:0 0 15px var(--accent-glow)}
  
  .related{max-width:1100px;margin:0 auto;padding:0 40px 80px}
  .related-title{font-family:var(--font-d);font-size:22px;font-weight:700;margin-bottom:24px}
  .related-grid{display:flex;gap:20px;flex-wrap:wrap}

  .footer{max-width:1380px;margin:40px auto 40px;padding:0 24px}
  .footer-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);padding:32px 40px;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}
  .footer-brand h3{font-family:var(--font-d);font-size:20px;color:var(--text-primary);margin-bottom:8px}
  .footer-brand p{font-size:13px;color:var(--text-secondary);max-width:500px}
  .footer-copy{font-size:12px;color:var(--text-muted);border-top:1px solid var(--border-glass);padding-top:16px;width:100%}

  @media(max-width:900px){
    .history-container{flex-direction:column;gap:32px;padding:32px}
    .history-stats{flex-direction:row;width:100%}
  }
  @media(max-width:768px){
    .header-inner{padding:10px 16px}.search-input{width:140px}.search-input:focus{width:170px}
    .hero-inner{flex-direction:column;text-align:center;padding:44px 28px}
    .hero-text h2{font-size:34px}.hero-actions-btn{justify-content:center}.hero-img{width:220px}.grid{justify-content:center}
    .detail-backdrop{height:300px}.detail-content{margin-top:-80px;padding:0 20px 60px}.detail-inner{flex-direction:column;gap:24px}
    .detail-poster{width:160px}.detail-info{padding-top:0}.detail-title{font-size:32px}.related{padding:0 20px 60px}
    .history-stats{flex-direction:column}
  }
  @media(max-width:480px){.nav-btn{font-size:11px;padding:6px 10px}.card{width:150px;height:225px}.search-input{width:110px}}
\`;

fs.writeFileSync('src/App.tsx', fileContent);
console.log('Success! src/App.tsx muvaffaqiyatli yangilandi.');

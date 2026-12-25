import React, { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Navigate, Routes, Route, useNavigate, useParams } from "react-router-dom";

// Fonts & Styles Injection
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

type DisneyBrand = "Disney" | "Pixar" | "Marvel" | "Lucasfilm";
interface Movie { id: number; type: string; title: string; img: string; year: number; rating: number; desc: string; brand: DisneyBrand; trailer?: string; }
interface User { username: string; email: string; id: number; }

const MOVIES: Movie[] = [
  { id: 1, type: "cartoon", title: "Princess and the Frog", img: "/images/princess-frog.jpg", year: 2009, rating: 7.1, desc: "A young girl dreams of opening her own restaurant while magically transformed into a frog.", brand: "Disney", trailer: "uQBy6jqbmlU" },
  { id: 2, type: "cartoon", title: "Onward", img: "/images/Onward.jpg", year: 2020, rating: 7.4, desc: "Two elf brothers embark on a quest to bring their father back for one day.", brand: "Pixar", trailer: "gn5QmllRCn4" },
  { id: 3, type: "cartoon", title: "Incredibles 2", img: "/images/Incredibles2.jpg", year: 2018, rating: 7.6, desc: "Elastigirl springs into action to save the day.", brand: "Pixar", trailer: "i5qOzqD9Rms" },
  { id: 4, type: "cartoon", title: "Toy Story", img: "/images/toy-story.jpg", year: 1995, rating: 8.3, desc: "A cowboy doll is threatened when a new spaceman toy takes his place.", brand: "Pixar", trailer: "KYz2wyBy3kc" },
  { id: 5, type: "movie", title: "Avengers", img: "/images/Avangers.jpg", year: 2012, rating: 8.0, desc: "Earth's mightiest heroes must come together to stop Loki.", brand: "Marvel", trailer: "eOrNdBpGMv8" },
  { id: 6, type: "movie", title: "Beauty and the Beast", img: "/images/beauty_and_the_beast.jpg", year: 2017, rating: 7.1, desc: "An enchanted prince and a bibliophile discover true beauty.", brand: "Disney", trailer: "e3Nl_TCQXuw" },
  { id: 7, type: "cartoon", title: "Zootopia", img: "/images/zootopia.jpg", year: 2016, rating: 8.0, desc: "A rookie rabbit police officer joins forces with a clever fox to solve a mystery.", brand: "Disney" },
  { id: 8, type: "series", title: "Loki", img: "/images/loki.jpg", year: 2021, rating: 8.2, desc: "The mercurial villain Loki resumes his role as the God of Mischief.", brand: "Marvel", trailer: "nW948Va-l10" },
  { id: 9, type: "movie", title: "Aladdin", img: "/images/Aladdin.jpg", year: 2019, rating: 7.0, desc: "A street boy finds a magic lamp and meets a genie.", brand: "Disney", trailer: "foyufD52aog" },
  { id: 10, type: "cartoon", title: "Cinderella", img: "/images/cinderella.png", year: 1950, rating: 7.3, desc: "With help from her Fairy Godmother, Cinderella finds the courage to attend the royal ball.", brand: "Disney" },
  { id: 11, type: "cartoon", title: "Snow White and the Seven Dwarfs", img: "/images/snow_white.jpg", year: 1937, rating: 7.6, desc: "A kind princess finds refuge with seven dwarfs while an evil queen plots against her.", brand: "Disney" },
  { id: 12, type: "series", title: "Mickey Mouse", img: "/images/mikki.png", year: 2013, rating: 7.9, desc: "Mickey and his friends embark on funny animated adventures around the world.", brand: "Disney" },
  { id: 13, type: "movie", title: "Return to Oz", img: "/images/oz.jpg", year: 1985, rating: 6.7, desc: "Dorothy returns to Oz to save her old friends from a new danger.", brand: "Disney" },
  { id: 14, type: "series", title: "Disney Classics", img: "/images/disney_icon.jpg", year: 2026, rating: 8.0, desc: "A curated collection of timeless Disney animated stories and family favorites.", brand: "Disney" }
];

const NAV_ITEMS = [
  { label: "Home", filter: "all" },
  { label: "Movies", filter: "movie" },
  { label: "Series", filter: "series" },
  { label: "Cartoons", filter: "cartoon" },
];

const SECTION_TITLES: Record<string, string> = { all: "All Titles", movie: "Popular Movies", series: "Popular Series", cartoon: "Popular Cartoons" };
const FALLBACK_POSTER = "/images/disney_icon.jpg";

function usePosterFallback(event: React.SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  if (image.src !== new URL(FALLBACK_POSTER, window.location.origin).href) {
    image.src = FALLBACK_POSTER;
  }
}

// ── COMPONENTS ────────────────────────────────────────────────
const Footer = () => <footer className="footer"><div className="footer-inner">© 2025 Disney Clone — Educational project only.</div></footer>;

interface HeaderProps {
  theme: string; setTheme: React.Dispatch<React.SetStateAction<string>>;
  filter?: string; setFilter?: (f: string) => void;
  showFavs?: boolean; setShowFavs?: React.Dispatch<React.SetStateAction<boolean>>;
  search?: string; setSearch?: (s: string) => void;
  hideNav?: boolean;
  user?: User; onLogout?: () => void; onRegisterAnother?: () => void;
}

function Header({ theme, setTheme, filter, setFilter, showFavs, setShowFavs, search, setSearch, hideNav = false, user, onLogout, onRegisterAnother }: HeaderProps) {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={() => navigate("/")}>
          <img className="logo-icon" src="/images/disney_icon.jpg" alt="Disney" onError={usePosterFallback} />
          Disney<span className="logo-plus">+</span>
        </div>

        {!hideNav && setFilter && setShowFavs && (
          <nav className="nav">
            {NAV_ITEMS.map(item => (
              <button key={item.filter} className={`nav-btn${filter === item.filter && !showFavs ? " active" : ""}`}
                onClick={() => { setFilter(item.filter); setShowFavs(false); navigate("/"); }}>
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="header-actions">
          {!hideNav && setSearch && setShowFavs && (
            <>
              <div className="search-wrap">
                <span className="search-icon">🔍</span>
                <input className="search-input" type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <button className={`icon-btn${showFavs ? " fav-active" : ""}`} onClick={() => setShowFavs(v => !v)}>
                {showFavs ? "❤️" : "🤍"}
              </button>
            </>
          )}
          <button className="icon-btn" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          {user && <details className="account-menu">
            <summary title="Akkaunt menyusi">{user.username.slice(0, 1).toUpperCase()}</summary>
            <div className="account-popup">
              <strong>{user.username}</strong><span>{user.email}</span>
              <button onClick={onRegisterAnother}>+ Yangi akkaunt</button>
              <button onClick={onLogout}>Chiqish</button>
            </div>
          </details>}
        </div>
      </div>
    </header>
  );
}

interface MovieCardProps { movie: Movie; isFav: boolean; onFavToggle: (id: number) => void; delay?: number; }

function MovieCard({ movie, isFav, onFavToggle, delay = 0 }: MovieCardProps) {
  const navigate = useNavigate();
  return (
    <div className="card" style={{ animationDelay: `${delay}s` }} onClick={() => navigate(`/movie/${movie.id}`)}>
      <img src={movie.img} alt={movie.title} loading="lazy" onError={usePosterFallback} />
      <div className="card-type">{movie.type}</div>
      <button className={`card-fav${isFav ? " visible" : ""}`} onClick={(e) => { e.stopPropagation(); onFavToggle(movie.id); }}>
        {isFav ? "❤️" : "🤍"}
      </button>
      <div className="card-label">{movie.title}</div>
    </div>
  );
}

interface SharedProps { theme: string; setTheme: React.Dispatch<React.SetStateAction<string>>; favorites: number[]; toggleFav: (id: number) => void; movies: Movie[]; recentMovieIds: number[]; markRecent: (id: number) => void; user: User; onLogout: () => void; onRegisterAnother: () => void; }

function HomePage({ theme, setTheme, favorites, toggleFav, movies, recentMovieIds, user, onLogout, onRegisterAnother }: SharedProps) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showFavs, setShowFavs] = useState(false);

  const displayed = movies.filter(m => {
    const byFav = !showFavs || favorites.includes(m.id);
    const byFilter = filter === "all" || m.type === filter;
    const bySearch = m.title.toLowerCase().includes(search.toLowerCase().trim());
    return byFav && byFilter && bySearch;
  });
  const continueWatching = recentMovieIds.map(id => movies.find(movie => movie.id === id)).filter((movie): movie is Movie => Boolean(movie));

  return (
    <>
      <Header theme={theme} setTheme={setTheme} filter={filter} setFilter={setFilter} showFavs={showFavs} setShowFavs={setShowFavs} search={search} setSearch={setSearch} user={user} onLogout={onLogout} onRegisterAnother={onRegisterAnother} />
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-eyebrow">Stream Unlimited</p>
            <h2>Your favorite movies<br />in one place</h2>
            <p className="hero-sub">Marvel, Pixar, Star Wars and more — all in stunning quality.</p>
            <div className="hero-badges">
              {["🎬 Movies", "📺 Series", "✨ Cartoons"].map(b => <span key={b} className="badge">{b}</span>)}
            </div>
          </div>
          <div className="hero-img-wrap"><img className="hero-img" src="/images/mikki.png" alt="Mickey Mouse" onError={usePosterFallback} /></div>
        </div>
      </section>
      {continueWatching.length > 0 && <section className="continue-section">
        <div className="continue-heading"><div><p className="hero-eyebrow">SIZ UCHUN</p><h3>Davom ettirish</h3></div><span>Oxirgi ko‘rilganlar</span></div>
        <div className="continue-grid">{continueWatching.map((movie, index) => <MovieCard key={movie.id} movie={movie} isFav={favorites.includes(movie.id)} onFavToggle={toggleFav} delay={index * 0.05} />)}</div>
      </section>}

      <section className="section">
        <div className="section-header">
          <h3 className="section-title">
            {showFavs ? "My Favorites" : SECTION_TITLES[filter]}
            <span className="count-badge">{displayed.length}</span>
          </h3>
          <button className="add-title-btn" onClick={() => window.dispatchEvent(new Event("open-disney-title-form"))}>+ Disney kontenti</button>
        </div>
        {displayed.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">{showFavs ? "💔" : "🎬"}</div>
            <p>{showFavs ? "No favorites yet!" : search ? `No results for "${search}"` : "Nothing found."}</p>
          </div>
        ) : (
          <div className="grid">
            {displayed.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} isFav={favorites.includes(movie.id)} onFavToggle={toggleFav} delay={i * 0.05} />
            ))}
          </div>
        )}
      </section>
      <section className="disney-world" aria-labelledby="disney-world-title">
        <div className="world-intro">
          <p className="hero-eyebrow">DISNEY OLAMI</p>
          <h3 id="disney-world-title">Har bir hikoya <span>sehr bilan</span> boshlanadi</h3>
          <p>Disney olami klassik animatsiyalar, Pixar sarguzashtlari, Marvel qahramonlari va Lucasfilm galaktikasini bir joyga jamlaydi.</p>
          <div className="world-actions">
            <button className="btn-play" onClick={() => { setFilter("all"); setShowFavs(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Katalogni ko‘rish</button>
            <span>❤️ {favorites.length} ta sevimli film</span>
          </div>
        </div>
        <div className="world-visual"><img src="/images/minni_mouse-transparent.png" alt="Minnie Mouse" onError={usePosterFallback} /></div>
        <div className="world-stats">
          <div><strong>1923</strong><span>Disney hikoyasining boshlanishi</span></div>
          <div><strong>{movies.length}</strong><span>Katalogdagi mahsulotlar</span></div>
          <div><strong>4</strong><span>Disney oilasi brendlari</span></div>
        </div>
      </section>
      <section className="brands-section" aria-label="Disney oilasi brendlari">
        {[['Disney', 'Sehrli klassikalar va oilaviy hikoyalar'], ['Pixar', 'Katta yurakka ega animatsiyalar'], ['Marvel', 'Superqahramonlar sarguzashti'], ['Lucasfilm', 'Uzoq galaktikadagi hikoyalar']].map(([brand, description]) => (
          <article className="brand-card" key={brand}><span>{brand}</span><p>{description}</p></article>
        ))}
      </section>
      <Footer />
    </>
  );
}

function AddDisneyTitle({ onAdd }: { onAdd: (movie: Movie) => void }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", type: "movie", brand: "Disney" as DisneyBrand, year: "", rating: "7", img: "", desc: "" });

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-disney-title-form", show);
    return () => window.removeEventListener("open-disney-title-form", show);
  }, []);

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const year = Number(form.year);
    const rating = Number(form.rating);
    if (form.title.trim().length < 2 || !form.img.trim() || !Number.isInteger(year) || year < 1923 || year > new Date().getFullYear() + 2 || rating < 0 || rating > 10) {
      return setError("Nomi, yagona poster manzili, yil (1923 dan keyin) va 0–10 oralig‘idagi bahoni to‘g‘ri kiriting.");
    }
    onAdd({ id: Date.now(), title: form.title.trim(), type: form.type, brand: form.brand, year, rating, img: form.img.trim(), desc: form.desc.trim() || "Disney katalogiga qo‘shilgan yangi mahsulot." });
    setOpen(false); setError(""); setForm({ title: "", type: "movie", brand: "Disney", year: "", rating: "7", img: "", desc: "" });
  };
  if (!open) return null;
  return <div className="title-modal" role="dialog" aria-modal="true" aria-label="Disney kontentini qo‘shish">
    <form className="title-form" onSubmit={submit}>
      <div className="title-form-heading"><div><p>DISNEY KATALOGI</p><h2>Yangi mahsulot</h2></div><button type="button" onClick={() => setOpen(false)}>×</button></div>
      <p className="title-form-note">Faqat Disney oilasiga mansub mahsulotlarni qo‘shing: Disney, Pixar, Marvel yoki Lucasfilm.</p>
      {error && <p className="form-error">{error}</p>}
      <input required name="title" value={form.title} onChange={update} placeholder="Film yoki multfilm nomi" />
      <div className="title-form-grid"><select name="type" value={form.type} onChange={update}><option value="movie">Film</option><option value="series">Serial</option><option value="cartoon">Multfilm</option></select><select name="brand" value={form.brand} onChange={update}><option>Disney</option><option>Pixar</option><option>Marvel</option><option>Lucasfilm</option></select></div>
      <div className="title-form-grid"><input required name="year" type="number" value={form.year} onChange={update} placeholder="Yil" min="1923" /><input required name="rating" type="number" value={form.rating} onChange={update} placeholder="Baho" min="0" max="10" step="0.1" /></div>
      <input required name="img" value={form.img} onChange={update} placeholder="Yagona poster manzili" />
      <textarea name="desc" value={form.desc} onChange={update} placeholder="Qisqa tavsif (ixtiyoriy)" rows={3} />
      <button className="btn-play" type="submit">Katalogga qo‘shish</button>
    </form>
  </div>;
}

function TrailerModal({ movie, onClose }: { movie: Movie; onClose: () => void }) {
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} official trailer`)}`;
  return <div className="trailer-modal" role="dialog" aria-modal="true" aria-label={`${movie.title} treyleri`} onMouseDown={onClose}>
    <div className="trailer-dialog" onMouseDown={event => event.stopPropagation()}>
      <div className="trailer-heading"><div><p>RASMIY TREYLER</p><h2>{movie.title}</h2></div><button type="button" onClick={onClose} aria-label="Yopish">×</button></div>
      {movie.trailer ? <iframe src={`https://www.youtube-nocookie.com/embed/${movie.trailer}?autoplay=1&rel=0`} title={`${movie.title} trailer`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : <div className="trailer-fallback"><img src={movie.img} alt="" onError={usePosterFallback} /><div><h3>Treyler tez orada qo‘shiladi</h3><p>Hozircha rasmiy treylerni YouTube’da ochishingiz mumkin.</p><a href={searchUrl} target="_blank" rel="noreferrer">YouTube’da qidirish ↗</a></div></div>}
    </div>
  </div>;
}

function DetailPage({ theme, setTheme, favorites, toggleFav, movies, markRecent, user, onLogout, onRegisterAnother }: SharedProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === Number(id));
  const related = movies.filter(m => m.type === movie?.type && m.id !== movie?.id);
  const isFav = movie ? favorites.includes(movie.id) : false;
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (movie) markRecent(movie.id);
  }, [movie?.id, markRecent]);

  if (!movie) return (
    <div style={{ textAlign: "center", padding: "100px 20px", color: "var(--text-muted)" }}>
      <p style={{ fontSize: 48 }}>🎬</p><p>Film topilmadi</p>
      <button className="btn-back" style={{ margin: "24px auto" }} onClick={() => navigate("/")}>← Orqaga</button>
    </div>
  );

  return (
    <div className="detail-page">
      <Header theme={theme} setTheme={setTheme} hideNav user={user} onLogout={onLogout} onRegisterAnother={onRegisterAnother} />
      <div className="detail-backdrop"><img src={movie.img} alt={movie.title} onError={usePosterFallback} /><div className="detail-backdrop-overlay" /></div>
      <div className="detail-content">
        <div className="detail-inner">
          <div className="detail-poster"><img src={movie.img} alt={movie.title} onError={usePosterFallback} /></div>
          <div className="detail-info">
            <span className="detail-type">{movie.type}</span>
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta"><span>📅 {movie.year}</span><span className="detail-rating">⭐ {movie.rating} / 10</span></div>
            <p className="detail-desc">{movie.desc}</p>
            <div className="detail-actions">
              <button className="btn-play" onClick={() => setIsTrailerOpen(true)}>▶ Treylerni ko‘rish</button>
              <button className={`btn-fav-detail${isFav ? " active" : ""}`} onClick={() => toggleFav(movie.id)}>
                {isFav ? "❤️ Saved" : "🤍 Add to Favorites"}
              </button>
              <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
            </div>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="related">
          <h3 className="related-title">Similar {movie.type}s</h3>
          <div className="related-grid">
            {related.map((m, i) => <MovieCard key={m.id} movie={m} isFav={favorites.includes(m.id)} onFavToggle={toggleFav} delay={i * 0.05} />)}
          </div>
        </div>
      )}
      <Footer />
      {isTrailerOpen && <TrailerModal movie={movie} onClose={() => setIsTrailerOpen(false)} />}
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────
interface AppProps { user: User; onLogout: () => void; onRegisterAnother: () => void; }

export default function App({ user, onLogout, onRegisterAnother }: AppProps) {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [favorites, setFavorites] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem("disney_favs") || "[]"); } catch { return []; }
  });
  const [customMovies, setCustomMovies] = useState<Movie[]>(() => {
    try {
      const value = JSON.parse(localStorage.getItem("disney_custom_titles") || "[]");
      return Array.isArray(value) ? value.filter(item => item && ["Disney", "Pixar", "Marvel", "Lucasfilm"].includes(item.brand)) : [];
    } catch { return []; }
  });
  const [recentMovieIds, setRecentMovieIds] = useState<number[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("disney_recent_titles") || "[]");
      return Array.isArray(stored) ? stored.filter(id => Number.isInteger(id)) : [];
    } catch { return []; }
  });
  const movies = [...MOVIES, ...customMovies];

  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem("disney_favs", JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem("disney_custom_titles", JSON.stringify(customMovies)); }, [customMovies]);
  useEffect(() => { localStorage.setItem("disney_recent_titles", JSON.stringify(recentMovieIds)); }, [recentMovieIds]);

  const toggleFav = useCallback((id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);
  const addMovie = useCallback((movie: Movie) => setCustomMovies(previous => [...previous, movie]), []);
  const markRecent = useCallback((id: number) => setRecentMovieIds(previous => [id, ...previous.filter(item => item !== id)].slice(0, 8)), []);
  const shared = { theme, setTheme, favorites, toggleFav, movies, recentMovieIds, markRecent, user, onLogout, onRegisterAnother };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><HomePage {...shared} /><AddDisneyTitle onAdd={addMovie} /></>} />
        <Route path="/movie/:id" element={<DetailPage {...shared} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

// Minimalized Clean CSS
const styleEl = document.createElement("style");
styleEl.textContent = `
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{--bg-base:linear-gradient(135deg,#070b1f 0%,#0a1230 42%,#0b1637 76%,#070b1f 100%);--bg-surface:#101936;--bg-glass:rgba(16,25,54,.76);--bg-glass-hover:rgba(31,128,255,.14);--border-glass:rgba(151,190,255,.12);--border-accent:rgba(0,217,255,.52);--text-primary:#f4f8ff;--text-secondary:#aebbd2;--text-muted:#687795;--accent:#00d9ff;--accent-glow:rgba(0,217,255,.27);--accent-dim:rgba(0,217,255,.11);--accent-hover:#65e9ff;--shadow-card:0 10px 28px rgba(0,4,19,.38);--shadow-hover:0 20px 50px rgba(0,217,255,.18),0 0 0 1px var(--border-accent),0 0 26px var(--accent-glow);--radius-sm:12px;--radius-md:20px;--radius-lg:28px;--trans:.35s cubic-bezier(.4,0,.2,1);--font-d:'Syne',sans-serif;--font-b:'DM Sans',sans-serif;--mx:0px;--my:0px;--parallax-slow:.012;--parallax-fast:.02}
  .light{--bg-base:linear-gradient(135deg,#e9f3ff 0%,#e4efff 54%,#dceaff 100%);--bg-surface:#f4f8ff;--bg-glass:rgba(244,248,255,.86);--bg-glass-hover:rgba(31,128,255,.12);--border-glass:rgba(32,84,160,.14);--border-accent:rgba(0,159,198,.5);--text-primary:#0b1735;--text-secondary:#405476;--text-muted:#7283a1;--accent:#007eaf;--accent-glow:rgba(0,126,175,.2);--accent-dim:rgba(0,126,175,.08);--accent-hover:#006e99;--shadow-card:0 10px 28px rgba(20,59,121,.12);--shadow-hover:0 20px 50px rgba(0,126,175,.16),0 0 0 1px var(--border-accent)}
  body{font-family:var(--font-b);background:var(--bg-base);background-size:400% 400%;color:var(--text-primary);overflow-x:hidden;transition:background var(--trans),color var(--trans);min-height:100vh;-webkit-font-smoothing:antialiased;animation:luxeFlow 22s ease-in-out infinite}
  body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'><defs><filter id='glow'><feGaussianBlur stdDeviation='1' result='coloredBlur'/><feMerge><feMergeNode in='coloredBlur'/><feMergeNode in='SourceGraphic'/></feMerge></filter></defs><g fill='%2300ffff' opacity='0.12' filter='url(%23glow)'><circle cx='40' cy='30' r='1.5'/><circle cx='120' cy='80' r='1'/><circle cx='200' cy='190' r='1.2'/><circle cx='340' cy='120' r='0.8'/><circle cx='520' cy='60' r='1.5'/><circle cx='700' cy='230' r='1'/><circle cx='860' cy='90' r='1.3'/><circle cx='980' cy='160' r='0.9'/><circle cx='1100' cy='40' r='1.1'/></g></svg>");pointer-events:none;z-index:0;mix-blend-mode:screen;transform:translate(calc(var(--mx) * var(--parallax-slow)), calc(var(--my) * var(--parallax-slow)))}
  body::after{content:'';position:fixed;top:-20%;left:50%;transform:translateX(-50%) translate(calc(var(--mx) * var(--parallax-fast)), calc(var(--my) * var(--parallax-fast)));width:1200px;height:800px;background:radial-gradient(ellipse at 15% 20%,rgba(0,217,255,.13) 0%,transparent 30%),radial-gradient(ellipse at 76% 70%,rgba(31,128,255,.11) 0%,transparent 40%),radial-gradient(ellipse at 50% 50%,rgba(99,139,255,.06) 0%,transparent 55%);pointer-events:none;z-index:0}
  @keyframes luxeFlow{0%{background-position:0% 50%}25%{background-position:100% 50%}50%{background-position:100% 0%}75%{background-position:0% 0%}100%{background-position:0% 50%}}
  ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:var(--text-muted);border-radius:3px}::-webkit-scrollbar-thumb:hover{background:var(--accent)}
  .header{position:sticky;top:16px;z-index:100;max-width:1380px;margin:20px auto 0;padding:0 24px;animation:slideDown 0.7s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes slideDown{from{transform:translateY(-48px);opacity:0}to{transform:translateY(0);opacity:1}}
  .header-inner{background:var(--bg-surface);border:1px solid var(--border-glass);border-radius:var(--radius-lg);box-shadow:var(--shadow-card);padding:10px 28px;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .logo{display:flex;align-items:center;gap:10px;font-family:var(--font-d);font-size:24px;font-weight:800;letter-spacing:2px;color:var(--accent);text-decoration:none;cursor:pointer;transition:var(--trans)}
  .logo-plus{color:var(--text-primary);opacity:0.4;font-weight:300}
  .logo-icon{width:40px;height:40px;border-radius:10px;object-fit:cover;transition:var(--trans)}
  .logo:hover{color:var(--accent-hover)}.logo:hover .logo-icon{transform:rotate(12deg) scale(1.1)}
  .nav{display:flex;align-items:center;gap:4px}
  .nav-btn{font-family:var(--font-b);font-size:13px;font-weight:500;color:var(--text-secondary);background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);padding:7px 15px;cursor:pointer;transition:var(--trans)}
  .nav-btn:hover,.nav-btn.active{color:var(--accent);background:var(--accent-dim);border-color:var(--border-accent)}
  .header-actions{display:flex;align-items:center;gap:10px}
  .account-menu{position:relative}.account-menu summary{list-style:none;width:40px;height:40px;border-radius:50%;background:var(--accent);color:#061126;display:flex;align-items:center;justify-content:center;font-weight:800;cursor:pointer}.account-menu summary::-webkit-details-marker{display:none}.account-popup{position:absolute;right:0;top:50px;width:210px;padding:14px;background:var(--bg-surface);border:1px solid var(--border-accent);border-radius:14px;box-shadow:var(--shadow-card);display:flex;flex-direction:column;gap:8px;z-index:10}.account-popup strong{font-size:13px}.account-popup span{font-size:11px;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis}.account-popup button{border:0;background:var(--accent-dim);color:var(--text-primary);padding:9px;border-radius:8px;text-align:left;cursor:pointer}.account-popup button:hover{background:var(--accent);color:#000}
  .search-wrap{position:relative;display:flex;align-items:center}
  .search-icon{position:absolute;left:12px;font-size:14px;color:var(--text-muted)}
  .search-input{font-family:var(--font-b);font-size:13px;background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:999px;color:var(--text-primary);padding:8px 16px 8px 36px;width:200px;outline:none;transition:var(--trans)}
  .search-input:focus{border-color:var(--border-accent);background:var(--bg-glass-hover);width:240px}
  .icon-btn{width:40px;height:40px;border-radius:50%;background:var(--bg-glass);border:1px solid var(--border-glass);color:var(--text-secondary);font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:var(--trans)}
  .icon-btn:hover,.icon-btn.fav-active{background:var(--accent-dim);border-color:var(--border-accent);color:var(--accent);transform:scale(1.1)}
  .hero{max-width:1380px;margin:16px auto 0;padding:0 24px;animation:heroReveal 0.9s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes heroReveal{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  .hero-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);backdrop-filter:blur(24px);padding:60px 64px;display:flex;align-items:center;justify-content:space-between;gap:48px;position:relative;overflow:hidden}
  .hero-text{max-width:500px;z-index:2}
  .hero-eyebrow{font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:var(--accent);margin-bottom:14px}
  .hero-text h2{font-family:var(--font-d);font-size:48px;font-weight:800;line-height:1.15;margin-bottom:16px;background:linear-gradient(135deg,var(--text-primary) 40%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .hero-sub{font-size:15px;line-height:1.75;color:var(--text-secondary);margin-bottom:28px;font-weight:300}
  .hero-badges{display:flex;gap:10px;flex-wrap:wrap}
  .badge{padding:7px 16px;border-radius:999px;background:var(--accent-dim);border:1px solid var(--border-accent);color:var(--accent);font-size:12px;font-weight:500;transition:var(--trans)}
  .badge:hover{background:var(--accent);color:#000;transform:translateY(-2px)}
  .hero-img{width:320px;animation:float 4s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
  .continue-section{max-width:1380px;margin:0 auto;padding:42px 24px 4px}.continue-heading{display:flex;align-items:end;justify-content:space-between;margin-bottom:18px}.continue-heading .hero-eyebrow{margin-bottom:6px}.continue-heading h3{font-family:var(--font-d);font-size:26px}.continue-heading>span{font-size:12px;color:var(--text-muted)}.continue-grid{display:flex;gap:20px;overflow-x:auto;padding:4px 2px 18px}.continue-grid .card{flex:0 0 185px}.continue-grid .card::after{content:'Davom ettirish';position:absolute;top:10px;left:10px;z-index:3;padding:4px 9px;border-radius:6px;background:var(--accent);color:#041019;font-size:10px;font-weight:800}.continue-grid .card-type{top:37px}
  .section{max-width:1380px;margin:0 auto;padding:48px 24px 64px}
  .section-header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:32px}
  .add-title-btn{border:1px solid var(--border-accent);background:var(--accent-dim);color:var(--accent);border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}.add-title-btn:hover{background:var(--accent);color:#000}
  .section-title{font-family:var(--font-d);font-size:26px;font-weight:700;display:flex;align-items:center;gap:12px}
  .section-title::before{content:'';display:inline-block;width:4px;height:26px;background:var(--accent);border-radius:2px}
  .count-badge{font-size:12px;color:var(--text-muted);background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:999px;padding:3px 12px;margin-left:8px}
  .empty{text-align:center;padding:80px 0;color:var(--text-muted)}
  .empty-icon{font-size:48px;margin-bottom:12px;opacity:0.4}
  .grid{display:flex;gap:20px;flex-wrap:wrap}
  .card{width:185px;height:278px;position:relative;border-radius:var(--radius-md);overflow:hidden;background:var(--bg-surface);cursor:pointer;border:1px solid var(--border-glass);box-shadow:var(--shadow-card);transition:var(--trans);animation:fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both}
  @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  .card:hover{transform:translateY(-14px);box-shadow:var(--shadow-hover);border-color:var(--border-accent)}
  .card img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s}
  .card:hover img{transform:scale(1.08)}
  .card-label{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;font-size:13px;font-weight:600;color:#fff;background:linear-gradient(to top,rgba(0,0,0,0.9),transparent)}
  .card-type{position:absolute;top:10px;left:10px;background:rgba(0,0,0,0.55);border:1px solid rgba(255, 255, 255, 0.12);color:rgba(255,255,255,0.7);font-size:10px;font-weight:600;text-transform:uppercase;padding:3px 9px;border-radius:6px;opacity:0;transition:var(--trans)}
  .card:hover .card-type{opacity:1}
  .card-fav{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;opacity:0;transition:var(--trans);z-index:3}
  .card:hover .card-fav,.card-fav.visible{opacity:1}
  .card-fav:hover{background:rgba(0, 238, 255, 0.25);transform:scale(1.15)}
  .detail-backdrop{width:100%;height:480px;position:relative}
  .detail-backdrop img{width:100%;height:100%;object-fit:cover;filter:brightness(0.45)}
  .detail-backdrop-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,var(--bg-base))}
  .detail-content{max-width:1100px;margin:-160px auto 0;padding:0 40px 80px;position:relative;z-index:2}
  .detail-inner{display:flex;gap:48px}
  .detail-poster{width:260px;border-radius:var(--radius-md);overflow:hidden;border:1px solid var(--border-glass)}
  .detail-poster img{width:100%;display:block}
  .detail-info{flex:1;padding-top:100px}
  .detail-type{font-size:11px;font-weight:600;text-transform:uppercase;color:var(--accent);background:var(--accent-dim);border:1px solid var(--border-accent);padding:4px 12px;border-radius:6px;display:inline-block;margin-bottom:16px}
  .detail-title{font-family:var(--font-d);font-size:52px;font-weight:800;line-height:1.1;margin-bottom:16px;background:linear-gradient(135deg,var(--text-primary) 60%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .detail-meta{display:flex;align-items:center;gap:16px;margin-bottom:24px;color:var(--text-muted)}
  .detail-rating{color:var(--accent);background:var(--accent-dim);border:1px solid var(--border-accent);padding:4px 12px;border-radius:999px;font-weight:600}
  .detail-desc{font-size:16px;line-height:1.8;color:var(--text-secondary);margin-bottom:36px;max-width:560px;font-weight:300}
  .detail-actions{display:flex;gap:12px;flex-wrap:wrap}
  .btn-play{background:var(--accent);color:#000;font-weight:700;border:none;border-radius:var(--radius-sm);padding:14px 32px;cursor:pointer;transition:var(--trans)}
  .btn-play:hover{transform:scale(1.04)}
  .btn-back,.btn-fav-detail{background:var(--bg-glass);color:var(--text-secondary);border:1px solid var(--border-glass);border-radius:var(--radius-sm);padding:14px 24px;cursor:pointer;transition:var(--trans)}
  .btn-back:hover,.btn-fav-detail:hover,.btn-fav-detail.active{background:var(--accent-dim);color:var(--accent);border-color:var(--border-accent)}
  .related{max-width:1100px;margin:0 auto;padding:0 40px 80px}
  .related-title{font-family:var(--font-d);font-size:22px;font-weight:700;margin-bottom:24px}
  .footer{max-width:1380px;margin:0 auto 40px;padding:0 24px}
  .footer-inner{background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-lg);padding:24px 32px;text-align:center;font-size:12px;color:var(--text-muted)}
  .disney-world{max-width:1332px;margin:0 auto 32px;padding:46px 54px;min-height:350px;position:relative;overflow:hidden;display:grid;grid-template-columns:1.15fr .75fr;gap:18px;border:1px solid var(--border-glass);border-radius:var(--radius-lg);background:radial-gradient(circle at 78% 20%,rgba(0,217,255,.16),transparent 26%),linear-gradient(120deg,rgba(16,25,54,.96),rgba(8,19,48,.93))}.world-intro{position:relative;z-index:1;max-width:620px}.world-intro h3{font-family:var(--font-d);font-size:37px;line-height:1.15;margin-bottom:16px}.world-intro h3 span{color:var(--accent)}.world-intro>p:not(.hero-eyebrow){color:var(--text-secondary);line-height:1.75;max-width:560px}.world-actions{margin-top:26px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}.world-actions span{font-size:13px;color:var(--text-secondary)}.world-visual{display:flex;align-items:center;justify-content:center;min-height:240px}.world-visual img{max-width:260px;max-height:260px;object-fit:contain;filter:drop-shadow(0 18px 24px rgba(0,0,0,.3));animation:float 4s ease-in-out infinite}.world-stats{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;position:relative;z-index:1}.world-stats div{padding:13px 16px;background:rgba(4,11,31,.35);border:1px solid var(--border-glass);border-radius:12px}.world-stats strong{display:block;color:var(--accent);font-family:var(--font-d);font-size:20px}.world-stats span{font-size:11px;color:var(--text-secondary)}.brands-section{max-width:1332px;margin:0 auto 48px;padding:0 24px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.brand-card{padding:20px;border:1px solid var(--border-glass);border-radius:16px;background:var(--bg-glass);transition:var(--trans)}.brand-card:hover{border-color:var(--border-accent);transform:translateY(-5px)}.brand-card span{font-family:var(--font-d);font-size:17px;color:var(--accent)}.brand-card p{margin-top:8px;color:var(--text-secondary);font-size:12px;line-height:1.5}
  .title-modal{position:fixed;inset:0;background:rgba(2,4,18,.76);display:grid;place-items:center;padding:20px;z-index:500}.title-form{width:min(100%,500px);padding:26px;background:var(--bg-surface);border:1px solid var(--border-accent);border-radius:20px;box-shadow:var(--shadow-hover);display:flex;flex-direction:column;gap:12px}.title-form-heading{display:flex;justify-content:space-between;align-items:start}.title-form-heading p{font-size:10px;letter-spacing:2px;color:var(--accent)}.title-form-heading h2{font-family:var(--font-d);margin-top:4px}.title-form-heading button{border:0;background:none;color:var(--text-primary);font-size:28px;cursor:pointer}.title-form-note{font-size:12px;line-height:1.5;color:var(--text-secondary)}.title-form input,.title-form select,.title-form textarea{width:100%;border:1px solid var(--border-glass);border-radius:10px;background:var(--bg-glass);color:var(--text-primary);padding:11px;font:inherit;outline:none}.title-form input:focus,.title-form select:focus,.title-form textarea:focus{border-color:var(--accent)}.title-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.form-error{font-size:12px;color:#ff9d9d}
  .trailer-modal{position:fixed;inset:0;z-index:700;display:grid;place-items:center;padding:20px;background:rgba(1,3,15,.84);backdrop-filter:blur(8px)}.trailer-dialog{width:min(100%,900px);background:var(--bg-surface);border:1px solid var(--border-accent);border-radius:20px;overflow:hidden;box-shadow:var(--shadow-hover)}.trailer-heading{display:flex;align-items:flex-start;justify-content:space-between;padding:18px 22px}.trailer-heading p{font-size:10px;letter-spacing:2px;color:var(--accent)}.trailer-heading h2{font-family:var(--font-d);font-size:20px;margin-top:4px}.trailer-heading button{border:0;background:transparent;color:var(--text-primary);font-size:28px;line-height:1;cursor:pointer}.trailer-dialog iframe{display:block;width:100%;aspect-ratio:16/9;border:0;background:#000}.trailer-fallback{min-height:340px;display:flex;align-items:center;gap:24px;padding:26px;background:linear-gradient(135deg,rgba(0,255,255,.08),transparent)}.trailer-fallback img{width:140px;max-height:220px;object-fit:cover;border-radius:12px}.trailer-fallback h3{font-family:var(--font-d);font-size:22px}.trailer-fallback p{margin:10px 0 20px;color:var(--text-secondary)}.trailer-fallback a{display:inline-block;padding:11px 14px;border-radius:9px;background:var(--accent);color:#00121b;font-weight:700;text-decoration:none}
  @media(max-width:768px){
    .header-inner{padding:10px 16px}.search-input{width:140px}.search-input:focus{width:170px}
    .hero-inner{flex-direction:column;text-align:center;padding:44px 28px}
    .hero-text h2{font-size:34px}.hero-badges{justify-content:center}.hero-img{width:240px}.grid{justify-content:center}
    .detail-backdrop{height:300px}.detail-content{margin-top:-80px;padding:0 20px 60px}.detail-inner{flex-direction:column;gap:24px}
    .detail-poster{width:160px}.detail-info{padding-top:0}.detail-title{font-size:32px}.related{padding:0 20px 60px}
    .disney-world{margin:0 24px 28px;padding:36px 28px;grid-template-columns:1fr}.world-intro h3{font-size:30px}.world-visual{position:absolute;right:-38px;bottom:56px;opacity:.26}.world-visual img{width:220px}.brands-section{grid-template-columns:repeat(2,1fr)}.trailer-fallback{min-height:260px}
  }
  @media(max-width:480px){.nav-btn{font-size:11px;padding:6px 10px}.card{width:150px;height:225px}.search-input{width:110px}.disney-world{margin:0 16px 24px;padding:30px 22px}.world-stats{grid-template-columns:1fr}.brands-section{padding:0 16px;grid-template-columns:1fr 1fr}.brand-card{padding:15px}.trailer-modal{padding:12px}.trailer-heading{padding:14px 16px}.trailer-fallback{flex-direction:column;text-align:center;padding:20px}.trailer-fallback img{width:110px;max-height:170px}}

  /* Unified layout: each home-page block now shares the same visual edge. */
  .header,.hero,.continue-section,.section,.footer,.brands-section{max-width:1380px;padding-left:24px;padding-right:24px}
  .brands-section{max-width:1380px}
  .grid,.related-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:20px}
  .grid .card,.related-grid .card{width:100%;height:auto;aspect-ratio:2/3}
  .continue-grid{scroll-snap-type:x proximity}
  .continue-grid .card{width:185px;height:278px;aspect-ratio:auto;flex:0 0 185px;scroll-snap-align:start}
  @media(max-width:768px){
    .header{top:10px;margin-top:10px;padding-left:20px;padding-right:20px}.header-inner{flex-wrap:wrap}.header-actions{margin-left:auto}.nav{order:3;width:100%;justify-content:center}
    .hero,.continue-section,.section,.footer,.brands-section{padding-left:20px;padding-right:20px}.disney-world{margin-left:20px;margin-right:20px}
  }
  @media(max-width:480px){
    .header,.hero,.continue-section,.section,.footer,.brands-section{padding-left:16px;padding-right:16px}.nav{justify-content:space-between}.nav-btn{padding:6px 8px}.search-wrap{display:none}
    .grid,.related-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.grid .card,.related-grid .card{width:100%;height:auto;aspect-ratio:2/3}.continue-grid .card{width:150px;height:225px;flex-basis:150px}.continue-heading>span{display:none}.section-header{align-items:flex-start}.add-title-btn{padding:9px 10px;font-size:12px}.disney-world{margin-left:16px;margin-right:16px}
  }
`;
document.head.appendChild(styleEl);

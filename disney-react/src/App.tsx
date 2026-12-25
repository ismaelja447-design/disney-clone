import React, { useState, useEffect, useCallback } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useParams,
  useLocation,
  useSearchParams
} from "react-router-dom";

interface Movie {
  id: number;
  type: "cartoon" | "movie" | "series";
  title: string;
  img: string;
  year: number;
  rating: number;
  desc: string;
}

const MOVIES: Movie[] = [
  { id: 1, type: "cartoon", title: "Princess and the Frog", img: "/images/princess-frog.jpg", year: 2009, rating: 7.1, desc: "Yosh qizSehrli tarzda qurbaqaga aylangach, o'z restoranini ochishni orzu qiladi." },
  { id: 2, type: "cartoon", title: "Onward", img: "/images/onward.jpg", year: 2020, rating: 7.4, desc: "Ikki elf og'a-ini otalarini bir kunga qaytarish uchun sehrli sayohatga otlanishadi." },
  { id: 3, type: "cartoon", title: "Incredibles 2", img: "/images/incredibles2.jpg", year: 2018, rating: 7.6, desc: "Superqahramonlar oilasi dunyoni saqlab qolish uchun yana birlashadilar." },
  { id: 4, type: "cartoon", title: "Toy Story", img: "/images/toy-story.jpg", year: 1995, rating: 8.3, desc: "O'yinchoqlar dunyosi va ularning sarguzashtlari haqida afsonaviy multfilm." },
  { id: 5, type: "movie", title: "Avengers", img: "/images/avengers.jpg", year: 2012, rating: 8.0, desc: "Ermas superqahramonlari Lokini to'xtatish uchun birlashadilar." },
  { id: 6, type: "movie", title: "Beauty and the Beast", img: "/images/beauty_and_the_beast.jpg", year: 2017, rating: 7.1, desc: "Sehrlangan shahzoda va jasur qiz haqidagi go'zal ertak." },
  { id: 7, type: "movie", title: "The Wizard of Oz 2", img: "/images/oz.jpg", year: 2023, rating: 6.8, desc: "Dorotining sehrli Oz mamlakatiga yangi sarguzashtli qaytishi." },
  { id: 8, type: "series", title: "Loki", img: "/images/loki.jpg", year: 2021, rating: 8.2, desc: "Vaqt va makon bo'ylab Loki sarguzashtlari haqida mashhur serial." },
  { id: 9, type: "movie", title: "Aladdin", img: "/images/aladdin.jpg", year: 2019, rating: 7.0, desc: "Sehrli chiroq va Geniy bilan tanishgan oddiy yigitning sarguzashti." }
];

const NAV_ITEMS = [
  { label: "Bosh sahifa", path: "/" },
  { label: "Filmlar", path: "/movies" },
  { label: "Seriallar", path: "/series" },
  { label: "Multfilmlar", path: "/cartoons" }
];

const DEFAULT_IMAGE = "https://via.placeholder.com/300x450?text=Rasm+Topilmadi";

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <h3>Walt Disney Studios</h3>
        <p>1923-yildan beri millionlab insonlarga quvonch va unutilmas sehrni ulashib kelmoqda.</p>
      </div>
      <div className="footer-copy">© 2026 Disney Clone — Ta'lim loyihasi. Barcha huquqlar himoyalangan.</div>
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
        <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <img 
            className="logo-icon" 
            src="/images/disney_icon.jpg" 
            alt="Disney" 
            onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }} 
          />
          Disney<span className="logo-plus">+</span>
        </div>

        {!hideNav && (
          <nav className="nav">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                className={`nav-btn${location.pathname === item.path ? " active" : ""}`}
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
                placeholder="Qidiruv..."
                value={search || ""}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}

          {!hideNav && (
            <button
              className={`icon-btn${location.pathname === "/favorites" ? " fav-active" : ""}`}
              onClick={() => navigate("/favorites")}
              title="Sevimli kinolarim"
            >
              {location.pathname === "/favorites" ? "❤️" : "🤍"}
            </button>
          )}

          <button 
            className="icon-btn" 
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label="Mavzuni o'zgartirish"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}

interface MovieCardProps {
  movie: Movie;
  isFav: boolean;
  onFavToggle: (id: number) => void;
  delay?: number;
}

function MovieCard({ movie, isFav, onFavToggle, delay = 0 }: MovieCardProps) {
  const navigate = useNavigate();
  return (
    <div 
      className="card" 
      style={{ animationDelay: `${delay}s` }} 
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <img 
        src={movie.img} 
        alt={movie.title} 
        loading="lazy" 
        onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }}
      />
      <div className="card-type">{movie.type}</div>
      <button 
        className={`card-fav${isFav ? " visible" : ""}`} 
        onClick={(e) => { e.stopPropagation(); onFavToggle(movie.id); }}
        aria-label="Tanlanganlarga qo'shish"
      >
        {isFav ? "❤️" : "🤍"}
      </button>
      <div className="card-label">{movie.title}</div>
    </div>
  );
}

interface SharedProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  favorites: number[];
  toggleFav: (id: number) => void;
}

function HomePage({ theme, setTheme, favorites, toggleFav }: SharedProps) {
  const navigate = useNavigate();

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-eyebrow">CHЕKSIZ STRIMING</p>
            <h2>Sevimli filmlaringiz bitta joyda</h2>
            <p className="hero-sub">
              Marvel, Pixar, Star Wars va boshqalar — barchasi a'lo darajadagi sifatda.
            </p>
            <div className="hero-actions-btn">
              <button className="btn-primary" onClick={() => navigate("/movies")}>🎬 Filmlar</button>
              <button className="btn-secondary" onClick={() => navigate("/series")}>📺 Seriallar</button>
              <button className="btn-secondary" onClick={() => navigate("/cartoons")}>✨ Multfilmlar</button>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img 
              className="hero-img" 
              src="/images/mikki.png" 
              alt="Mickey Mouse" 
              onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }} 
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h3 className="section-title">
            | Barcha Kartinalar <span className="count-badge">{MOVIES.length}</span>
          </h3>
          <button className="view-all-btn" onClick={() => navigate("/movies")}>+ Disney kontenti</button>
        </div>
        <div className="grid">
          {MOVIES.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} isFav={favorites.includes(movie.id)} onFavToggle={toggleFav} delay={i * 0.05} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

function CatalogPage({ theme, setTheme, favorites, toggleFav, type, title }: SharedProps & { type?: string; title: string }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") || "";

  const setSearch = (query: string) => {
    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  };

  const filteredMovies = MOVIES.filter((m) => {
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
            <p>{type === "fav" ? "Sevimli kinolar mavjud emas!" : search ? `"${search}" bo'yicha hech narsa topilmadi` : "Mavjud emas."}</p>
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
  const movie = MOVIES.find((m) => m.id === Number(id));
  const related = MOVIES.filter((m) => m.type === movie?.type && m.id !== movie?.id);
  const isFav = movie ? favorites.includes(movie.id) : false;

  useEffect(() => { 
    window.scrollTo(0, 0); 
  }, [id]);

  if (!movie) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px", color: "var(--text-muted)" }}>
        <p style={{ fontSize: 48 }}>🎬</p>
        <p>Film topilmadi</p>
        <button className="btn-back" style={{ margin: "24px auto" }} onClick={() => navigate("/")}>← Orqaga</button>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <Header theme={theme} setTheme={setTheme} hideNav />
      <div className="detail-backdrop">
        <img 
          src={movie.img} 
          alt={movie.title} 
          onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }}
        />
        <div className="detail-backdrop-overlay" />
      </div>
      <div className="detail-content">
        <div className="detail-inner">
          <div className="detail-poster">
            <img 
              src={movie.img} 
              alt={movie.title} 
              onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMAGE; }}
            />
          </div>
          <div className="detail-info">
            <span className="detail-type">{movie.type}</span>
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta">
              <span>📅 {movie.year}</span>
              <span className="detail-rating">⭐ {movie.rating} / 10</span>
            </div>
            <p className="detail-desc">{movie.desc}</p>
            <div className="detail-actions">
              <button className="btn-play">▶ Tomosha qilish</button>
              <button className={`btn-fav-detail${isFav ? " active" : ""}`} onClick={() => toggleFav(movie.id)}>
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
            {related.map((m, i) => (
              <MovieCard key={m.id} movie={m} isFav={favorites.includes(m.id)} onFavToggle={toggleFav} delay={i * 0.05} />
            ))}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<string>(() => localStorage.getItem("theme") || "dark");
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("disney_favs") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("disney_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = useCallback((id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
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

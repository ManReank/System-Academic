import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Search, Menu, ArrowRight } from "lucide-react";
import { searchEntries } from "../../data/dataPencarian.js";
import { imageAssets } from "../../data/petaGambar.js";

const links = [
  ["Beranda", "/"],
  ["Profil", "/profil"],
  ["Jurusan", "/jurusan"],
  ["Berita", "/berita"],
  ["Aktivitas", "/aktivitas"],
];

function normalizeText(value) {
  return value
    .toLocaleLowerCase("id-ID")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function PublicHeader({ variant = "default" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = React.useRef(null);
  const [query, setQuery] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const normalizedQuery = normalizeText(query.trim());

  const results = React.useMemo(() => {
    if (!normalizedQuery) return searchEntries.slice(0, 5);
    const terms = normalizedQuery.split(/\s+/);
    return searchEntries
      .map((entry) => {
        const title = normalizeText(entry.title);
        const searchText = normalizeText(
          `${entry.title} ${entry.category} ${entry.description} ${entry.keywords}`,
        );
        if (!terms.every((term) => searchText.includes(term))) return null;
        const rank = title.startsWith(normalizedQuery)
          ? 0
          : title.includes(normalizedQuery)
            ? 1
            : 2;
        return { ...entry, rank };
      })
      .filter(Boolean)
      .sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title, "id"))
      .slice(0, 7);
  }, [normalizedQuery]);

  React.useEffect(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(-1);
  }, [location.pathname]);

  React.useEffect(() => {
    function handleOutsideClick(event) {
      if (!searchRef.current?.contains(event.target)) setIsOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function chooseResult(result) {
    if (!result) return;
    navigate(result.path);
    setIsOpen(false);
    setQuery("");
    setActiveIndex(-1);
  }

  function handleSearchKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) =>
        results.length ? (index + 1) % results.length : -1,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) =>
        results.length ? (index <= 0 ? results.length - 1 : index - 1) : -1,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results.length) chooseResult(results[activeIndex] || results[0]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (results.length) chooseResult(results[activeIndex] || results[0]);
  }

  return (
    <header
      className={`public-header ${variant !== "default" ? `public-header--${variant}` : ""}`}
    >
      <Link className="brand" to="/">
        <img
          className="brand-logo"
          src={imageAssets.schoolLogo}
          alt="SMK Negeri 1 Kemangkon — Taruna Tangguh Pembaharu Nasionalis"
        />
      </Link>
      <nav aria-label="Navigasi utama">
        {links.map(([label, path]) => (
          <NavLink end={path === "/"} key={label} to={path}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="site-search-wrap" ref={searchRef}>
        <form className="site-search" role="search" onSubmit={handleSubmit}>
          <button type="submit" aria-label="Cari">
            <Search size={15} />
          </button>
          <input
            type="search"
            value={query}
            placeholder="Cari Informasi Lainnya..."
            aria-label="Cari informasi di situs sekolah"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls="site-search-results"
            aria-activedescendant={
              activeIndex >= 0 ? `search-result-${activeIndex}` : undefined
            }
            autoComplete="off"
            onFocus={() => setIsOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(-1);
              setIsOpen(true);
            }}
            onKeyDown={handleSearchKeyDown}
          />
        </form>
        {isOpen && (
          <div
            className="search-suggestions"
            id="site-search-results"
            role="listbox"
            aria-label="Saran pencarian"
          >
            {!normalizedQuery && (
              <p className="search-suggestions-heading">Halaman populer</p>
            )}
            {results.length ? (
              results.map((result, index) => (
                <button
                  id={`search-result-${index}`}
                  className={`search-suggestion ${index === activeIndex ? "is-active" : ""}`}
                  type="button"
                  role="option"
                  aria-selected={index === activeIndex}
                  key={`${result.path}-${result.title}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => chooseResult(result)}
                >
                  <span className="search-suggestion-copy">
                    <b>{result.title}</b>
                    <small>{result.description}</small>
                  </span>
                  <span className="search-suggestion-meta">
                    <small>{result.category}</small>
                    <ArrowRight size={15} />
                  </span>
                </button>
              ))
            ) : (
              <p className="search-no-results">
                Tidak ada halaman yang cocok. Coba kata kunci lain.
              </p>
            )}
            <div className="search-suggestions-hint">
              <kbd>↑</kbd>
              <kbd>↓</kbd> pilih <kbd>Enter</kbd> buka
            </div>
          </div>
        )}
      </div>
      <Link className="ppdb-btn" to="/ppdb">
        Daftar PPDB
      </Link>
      <button className="mobile-menu" aria-label="Buka menu">
        <Menu />
      </button>
    </header>
  );
}

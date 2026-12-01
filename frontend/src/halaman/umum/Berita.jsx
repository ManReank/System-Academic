import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PublicHeader } from "../../komponen/umum/HeaderUtama.jsx";
import { news } from "../../data/dataBerita.js";
import {
  articleContent,
  articleMedia,
  relatedArticles,
} from "../../data/isiArtikelBerita.js";

const photos = [
  "gambar-osis.webp",
  "gambar-biora.webp",
  "gambar-literasi.webp",
];

function DaftarArtikel() {
  return (
    <>
      <PublicHeader />
      <main className="public-inner berita-list-page">
        <span className="eyebrow">INFORMASI SEKOLAH</span>
        <h1>Berita & Pengumuman</h1>
        <div className="news-grid all-news">
          {news.map((item, index) => (
            <Link
              className="news-card"
              to={`/berita/${index + 1}`}
              key={item.title}
            >
              <img src={`/gambar/referensi/artikel/${photos[index]}`} alt="" />
              <small>
                <CalendarDays size={14} />
                {item.date} · {item.category}
              </small>
              <b>{item.title}</b>
              <p>{item.excerpt}</p>
              <span className="text-link">
                Baca selengkapnya <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

function ArtikelDetail({ id }) {
  const item = news[id - 1] || news[0];
  const paragraphs = articleContent[id] || articleContent[1];
  const media = articleMedia[id] || articleMedia[1];

  return (
    <>
      <PublicHeader variant="berita" />
      <main className={`berita-detail-page berita-detail--${id}`}>
        <article className="berita-detail-panel">
          <div className="berita-detail-left">
            <h1>{item.title}</h1>
            <div
              className={`berita-image-layout ${id === 2 ? "biora-image-layout" : ""}`}
            >
              <img
                className="berita-main-image"
                src={`/gambar/referensi/artikel/${media.image}`}
                alt={item.title}
              />
              {media.gallery.map((image) => (
                <img
                  className={`berita-gallery-image ${image.includes("siswa") ? "berita-gallery-image--siswa" : "berita-gallery-image--siswi"}`}
                  key={image}
                  src={`/gambar/referensi/artikel/${image}`}
                  alt="Kegiatan siswa SMK Negeri 1 Kemangkon"
                />
              ))}
            </div>
          </div>
          <div className="berita-detail-copy">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
        <section className="artikel-lainnya">
          <h2>Artikel Lainnya</h2>
          <div className="artikel-lainnya-grid">
            {relatedArticles.map((article) => (
              <Link
                to={`/berita/${article.id}`}
                key={article.title}
                aria-label={article.title}
              >
                <img
                  src={`/gambar/referensi/artikel/${article.image}`}
                  alt={article.title}
                />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default function Berita() {
  const { pathname } = useLocation();
  const id = Number(pathname.split("/").filter(Boolean).at(-1));
  return Number.isInteger(id) && id > 0 ? (
    <ArtikelDetail id={id} />
  ) : (
    <DaftarArtikel />
  );
}

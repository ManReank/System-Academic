import React from "react";
import { BookOpen, School, Leaf, Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";
import { PublicHeader } from "../../komponen/umum/HeaderUtama.jsx";
import { kontenInformasi } from "../../data/kontenInformasi.js";

const ikonAktivitas = [BookOpen, School, Leaf, Dumbbell];

export default function Aktivitas() {
  const data = kontenInformasi["/aktivitas"];

  return (
    <>
      <PublicHeader variant="hero" />
      <main className="halaman-aktivitas">
        <section className="aktivitas-content">
          <h1>
            <span>Aktivitas</span>
            <em>Siswa</em>
          </h1>
          <p className="aktivitas-intro">
            Berbagai kegiatan akademik, lingkungan, sekolah, dan ekstrakurikuler
            yang mendukung pengembangan karakter, kompetensi, dan kreativitas
            siswa SMK Negeri 1 Kemangkon.
          </p>
          <div className="aktivitas-grid">
            {data.cards.map(([title, description], index) => {
              const Ikon = ikonAktivitas[index];
              return (
                <article className="aktivitas-card" key={title}>
                  <span className="aktivitas-card-icon" aria-hidden="true">
                    <Ikon size={21} strokeWidth={2.4} />
                  </span>
                  <h2>{title}</h2>
                  <p>{description}</p>
                </article>
              );
            })}
          </div>
        </section>
        <footer className="aktivitas-footer">
          <div>
            <Link className="aktivitas-footer-brand" to="/">
              SMK N 1 Kemangkon
            </Link>
            <small>SMK Negeri 1 Kemangkon @copyright_2025</small>
          </div>
          <nav>
            <Link to="/kebijakan-privasi">Kebijakan Privasi</Link>
            <Link to="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
            <Link to="/pusat-bantuan">Pusat Bantuan</Link>
          </nav>
        </footer>
      </main>
    </>
  );
}

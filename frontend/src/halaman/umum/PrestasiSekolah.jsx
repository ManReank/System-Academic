import React from "react";
import { Link } from "react-router-dom";

const daftarPrestasi = [
  ["prestasi-piala-osis.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-kosn.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-a.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-b.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-c.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-d.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-e.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-f.webp", "Juara 2 Silat Piala Bupati"],
  ["prestasi-sukses-g.webp", "Prestasi Taruna SMK N 1 Kemangkon"],
  ["prestasi-sukses-h.webp", "Prestasi Taruna SMK N 1 Kemangkon"],
];

export default function PrestasiSekolah() {
  return (
    <main className="halaman-prestasi">
      <section className="prestasi-hero">
        <div className="prestasi-copy">
          <h1>
            Prestasi
            <br />
            <em>Sekolah</em>
          </h1>
          <h2>
            Prestasi SMK N 1<br />
            Kemangkon
          </h2>
          <p>
            Berbagai pencapaian siswa dalam bidang akademik dan non-akademik
            sebagai bukti kualitas dan kompetensi SMK Negeri 1 Kemangkon.
            Beragam prestasi yang diraih menunjukkan komitmen sekolah dalam
            mencetak generasi yang unggul, berkarakter, dan siap menghadapi
            tantangan di masa depan.
          </p>
        </div>
        <img
          className="prestasi-trophy-art"
          src="/gambar/referensi/trofi-prestasi.png"
          alt="Piala prestasi sekolah"
        />
        <img
          className="prestasi-collage-art"
          src="/gambar/referensi/kolase-prestasi.webp"
          alt="Kolase siswa berprestasi SMK Negeri 1 Kemangkon"
        />
      </section>
      <section className="prestasi-list" aria-label="Daftar prestasi sekolah">
        {daftarPrestasi.map(([foto, judul], index) => (
          <article className="prestasi-card" key={foto}>
            <img
              src={`/gambar/referensi/${foto}`}
              alt={`Dokumentasi ${judul}`}
            />
            <div>
              <h3>{judul}</h3>
              <p>
                Selamat semangat
                <br />
                salam sejahtera
              </p>
            </div>
          </article>
        ))}
      </section>
      <nav
        className="prestasi-pagination"
        aria-label="Navigasi halaman prestasi"
      >
        <button type="button" disabled>
          « Previous
        </button>
        {[1, 2, 3, 4, 5].map((halaman) => (
          <button
            type="button"
            className={halaman === 1 ? "aktif" : ""}
            key={halaman}
          >
            {halaman}
          </button>
        ))}
        <button type="button">Next »</button>
      </nav>
      <footer className="prestasi-footer">
        <div>
          <Link className="prestasi-footer-brand" to="/">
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
  );
}

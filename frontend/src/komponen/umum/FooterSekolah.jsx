import React from "react";
import { Link } from "react-router-dom";

export default function FooterSekolah() {
  return (
    <footer className="site-footer site-footer--lime">
      <div className="footer-main">
        <section className="footer-about">
          <h2>SMKN 1 Kemangkon</h2>
          <p>
            Membentuk Taruna Tangguh Pembaharu Nasionalis yang berkarakter,
            kompeten, dan siap menghadapi masa depan.
          </p>
          <div className="footer-socials">
            <a href="#instagram" aria-label="Instagram">
              <span>◎</span>
            </a>
            <a href="#facebook" aria-label="Facebook">
              <span className="social-letter">f</span>
            </a>
            <a href="#youtube" aria-label="YouTube">
              <span className="social-play">▶</span>
            </a>
            <a href="#tiktok" aria-label="TikTok">
              <span>♪</span>
            </a>
          </div>
        </section>
        <section className="footer-links">
          <h3>NAVIGASI CEPAT</h3>
          <Link to="/profil">Profil Sekolah</Link>
          <Link to="/jurusan">Jurusan Unggulan</Link>
          <Link to="/aktivitas">Agenda Kegiatan</Link>
          <Link to="/pusat-bantuan">Pusat Bantuan</Link>
        </section>
        <section className="footer-links">
          <h3>LAYANAN SISWA</h3>
          <Link to="/login">Portal Siswa</Link>
          <Link to="/berita">Berita</Link>
          <Link to="/berita">Pengumuman</Link>
          <Link to="/#alumni">Alumni</Link>
        </section>
        <section className="footer-links footer-contact">
          <h3>KONTAK</h3>
          <p>
            Jl. Raya Kemangkon, Purbalingga,
            <br />
            Jawa Tengah, Indonesia
          </p>
          <a href="tel:02811234567">(0281) 1234567</a>
          <a href="mailto:info@smkn1kemangkon.sch.id">
            info@smkn1kemangkon.sch.id
          </a>
        </section>
      </div>
      <div className="footer-bottom">
        <small>© 2024 SMKN 1 Kemangkon. All Rights Reserved.</small>
        <nav>
          <Link to="/kebijakan-privasi">Kebijakan Privasi</Link>
          <Link to="/syarat-ketentuan">Syarat & Ketentuan</Link>
        </nav>
      </div>
    </footer>
  );
}

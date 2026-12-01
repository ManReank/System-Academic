import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  FolderOpen,
  Megaphone,
  Pin,
} from "lucide-react";
import { Link } from "react-router-dom";

const jadwal = [
  "Pembuatan Akun dan Verifikasi Berkas: 3–12 Juni 2026",
  "Aktivasi Akun: 4–13 Juni 2026",
  "Pemilihan Sekolah: 15–18 Juni 2026",
  "Pengumuman Hasil Seleksi: 21 Juni 2026",
  "Daftar Ulang: 22–25 Juni 2026",
];

const persyaratan = [
  "Kartu Keluarga (KK)",
  "Surat Keterangan Lulus (SKL) atau Ijazah SMP sederajat",
  "Nilai Rapor semester 1–5",
  "NISN yang valid",
  "Pas foto terbaru",
  "Piagam atau sertifikat prestasi (jika diperlukan)",
];

const langkah = [
  "Pengajuan akun melalui portal SPMB Jawa Tengah.",
  "Verifikasi berkas dan dokumen persyaratan.",
  "Aktivasi akun peserta.",
  "Pemilihan sekolah tujuan.",
  "Pengumuman hasil seleksi.",
  "Daftar ulang bagi peserta yang diterima.",
];

const tautanSpmb = "https://spmb.jatengprov.go.id";

const pengantarPendaftaran =
  "Kepada seluruh calon peserta didik dan masyarakat yang berbahagia, kami informasikan bahwa SMK Negeri 1 Kemangkon mengikuti Sistem Penerimaan Murid Baru (SPMB) Provinsi Jawa Tengah Tahun Pelajaran 2026/2027. Seluruh proses pendaftaran dilaksanakan secara daring melalui portal resmi SPMB Provinsi Jawa Tengah sesuai dengan jadwal dan ketentuan yang ditetapkan oleh Dinas Pendidikan dan Kebudayaan Provinsi Jawa Tengah.";

const komitmenSekolah =
  "SMK Negeri 1 Kemangkon berkomitmen membentuk Taruna Tangguh Pembaharu Nasionalis yang unggul dalam karakter, kompetensi, dan teknologi. Sebagai sekolah vokasi, SMK Negeri 1 Kemangkon menyediakan Program Keahlian Teknik Jaringan Komputer dan Telekomunikasi (TJKT) yang berfokus pada penguasaan teknologi jaringan, komputer, dan telekomunikasi modern.";

const bantuanPendaftaran =
  "Apabila calon peserta didik mengalami kendala selama proses pendaftaran, silakan menghubungi panitia SPMB SMK Negeri 1 Kemangkon atau datang langsung ke sekolah pada jam kerja untuk mendapatkan informasi dan bantuan layanan.";

const ajakanPendaftaran =
  "Mari bergabung bersama SMK Negeri 1 Kemangkon dan menjadi bagian dari Taruna Tangguh Pembaharu Nasionalis yang siap menghadapi tantangan masa depan melalui pendidikan vokasi yang unggul dan berkarakter.";

export default function Ppdb() {
  return (
    <main className="ppdb-long-page">
      <div className="ppdb-long-glow ppdb-long-glow--left" aria-hidden="true" />
      <div
        className="ppdb-long-glow ppdb-long-glow--right"
        aria-hidden="true"
      />
      <div className="ppdb-long-container">
        <header className="ppdb-long-topbar">
          <Link
            className="ppdb-long-back"
            to="/"
            aria-label="Kembali ke Beranda"
          >
            <ArrowLeft size={25} />
          </Link>
          <Link className="ppdb-long-portal" to="/login">
            Masuk Portal Siswa <ArrowRight size={16} />
          </Link>
        </header>

        <h1 className="ppdb-long-title">
          SPMB SMK Negeri 1 <em>Kemangkon</em>
          <br />
          Tahun Pelajaran 2026/2027
        </h1>

        <section className="ppdb-long-hero">
          <div className="ppdb-long-left-column">
            <p className="ppdb-long-date">20 Juni, 2026</p>
            <div className="ppdb-long-intro">
              <p>{pengantarPendaftaran}</p>
              <p>{komitmenSekolah}</p>
            </div>
            <article className="ppdb-long-information-card">
              <div className="ppdb-long-info-group">
                <h2>
                  <CalendarDays size={17} /> Jadwal Utama SPMB Jawa Tengah 2026
                </h2>
                <ul>
                  {jadwal.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ppdb-long-info-group">
                <h2>
                  <FolderOpen size={17} /> Persyaratan Umum
                </h2>
                <ul>
                  {persyaratan.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ppdb-long-info-group">
                <h2>
                  <Pin size={17} /> Alur Pendaftaran
                </h2>
                <ol>
                  {langkah.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </article>
          </div>

          <aside
            className="ppdb-long-visual"
            aria-label="Identitas Taruna SMK N 1 Kemangkon"
          >
            <div className="ppdb-long-artwork">
              <div className="ppdb-long-art-glow" />
              <img
                className="ppdb-long-student"
                src="/gambar/referensi/profil/siswi-visi.png"
                alt="Siswi SMK Negeri 1 Kemangkon membawa buku"
              />
              <div className="ppdb-long-megaphone" aria-hidden="true">
                <Megaphone size={55} strokeWidth={1.7} />
              </div>
              <div className="ppdb-long-slogan" aria-label="Taruna It's Me">
                <span>#Taruna</span>
                <strong>IT’S ME</strong>
              </div>
            </div>
            <div className="ppdb-long-spmb-info">
              <p>
                Portal resmi SPMB Jawa Tengah:
                <a href={tautanSpmb} target="_blank" rel="noreferrer">
                  {tautanSpmb}
                </a>
                Panduan dan informasi SPMB:
                <a href={tautanSpmb} target="_blank" rel="noreferrer">
                  {tautanSpmb}
                </a>
              </p>
              <p>{bantuanPendaftaran}</p>
              <p>{ajakanPendaftaran}</p>
            </div>
          </aside>
        </section>

        <footer className="ppdb-long-footer">
          <div className="ppdb-long-socials" aria-label="Media sosial sekolah">
            <a href="#instagram" aria-label="Instagram">
              ◎
            </a>
            <a href="#facebook" aria-label="Facebook">
              f
            </a>
            <a href="#youtube" aria-label="YouTube">
              ▶
            </a>
            <a href="#tiktok" aria-label="TikTok">
              ♪
            </a>
          </div>
          <div className="ppdb-long-footer-bottom">
            <small>© 2024 SMKN 1 Kemangkon. All Rights Reserved.</small>
            <nav aria-label="Informasi situs">
              <Link to="/kebijakan-privasi">Kebijakan Privasi</Link>
              <Link to="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
            </nav>
          </div>
        </footer>
      </div>
    </main>
  );
}

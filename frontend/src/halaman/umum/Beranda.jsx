import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { PublicHeader } from "../../komponen/umum/HeaderUtama.jsx";
import FooterSekolah from "../../komponen/umum/FooterSekolah.jsx";
import { ImageSlot, imageAssets } from "../../komponen/umum/SlotGambar.jsx";
import { news } from "../../data/dataBerita.js";

export default function Beranda() {
  return (
    <>
      <PublicHeader variant="hero" />
      <main className="home home--figma">
        <section className="hero-home hero-home--figma">
          <div className="hero-copy hero-copy--figma">
            <div className="ppdb-announcement">
              <i /> PENDAFTARAN PPDB 2026 DIBUKA
            </div>
            <h1>
              <span>Selamat Datang di</span>
              <em>
                Website SMK N 1<br />
                Kemangkon
              </em>
            </h1>
            <p>
              SMK Negeri 1 Kemangkon berkomitmen mencetak Taruna Tangguh
              Pembaharu Nasionalis yang unggul dalam karakter, kompetensi, dan
              teknologi.
            </p>
            <div className="hero-actions hero-actions--figma">
              <Link className="btn-lime" to="/jurusan">
                Eksplorasi Jurusan <ArrowRight size={16} />
              </Link>
              <Link className="btn-outline" to="/profil">
                Profil Sekolah
              </Link>
            </div>
            <div className="hero-metrics">
              <div>
                <b>12+</b>
                <small>Mitra Industri</small>
              </div>
              <div>
                <b>95%</b>
                <small>Lulusan Bekerja</small>
              </div>
              <div>
                <b>1</b>
                <small>Jurusan Unggulan</small>
              </div>
            </div>
          </div>
          <div className="hero-visual hero-visual--figma" aria-hidden="true">
            <ImageSlot
              src={imageAssets.homepageHero}
              alt="Siswa SMK Negeri 1 Kemangkon mengenakan seragam dan medali"
              fallback=""
              className="hero-students-image"
            />
          </div>
          <div className="partner-bar">
            <div
              className="partner-logos"
              aria-label="Mitra dan identitas sekolah"
            >
              <div className="partner-wordmark partner-wordmark--jateng">
                <span className="jateng-mark">✦</span>
                <b>
                  NGOPENI.
                  <br />
                  NGLAKONI.
                </b>
                <small>Jateng</small>
              </div>
              <div className="partner-wordmark partner-wordmark--smk">
                <b>SMK</b>
                <span>BISA-HEBAT</span>
              </div>
              <div className="partner-wordmark partner-wordmark--taruna">
                <b>#TARUNA</b>
                <span>
                  IT’S <strong>ME</strong>
                </span>
              </div>
            </div>
            <div className="partner-shortcuts">
              <Link className="partner-shortcut" to="/login">
                <span className="shortcut-icon">
                  <GraduationCap size={19} />
                </span>
                <span>
                  <b>Sistem Akademik</b>
                  <small>Klik disini!</small>
                </span>
              </Link>
              <Link className="partner-shortcut" to="/profil">
                <span className="shortcut-icon">
                  <ShieldCheck size={18} />
                </span>
                <span>
                  <b>Akreditasi A</b>
                  <small>Unggul Secara Nasional</small>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="sambutan-section">
          <div className="sambutan-heading">
            <small>Terbit: Kamis, 30 April 2026</small>
            <h2>
              <span>Sambutan</span>
              <em>Kepala Sekolah</em>
            </h2>
          </div>
          <div
            className="sambutan-portrait"
            aria-label="Kepala Sekolah SMK Negeri 1 Kemangkon"
          >
            <div className="portrait-backdrop">
              <img src="/gambar/kepala-sekolah.webp" alt="" />
            </div>
            <div className="portrait-card">
              <img
                src="/gambar/kepala-sekolah.webp"
                alt="Kepala Sekolah SMK Negeri 1 Kemangkon"
              />
              <div className="portrait-caption">
                <small>Eny Mailiana Intartiningsih, S.Si</small>
                <b>Kepala Sekolah</b>
              </div>
            </div>
          </div>
          <div className="sambutan-copy">
            <div className="sambutan-rule" />
            <p>
              Assalamu’alaikum Warahmatullahi Wabarakatuh
              <br />
              Selamat datang di website SMK Negeri 1 Kemangkon
              <br />
              Puji syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa,
              sehingga laman resmi SMK Negeri 1 Kemangkon ini dapat hadir
              sebagai jendela informasi bagi seluruh keluarga besar sekolah,
              mitra industri, dan masyarakat luas.
              <br />
              Di era transformasi digital yang bergerak cepat, sekolah tidak
              lagi sekadar tempat transfer ilmu, melainkan pusat pembentukan
              karakter dan keahlian. Oleh karena itu, kami berkomitmen
              menerapkan pendekatan Pembelajaran Mendalam (Deep Learning)
              melalui metode berbasis proyek yang terintegrasi erat dengan dunia
              industri (DUDIKA). Kami mengajak siswa memahami esensi dari setiap
              keterampilan agar mereka memiliki daya nalar kritis dan kemampuan
              adaptasi yang kuat.
              <br />
              Langkah ini sejalan dengan visi besar kami untuk mencetak lulusan
              yang TARUNA (Teruji, berAkhlak Mulia, Relevan, Unggul, dan
              Nasionalis). Kami memastikan setiap lulusan tidak hanya menguasai
              kompetensi teknis, tetapi juga memiliki integritas sebagai fondasi
              utama dalam berkarya.
              <br />
              Website ini adalah wujud nyata transparansi dan akuntabilitas
              kami. Di sini, Anda dapat mengakses profil sekolah, program
              keahlian, hingga berbagai kegiatan dan capaian prestasi kami
              secara terbuka. Kami berharap platform ini dapat memperkuat
              sinergi dan menjaga kepercayaan seluruh pemangku kepentingan demi
              kemajuan kualitas pendidikan bersama.
              <br />
              Selamat menjelajahi wajah digital SMK Negeri 1 Kemangkon. Mari
              bersama-sama mewujudkan generasi yang kompeten, berkarakter, dan
              siap menyongsong masa depan.
              <br />
              Wassalamu’alaikum Warahmatullahi Wabarakatuh.
            </p>
          </div>
        </section>
        <section className="taruna-showcase">
          <div className="taruna-brandmark">
            #TARUNA
            <br />
            <span>
              IT’S <b>ME</b>
            </span>
          </div>
          <div className="taruna-title">
            <span>Taruna</span>
            <h2>
              Tangguh <em>Pembaharu</em>
              <br />
              Nasionalis
            </h2>
          </div>
          <div className="showcase-content">
            <div className="school-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/DQ7SGoZw4XU?rel=0"
                title="Video Profil SMK N 1 Kemangkon"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <div className="video-caption">
                <span className="video-school-mark">✿</span>
                <b>
                  Video Profil
                  <br />
                  SMK N 1 Kemangkon
                </b>
              </div>
            </div>
            <article className="pinned-news">
              <div className="push-pin" aria-hidden="true">
                <span />
              </div>
              <h3>
                Pengumuman
                <br />
                Terbaru
              </h3>
              <small>Diterbitkan, Selasa, 12 November 2024</small>
              <h3 className="learning-title">Pembelajaran</h3>
              <p>
                Untuk peningkatan pembelajaran di sekolah kita, maka perlu
                adanya kontrol.
              </p>
              <Link to="/berita" className="news-read-more">
                Baca Selengkapnya <ArrowRight size={16} />
              </Link>
            </article>
          </div>
          <div className="showcase-next-band" aria-hidden="true" />
        </section>
        <section className="home-feature-links">
          <div className="feature-locker-texture" aria-hidden="true" />
          <Link className="home-feature-card feature-jurusan" to="/jurusan">
            <div className="feature-card-heading">
              <small className="feature-mark">
                #TARUNA
                <br />
                <span>IT`S ME</span>
              </small>
              <div>
                <span>Jurusan</span>
                <b>Unggulan</b>
              </div>
              <img src="/gambar/referensi/komputer-jurusan.png" alt="" />
            </div>
            <div className="feature-card-panel">
              <h3>
                Program Keahlian
                <br />
                Teknik Jaringan Komputer
                <br />
                dan Telekomunikasi
              </h3>
              <p>
                Teknik Jaringan Komputer dan Telekomunikasi yang berfokus pada
                penguasaan teknologi jaringan, server, dan telekomunikasi
                modern.
              </p>
              <span className="feature-button">
                Baca Selengkapnya <ArrowRight size={16} />
              </span>
            </div>
          </Link>
          <Link className="home-feature-card feature-prestasi" to="/prestasi">
            <div className="feature-card-heading">
              <div>
                <span>Prestasi</span>
                <b>Sekolah</b>
              </div>
              <img src="/gambar/referensi/trofi-prestasi.png" alt="" />
            </div>
            <div className="feature-card-panel">
              <h3>
                Prestasi SMK N 1<br />
                Kemangkon
              </h3>
              <p>
                Berbagai pencapaian siswa dalam bidang akademik dan non-akademik
                sebagai bukti kualitas dan kompetensi SMKN 1 Kemangkon.
              </p>
              <span className="feature-button">
                Lihat Prestasi <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </section>
        <section className="alumni-section" id="alumni">
          <div className="alumni-panel">
            <header className="alumni-heading">
              <small>Alumni SMK N 1 Kemangkon</small>
              <h2>Apa Kata Alumni?</h2>
              <div className="alumni-wordmark">
                #TARUNA
                <br />
                <span>
                  IT’S <b>ME</b>
                </span>
              </div>
            </header>
            <div className="alumni-grid">
              {[
                {
                  image: "alumni-fitri.webp",
                  quote:
                    '"Saya merupakan alumni SMK Negeri 1 Kemangkon yang saat ini berprofesi sebagai UI/UX Designer. Bekal pengetahuan, kedisiplinan, dan pengalaman yang saya peroleh selama bersekolah menjadi fondasi penting dalam mengembangkan karier di bidang teknologi dan desain digital."',
                  name: "FITRI NURJANATI, S.KOM",
                  role: "UI/UX Designer",
                },
                {
                  image: "alumni-nisa.webp",
                  quote:
                    "Saya bangga menjadi alumni SMK N1 Kemangkon. Terima kasih atas ilmu, pengalaman, dan kenangan yang telah diberikan. Semoga SMK semakin maju dan terus melahirkan generasi yang unggul dan berprestasi.",
                  name: "NISA MALIKHATUL AZIZAH, S.S.I",
                  role: "Arsiparis Dunia",
                },
                {
                  image: "alumni-januar.webp",
                  quote:
                    "Jurusan Teknik Komputer dan Jaringan SMK Negeri 1 Kemangkon memberikan pendidikan yang berkualitas dengan keseimbangan antara teori dan praktik. Kurikulum yang relevan dengan perkembangan teknologi serta dukungan tenaga pendidik yang profesional menjadikan siswa lebih siap menghadapi kebutuhan industri digital saat ini.",
                  name: "JANUAR BAETURAHMAN",
                  role: "Ahli IT",
                },
                {
                  image: "alumni-titin.webp",
                  quote:
                    '"SMK Negeri 1 Kemangkon telah menjadi fondasi penting dalam perjalanan saya, membekali saya dengan kompetensi, karakter, dan semangat untuk terus berkembang."',
                  name: "TITIN PRI WAHYUNI",
                  role: "Entrepreneur & Content Creator",
                },
              ].map((alumnus) => (
                <article className="alumni-card" key={alumnus.name}>
                  <img
                    src={`/gambar/referensi/alumni/${alumnus.image}`}
                    alt={alumnus.name}
                  />
                  <p>{alumnus.quote}</p>
                  <footer>
                    <b>{alumnus.name}</b>
                    <span>{alumnus.role}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="berita-terbaru-section">
          <h2>
            Berita <em>Terbaru</em>
          </h2>
          <div className="berita-terbaru-grid">
            {news.map((item, i) => (
              <Link
                className="berita-terbaru-card"
                to={`/berita/${i + 1}`}
                key={item.title}
              >
                <img
                  src={`/gambar/referensi/berita/${["berita-osis.webp", "berita-biora.webp", "berita-literasi.webp"][i]}`}
                  alt=""
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <FooterSekolah />
    </>
  );
}

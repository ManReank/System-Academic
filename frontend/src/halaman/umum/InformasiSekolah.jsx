import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PublicHeader } from "../../komponen/umum/HeaderUtama.jsx";
import FooterSekolah from "../../komponen/umum/FooterSekolah.jsx";
import { kontenInformasi as content } from "../../data/kontenInformasi.js";

const riwayatKepala = [
  ["2008-2009", "Warindi, S.Pd"],
  ["2009-2010", "Dra. Dartini"],
  ["2010 - Maret 2014", "Suparyo, S.Pd"],
  ["April 2014 - Maret 2016", "Drs. Budi Setiawan"],
  ["April 2016 - April 2017", "Ngaidi, S.Pd"],
  ["April 2017 - Des 2017", "F. Budi Santoso, S.Pd, M.Si"],
  ["Januari 2018 - Feb 2020", "Kurniawan Basuki, S.Pd, MT"],
  ["Feb 2020 - Feb 2022", "Warindi, S.Pd"],
  ["Feb 2022 - sekarang", "Dra. Murtiani Waryatningtyas"],
];

function ProfilOverview({ data }) {
  return (
    <main className="profil-overview">
      <img
        className="profil-school-background"
        src="/gambar/referensi/profil/gedung-profil.webp"
        alt=""
      />
      <div className="profil-background-wave" aria-hidden="true" />
      <header className="profil-overview-heading">
        <Link className="profil-sticker sticker-sejarah" to="/sejarah">
          Sejarah
        </Link>
        <Link className="profil-sticker sticker-visi" to="/visi-misi">
          Visi Misi
        </Link>
        <Link className="profil-sticker sticker-struktur" to="/struktur">
          Struktur
        </Link>
        <h1>
          Profil SMK N 1<br />
          Kemangkon
        </h1>
      </header>
      <div className="profil-card-grid">
        {data.cards.map(([title, description, route], index) => (
          <Link to={route} className="profil-card-frame" key={route}>
            <article className="profil-card">
              <span className="profil-card-icon" aria-hidden="true">
                {["↗", "✦", "⊞"][index]}
              </span>
              <h2>
                {title === "Sejarah Sekolah"
                  ? "Sejarah SMK N 1"
                  : title === "Visi & Misi"
                    ? "Visi Misi SMK N 1"
                    : "Struktur"}
                <br />
                {title === "Struktur Organisasi" ? "Organisasi" : "Kemangkon"}
              </h2>
              <p>{description}</p>
            </article>
          </Link>
        ))}
      </div>
    </main>
  );
}

function PanelSejarah({ data }) {
  return (
    <>
      <img
        className="sejarah-pen"
        src="/gambar/referensi/profil/pena-sejarah.webp"
        alt=""
      />
      <div className="info-panel info-panel--sejarah">
        <div className="info-copy">
          <p>{data.intro}</p>
          <p>{data.intro2}</p>
        </div>
        <div className="history-timeline">
          <h2>
            <span>◇</span> Daftar Kepala Sekolah
          </h2>
          <div className="history-table-heading">
            <span>No.</span>
            <span>Periode</span>
            <span>Nama Kepala Sekolah</span>
          </div>
          {riwayatKepala.map(([periode, nama], index) => (
            <div className="history-row" key={periode}>
              <b className={`history-number color-${index % 6}`}>{index + 1}</b>
              <span className="history-period">▦ &nbsp;{periode}</span>
              <span className="history-name">♙ &nbsp;{nama}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function PanelVisiMisi() {
  return (
    <div className="info-panel info-panel--visi">
      <div className="visi-copy">
        <h2>VISI</h2>
        <p>
          Terwujudnya warga sekolah yang Berakhlak Mulia, Inovatif, Futuristik
          dan Berwawasan Lingkungan
        </p>
        <h2>MISI</h2>
        <ol>
          <li>Beribadah sesuai dengan agama dan kepercayaan masing-masing.</li>
          <li>
            Mengamalkan Nilai-nilai Pancasila dalam kehidupan sehari hari.
          </li>
          <li>
            Melaksanakan pembelajaran dan bimbingan secara efektif dan efisien.
          </li>
          <li>Menyediakan sarana dan prasarana sekolah yang memadai.</li>
          <li>
            Melaksanakan kegiatan intrakurikuler dan ekstrakurikuler yang
            kreatif dan inovatif.
          </li>
          <li>
            Mengembangkan kompetensi melalui program kewirausahaan yang relevan
            dengan kebutuhan dunia usaha, industri, dan masyarakat.
          </li>
          <li>
            Menyiapkan Sumber Daya Manusia Profesional yang menguasai IPTEK
            untuk menghadapi persaingan global.
          </li>
          <li>Menumbuhkan pola hidup bersih, sehat, dan peduli lingkungan.</li>
        </ol>
      </div>
      <img
        className="visi-student"
        src="/gambar/referensi/profil/siswi-visi.png"
        alt="Siswi SMK Negeri 1 Kemangkon"
      />
    </div>
  );
}

function PanelStruktur() {
  return (
    <div className="info-panel info-panel--struktur">
      <div className="struktur-heading">Bagan Organisasi Sekolah</div>
      <div className="struktur-tree">
        <div className="struktur-node struktur-kepala">
          <span>KEPALA SEKOLAH</span>
          <b>SMK N 1 Kemangkon</b>
        </div>
        <div className="struktur-connector" />
        <div className="struktur-node struktur-wakil">
          <span>WAKIL KEPALA SEKOLAH</span>
          <b>Koordinasi Bidang Sekolah</b>
        </div>
        <div className="struktur-branches">
          {[
            ["KURIKULUM", "Pembelajaran & Akademik"],
            ["KESISWAAN", "Peserta Didik & Karakter"],
            ["SARANA PRASARANA", "Fasilitas & Lingkungan"],
            ["HUMAS", "Kemitraan & Informasi"],
          ].map(([title, description]) => (
            <div className="struktur-branch" key={title}>
              <i />
              <article>
                <b>{title}</b>
                <span>{description}</span>
              </article>
            </div>
          ))}
        </div>
        <div className="struktur-support">
          <span>Tenaga Pendidik</span>
          <span>Tenaga Kependidikan</span>
          <span>Program Keahlian</span>
        </div>
      </div>
    </div>
  );
}

export default function InformasiSekolah({ path }) {
  const data = content[path] || content["/profil"];
  const isProfil = path === "/profil";
  return (
    <>
      <PublicHeader />
      {isProfil ? (
        <ProfilOverview data={data} />
      ) : (
        <main
          className={`public-inner info-page info-page--${path.slice(1).replace("-", "")}`}
        >
          <div className="info-page-wave" aria-hidden="true" />
          <Link
            className="info-back"
            to="/profil"
            aria-label="Kembali ke profil"
          >
            <ArrowLeft size={25} />
          </Link>
          <h1>
            {path === "/struktur" ? (
              <>
                Struktur Organisasi
                <br />
                SMK N 1 Kemangkon
              </>
            ) : (
              data.title
            )}
          </h1>
          {path === "/sejarah" ? (
            <PanelSejarah data={data} />
          ) : path === "/visi-misi" ? (
            <PanelVisiMisi />
          ) : (
            <PanelStruktur />
          )}
        </main>
      )}
      <FooterSekolah />
    </>
  );
}

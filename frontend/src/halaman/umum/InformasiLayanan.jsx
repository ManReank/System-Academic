import React from "react";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { PublicHeader } from "../../komponen/umum/HeaderUtama.jsx";
import FooterSekolah from "../../komponen/umum/FooterSekolah.jsx";

const halaman = {
  privasi: {
    title: "Kebijakan Privasi",
    intro:
      "Kami menjaga informasi yang Anda berikan saat menggunakan situs SMK Negeri 1 Kemangkon dan menjelaskan cara informasi tersebut digunakan.",
    sections: [
      [
        "Informasi yang Anda berikan",
        "Informasi hanya dikumpulkan saat Anda mengirimkannya melalui formulir atau layanan situs, misalnya saat mencari informasi Penerimaan Peserta Didik Baru (PPDB) atau menghubungi sekolah. Jangan kirimkan informasi pribadi yang tidak diperlukan.",
      ],
      [
        "Penggunaan informasi",
        "Informasi yang Anda kirimkan digunakan untuk menanggapi pertanyaan, memberikan informasi layanan sekolah, dan membantu proses administrasi yang Anda minta. Informasi tidak digunakan untuk tujuan yang tidak berkaitan dengan layanan tersebut.",
      ],
      [
        "Penyimpanan dan keamanan",
        "Kami berupaya menjaga informasi agar hanya dapat diakses oleh pihak yang membutuhkannya untuk melayani permintaan Anda. Hindari mengirimkan kata sandi atau data sensitif melalui kanal publik.",
      ],
      [
        "Tautan dan perubahan kebijakan",
        "Situs dapat memuat tautan menuju layanan lain yang memiliki kebijakan privasi sendiri. Kebijakan ini dapat diperbarui jika layanan situs berubah. Pertanyaan mengenai privasi dapat disampaikan melalui kontak resmi sekolah.",
      ],
    ],
  },
  ketentuan: {
    title: "Syarat & Ketentuan",
    intro:
      "Dengan mengakses situs SMK Negeri 1 Kemangkon, Anda menyetujui ketentuan penggunaan informasi dan layanan yang tersedia di dalamnya.",
    sections: [
      [
        "Penggunaan situs",
        "Situs ini menyediakan informasi mengenai profil, program keahlian, aktivitas, berita, prestasi, dan layanan sekolah. Gunakan situs secara wajar, sesuai hukum, dan tanpa mengganggu ketersediaan layanan bagi pengguna lain.",
      ],
      [
        "Informasi dan pendaftaran",
        "Informasi pada situs disediakan sebagai panduan dan dapat berubah mengikuti pengumuman resmi sekolah. Pastikan data yang Anda kirim melalui formulir PPDB atau layanan lain benar dan lengkap. Ikuti petunjuk dan jadwal resmi yang berlaku.",
      ],
      [
        "Konten dan tautan eksternal",
        "Konten situs merupakan milik atau digunakan untuk kepentingan SMK Negeri 1 Kemangkon. Penggunaan ulang harus mencantumkan sumber dan menghormati hak yang berlaku. Tautan eksternal dikelola oleh pihak masing-masing.",
      ],
      [
        "Pembaruan ketentuan",
        "Sekolah dapat memperbarui konten, fitur, dan ketentuan situs agar tetap sesuai dengan kebutuhan layanan. Jika Anda memiliki pertanyaan tentang ketentuan ini, silakan hubungi sekolah.",
      ],
    ],
  },
};

export default function InformasiLayanan({ jenis = "bantuan" }) {
  const isBantuan = jenis === "bantuan";
  const konten = halaman[jenis];

  return (
    <div className="layanan-site">
      <PublicHeader />
      <main className="layanan-page">
        <div className="layanan-page-inner">
          <Link className="layanan-back" to="/">
            <ArrowLeft size={17} /> Kembali ke Beranda
          </Link>
          <header className="layanan-heading">
            <span>{isBantuan ? "LAYANAN SEKOLAH" : "INFORMASI SITUS"}</span>
            <h1>{isBantuan ? "Pusat Bantuan" : konten.title}</h1>
            <p>
              {isBantuan
                ? "Kami siap membantu Anda mendapatkan informasi dan mengakses layanan SMK Negeri 1 Kemangkon."
                : konten.intro}
            </p>
          </header>

          {isBantuan ? (
            <>
              <section className="bantuan-topics" aria-label="Topik bantuan">
                {[
                  [
                    "Informasi PPDB",
                    "Hubungi sekolah untuk informasi persyaratan, jadwal, dan proses pendaftaran peserta didik baru.",
                  ],
                  [
                    "Portal Siswa",
                    "Untuk bantuan akses nilai, jadwal, presensi, tugas, atau pengumuman, siapkan nama dan kelas saat menghubungi sekolah.",
                  ],
                  [
                    "Informasi Sekolah",
                    "Tanyakan profil, program keahlian, kegiatan, berita, dan layanan sekolah melalui kontak resmi berikut.",
                  ],
                ].map(([title, description]) => (
                  <article className="bantuan-topic" key={title}>
                    <h2>{title}</h2>
                    <p>{description}</p>
                  </article>
                ))}
              </section>
              <section className="bantuan-contact">
                <div>
                  <span className="layanan-eyebrow">HUBUNGI KAMI</span>
                  <h2>SMK Negeri 1 Kemangkon</h2>
                  <p>
                    Silakan pilih cara yang paling mudah untuk menghubungi kami.
                  </p>
                </div>
                <a href="mailto:info@smkn1kemangkon.sch.id">
                  <Mail />{" "}
                  <span>
                    <small>Email</small>info@smkn1kemangkon.sch.id
                  </span>
                </a>
                <a href="tel:02811234567">
                  <Phone />{" "}
                  <span>
                    <small>Telepon</small>(0281) 1234567
                  </span>
                </a>
                <div className="bantuan-address">
                  <MapPin />{" "}
                  <span>
                    <small>Alamat</small>Jl. Raya Kemangkon, Purbalingga,
                    <br />
                    Jawa Tengah, Indonesia
                  </span>
                </div>
              </section>
            </>
          ) : (
            <section className="layanan-sections">
              {konten.sections.map(([title, text], index) => (
                <article className="layanan-section" key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{title}</h2>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
              <p className="layanan-updated">
                SMK Negeri 1 Kemangkon · Informasi layanan situs
              </p>
            </section>
          )}
          <nav className="layanan-related" aria-label="Informasi terkait">
            <Link to="/kebijakan-privasi">Kebijakan Privasi</Link>
            <Link to="/syarat-ketentuan">Syarat &amp; Ketentuan</Link>
            <Link to="/pusat-bantuan">Pusat Bantuan</Link>
          </nav>
        </div>
      </main>
      <FooterSekolah />
    </div>
  );
}

import React from "react";

const fotoJurusan = [
  ["perangkat-motherboard.webp", "Motherboard komputer", "tinggi"],
  ["perangkat-ram.webp", "Memori komputer", "pendek"],
  ["siswa-kelas.webp", "Siswa belajar di kelas", "tinggi"],
  ["perangkat-komputer.webp", "Komputer laboratorium", "pendek"],
  ["siswa-belajar.webp", "Siswa mengikuti pembelajaran", "tinggi"],
  ["perangkat-kartu-grafis.webp", "Kartu grafis komputer", "tinggi"],
  ["laboratorium-komputer.webp", "Laboratorium komputer", "tinggi"],
  ["siswa-praktik.webp", "Siswa praktik di kelas", "pendek"],
  ["perangkat-ram.webp", "Komponen memori komputer", "pendek"],
];

export default function Jurusan() {
  return (
    <main className="halaman-jurusan">
      <section className="jurusan-intro">
        <div className="jurusan-copy">
          <h1>
            Jurusan
            <br />
            <em>Unggulan</em>
          </h1>
          <h2>
            Program Keahlian
            <br />
            Teknik Jaringan Komputer
            <br />
            dan Telekomunikasi
          </h2>
          <p>
            Teknik Jaringan Komputer dan Telekomunikasi (TJKT) merupakan salah
            satu program keahlian di SMK Negeri 1 Kemangkon yang berfokus pada
            penguasaan teknologi jaringan komputer, administrasi server, dan
            telekomunikasi modern. Didukung pembelajaran berbasis praktik serta
            perkembangan teknologi terkini, jurusan ini hadir untuk mencetak
            generasi yang kompeten, inovatif, dan profesional. Melalui penguatan
            keterampilan, karakter, dan kompetensi digital, TJKT mempersiapkan
            peserta didik agar siap menghadapi dunia kerja, industri, maupun
            pendidikan lanjutan di era transformasi digital.
          </p>
          <div className="jurusan-tagline">
            #Taruna
            <br />
            <span>IT`S ME</span>
          </div>
        </div>
        <div className="jurusan-computer-art">
          <img
            src="/gambar/referensi/komputer-jurusan.png"
            alt="Komputer dan perangkat jaringan"
          />
        </div>
        <div
          className="jurusan-gallery"
          aria-label="Galeri kegiatan program TJKT"
        >
          {[0, 1, 2].map((column) => (
            <div className="jurusan-gallery-column" key={column}>
              {fotoJurusan
                .filter((_, index) => index % 3 === column)
                .map(([foto, alt, size], index) => (
                  <div
                    className={`jurusan-gallery-item ${size}`}
                    key={`${foto}-${index}`}
                  >
                    <img src={`/gambar/referensi/${foto}`} alt={alt} />
                  </div>
                ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

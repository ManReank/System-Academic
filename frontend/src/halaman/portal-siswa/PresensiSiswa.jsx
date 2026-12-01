import React from "react";
import {
  Award,
  Check,
  ClipboardCheck,
  Clock3,
  Download,
  FileText,
  Search,
  ShieldCheck,
} from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import {
  PageHeading,
  StatCard,
} from "../../komponen/portal/KepalaHalamanPortal.jsx";
import { attendance } from "../../data/dataPresensi.js";
import { student } from "../../data/dataSiswa.js";

export default function PresensiSiswa() {
  return (
    <PortalLayout>
      <PageHeading
        crumb={[{ label: "Dashboard", to: "/siswa" }, { label: "Presensi" }]}
        title="Presensi Siswa"
        desc="Pantau kehadiran, kepatuhan apel taruna, dan presensi praktikum."
        action={
          <button className="btn-lime">
            <Download size={15} /> Cetak Rekap Presensi
          </button>
        }
      />
      <div className="student-strip">
        <span className="attendance-mark">
          <ClipboardCheck />
        </span>
        <div>
          <b>{student.name}</b>
          <small>
            {student.className} · {student.program}
          </small>
          <span className="grade-pill">● PRESENSI TERVERIFIKASI</span>
        </div>
      </div>
      <div className="stats-grid attendance-stats">
        <StatCard
          label="HADIR"
          value="96 Hari"
          meta="96% kehadiran"
          icon={Check}
        />
        <StatCard
          label="IZIN"
          value="1 Hari"
          meta="Dengan surat keterangan"
          icon={FileText}
          accent="blue"
        />
        <StatCard
          label="SAKIT"
          value="1 Hari"
          meta="Surat dokter terlampir"
          icon={ShieldCheck}
          accent="orange"
        />
        <StatCard
          label="ALPA / TANPA KETERANGAN"
          value="0 Hari"
          meta="Tidak ada pelanggaran"
          icon={Award}
          accent="purple"
        />
      </div>
      <section className="surface attendance-table">
        <div className="surface-heading">
          <div>
            <span className="eyebrow">CATATAN KEHADIRAN</span>
            <h2>Log Riwayat Presensi Terpusat</h2>
          </div>
          <div className="filter-selects">
            <select>
              <option>November 2024</option>
              <option>Oktober 2024</option>
            </select>
            <select>
              <option>Semua Status Kehadiran</option>
              <option>Hadir</option>
              <option>Izin</option>
            </select>
            <label className="search-control">
              <Search size={15} />
              <input placeholder="Cari tanggal / kegiatan" />
            </label>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>NO</th>
                <th>HARI & TANGGAL</th>
                <th>JAM MASUK / PULANG</th>
                <th>METODE PRESENSI</th>
                <th>STATUS KEHADIRAN</th>
                <th>KETERANGAN AKTIVITAS</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>
                    <b>
                      {a.day}, {a.date}
                    </b>
                  </td>
                  <td>{a.time} WIB</td>
                  <td>{a.method}</td>
                  <td>
                    <span
                      className={`status-pill ${a.status === "Hadir" ? "present" : "absent"}`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td>{a.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-foot">
          Menampilkan 12 dari 96 catatan{" "}
          <span>Sebelumnya　1　2　3　Berikutnya</span>
        </div>
      </section>
      <div className="grade-notes">
        <div>
          <Clock3 />
          <span>
            <b>Batas Masuk Apel 06.45 WIB</b>
            <small>
              Presensi pagi mengikuti ketentuan tata tertib sekolah.
            </small>
          </span>
        </div>
        <div>
          <ShieldCheck />
          <span>
            <b>Ambang Surat Ujian & LSP (85%)</b>
            <small>Kehadiran memenuhi syarat asesmen kompetensi.</small>
          </span>
        </div>
        <div>
          <ClipboardCheck />
          <span>
            <b>Otomatisasi Mesin Terpusat</b>
            <small>Seluruh data presensi tersimpan aman.</small>
          </span>
        </div>
      </div>
    </PortalLayout>
  );
}

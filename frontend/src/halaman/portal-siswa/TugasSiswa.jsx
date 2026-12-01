import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  FileText,
  MoreHorizontal,
  Search,
  UserRound,
} from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import {
  PageHeading,
  StatCard,
} from "../../komponen/portal/KepalaHalamanPortal.jsx";
import { assignments } from "../../data/dataTugas.js";
import { student } from "../../data/dataSiswa.js";

export default function TugasSiswa() {
  const [filter, setFilter] = React.useState("Semua"),
    [q, setQ] = React.useState("");
  const filtered = assignments.filter(
    (a) =>
      (filter === "Semua" || a.status === filter) &&
      a.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <PortalLayout>
      <PageHeading
        crumb={[{ label: "Dashboard", to: "/siswa" }, { label: "Tugas" }]}
        title="Tugas Siswa"
        desc="Daftar penugasan teori, lembar kerja praktikum, dan proyek kejuruan aktif kelas X TKJ 2."
        action={
          <Link className="btn-dark" to="/siswa">
            Kembali ke Dashboard
          </Link>
        }
      />
      <section className="schedule-banner task-banner">
        <div>
          <span className="eyebrow">MANAJEMEN TUGAS PEMBELAJARAN</span>
          <h2>Tugas Siswa</h2>
          <p>
            Kelola progres, tenggat waktu, dan hasil tugasmu di satu tempat.
          </p>
        </div>
        <div>
          <small>KELAS</small>
          <b>{student.className}</b>
          <small>PROGRAM KEAHLIAN</small>
          <b>{student.program}</b>
        </div>
      </section>
      <div className="task-stats">
        <StatCard
          label="TOTAL TUGAS"
          value="5"
          meta="Tugas aktif"
          icon={FileText}
        />
        <StatCard
          label="BELUM DIKERJAKAN"
          value="2"
          meta="Perlu tindakan segera"
          icon={Clock3}
          accent="orange"
        />
        <StatCard
          label="SEDANG DIKERJAKAN"
          value="1"
          meta="Dalam progres"
          icon={MoreHorizontal}
          accent="blue"
        />
        <StatCard
          label="SELESAI"
          value="2"
          meta="Dikumpulkan"
          icon={Check}
          accent="purple"
        />
      </div>
      <div className="filter-bar task-filter">
        <div>
          {["Semua", "Belum Dikerjakan", "Sedang Dikerjakan", "Selesai"].map(
            (x) => (
              <button
                className={filter === x ? "active" : ""}
                onClick={() => setFilter(x)}
                key={x}
              >
                {x}
              </button>
            ),
          )}
        </div>
        <label className="search-control">
          <Search size={16} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari tugas"
          />
        </label>
      </div>
      <section className="task-list">
        {filtered.map((a, i) => (
          <article className={`task-item task-${i}`} key={a.title}>
            <div>
              <span className="subject-chip">{a.subject}</span>
              <span
                className={`status-pill ${a.status === "Selesai" ? "present" : a.status === "Belum Dikerjakan" ? "urgent" : "progress"}`}
              >
                {a.status}
              </span>
            </div>
            <h3>{a.title}</h3>
            <div className="task-meta">
              <span>
                <UserRound size={13} /> {a.teacher}
              </span>
              <span>
                <CalendarDays size={13} /> Diberikan: {a.given}
              </span>
              <span>
                <Clock3 size={13} /> Batas: {a.deadline}
              </span>
            </div>
            <button className="btn-dark">
              Instruksi Tugas <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </section>
    </PortalLayout>
  );
}

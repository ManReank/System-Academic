import React from "react";
import { ArrowRight, CalendarDays, Megaphone, Search } from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import {
  PageHeading,
  StatCard,
} from "../../komponen/portal/KepalaHalamanPortal.jsx";
import { announcements } from "../../data/dataPengumuman.js";
import { student } from "../../data/dataSiswa.js";

export default function PengumumanSiswa() {
  const [q, setQ] = React.useState(""),
    [filter, setFilter] = React.useState("Semua (4)");
  const filtered = announcements.filter((a) =>
    a.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <PortalLayout>
      <PageHeading
        crumb={[{ label: "Dashboard", to: "/siswa" }, { label: "Pengumuman" }]}
        title="Pengumuman Sekolah"
        desc="Informasi akademik, kegiatan, dan kebijakan terbaru untuk seluruh taruna."
        action={<span className="school-year">● 4 pengumuman baru</span>}
      />
      <section className="announcement-banner">
        <span className="lime-icon">
          <Megaphone />
        </span>
        <div>
          <span className="eyebrow">INFORMASI RESMI SEKOLAH</span>
          <h2>Pengumuman Sekolah</h2>
          <p>
            Pantau informasi terbaru dari sekolah dan jangan lewatkan jadwal
            penting.
          </p>
        </div>
        <div className="announcement-metrics">
          <b>
            04<small>Pengumuman Aktif</small>
          </b>
          <b>
            02<small>Belum Dibaca</small>
          </b>
        </div>
      </section>
      <div className="filter-bar">
        <label className="search-control">
          <Search size={17} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari pengumuman sekolah..."
          />
        </label>
        <div>
          {["Semua (4)", "Belum Dibaca (2)", "Penting (1)"].map((x) => (
            <button
              className={filter === x ? "active" : ""}
              onClick={() => setFilter(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <section className="announcement-list">
        {filtered.map((a, i) => (
          <article className="announcement-item" key={a.title}>
            <span className={`announcement-icon a${i}`}>
              <Megaphone size={17} />
            </span>
            <div className="announcement-copy">
              <div className="announcement-meta">
                <span>{a.tag}</span>
                <small>
                  <CalendarDays size={13} />
                  {a.date}
                </small>
              </div>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <div className="announcement-by">
                <span>✦</span> {student.school} <i>·</i> Semua Siswa
              </div>
            </div>
            <button className="btn-dark">
              Baca pengumuman <ArrowRight size={14} />
            </button>
          </article>
        ))}
      </section>
    </PortalLayout>
  );
}

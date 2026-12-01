import React from "react";
import { CalendarDays, Download, UserRound } from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import { PageHeading } from "../../komponen/portal/KepalaHalamanPortal.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { api } from "../../layanan/layananAkademik.js";

const dayOrder = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function JadwalSiswa() {
  const loader = React.useCallback(() => api.schedules(), []);
  const { data: result, loading, error, reload } = useApiData(loader);
  const schedules = result?.data || [];
  const [day, setDay] = React.useState("Senin");
  React.useEffect(() => {
    if (schedules.length && !schedules.some((item) => item.hari === day))
      setDay(schedules[0].hari);
  }, [schedules, day]);
  const days = dayOrder.filter((name) =>
    schedules.some((item) => item.hari === name),
  );
  const todaysSchedule = schedules.filter((item) => item.hari === day);

  return (
    <PortalLayout>
      <PageHeading
        crumb={[
          { label: "Dashboard", to: "/siswa/dashboard" },
          { label: "Jadwal Pelajaran" },
        ]}
        title="Jadwal Pelajaran"
        desc="Jadwal kelas yang terhubung dengan akun Anda."
        action={
          <button
            className="btn-lime"
            type="button"
            onClick={() => window.print()}
          >
            <Download size={15} /> Cetak Jadwal
          </button>
        }
      />
      <RequestState loading={loading} error={error} onRetry={reload}>
        <section className="schedule-banner">
          <div>
            <span className="eyebrow">JADWAL PEMBELAJARAN</span>
            <h2>{day ? `Jadwal Hari ${day}` : "Jadwal Kelas"}</h2>
            <p>Informasi mata pelajaran, jam belajar, dan guru pengampu.</p>
          </div>
          <div>
            <small>SESI MINGGUAN</small>
            <b>{schedules.length}</b>
            <small>JADWAL TERHUBUNG</small>
          </div>
        </section>
        {days.length > 0 && (
          <div className="day-tabs">
            {days.map((name) => (
              <button
                className={day === name ? "selected" : ""}
                onClick={() => setDay(name)}
                key={name}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <h2 className="section-title">
          {day}
          <small> ({todaysSchedule.length} sesi)</small>
        </h2>
        {todaysSchedule.length ? (
          <div className="schedule-list">
            {todaysSchedule.map((item) => (
              <article className="schedule-item" key={item.id_jadwal}>
                <time>
                  {item.jam_mulai?.slice(0, 5)}
                  <small>{item.jam_selesai?.slice(0, 5)}</small>
                </time>
                <div className="schedule-info">
                  <span className="subject-chip">
                    {item.mata_pelajaran?.kode_mapel || "AKADEMIK"}
                  </span>
                  <h3>{item.mata_pelajaran?.nama_mapel || "Mata pelajaran"}</h3>
                  <p>{item.kelas?.nama_kelas || "Jadwal kelas"}</p>
                </div>
                <div className="schedule-meta">
                  <span>
                    <UserRound size={14} /> {item.guru?.nama || "Guru pengampu"}
                  </span>
                  <span>
                    <CalendarDays size={14} /> {item.hari}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="surface portal-empty">
            Jadwal untuk hari ini belum tersedia.
          </div>
        )}
      </RequestState>
    </PortalLayout>
  );
}

import React from "react";
import { Download, UsersRound } from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import { PageHeading } from "../../komponen/portal/KepalaHalamanPortal.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { api } from "../../layanan/layananAkademik.js";

const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function JadwalGuru() {
  const loader = React.useCallback(() => api.schedules(), []);
  const { data: result, loading, error, reload } = useApiData(loader);
  const schedules = result?.data || [];
  const [day, setDay] = React.useState("Senin");
  React.useEffect(() => {
    if (schedules.length && !schedules.some((item) => item.hari === day))
      setDay(schedules[0].hari);
  }, [schedules, day]);
  const availableDays = days.filter((name) =>
    schedules.some((item) => item.hari === name),
  );
  const filtered = schedules.filter((item) => item.hari === day);

  return (
    <PortalLayout>
      <PageHeading
        crumb={[
          { label: "Dashboard", to: "/guru/dashboard" },
          { label: "Jadwal Mengajar" },
        ]}
        title="Jadwal Mengajar"
        desc="Jadwal yang ditetapkan untuk akun guru Anda."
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
            <span className="eyebrow">JADWAL AKADEMIK</span>
            <h2>{day ? `Jadwal Hari ${day}` : "Jadwal Mengajar"}</h2>
            <p>Mata pelajaran dan kelas yang menjadi tanggung jawab Anda.</p>
          </div>
          <div>
            <small>TOTAL SESI MENGAJAR</small>
            <b>{schedules.length}</b>
          </div>
        </section>
        {availableDays.length > 0 && (
          <div className="day-tabs">
            {availableDays.map((name) => (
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
          {day} <small>({filtered.length} sesi)</small>
        </h2>
        {filtered.length ? (
          <div className="schedule-list">
            {filtered.map((item) => (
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
                  <p>{item.kelas?.nama_kelas || "Kelas"}</p>
                </div>
                <div className="schedule-meta">
                  <span>
                    <UsersRound size={14} /> {item.kelas?.nama_kelas || "Kelas"}
                  </span>
                  <span>{item.kelas?.tingkat || ""}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="surface portal-empty">
            Tidak ada jadwal mengajar pada hari ini.
          </div>
        )}
      </RequestState>
    </PortalLayout>
  );
}

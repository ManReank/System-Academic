import React from "react";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import {
  PageHeading,
  StatCard,
} from "../../komponen/portal/KepalaHalamanPortal.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { useAuth } from "../../konteks/AuthContext.jsx";
import { api } from "../../layanan/layananAkademik.js";

export default function DashboardGuru() {
  const { user } = useAuth();
  const loader = React.useCallback(async () => {
    const teacher = await api.teacherProfile(user);
    if (!teacher)
      throw new Error(
        "Profil guru belum terhubung ke akun ini. Hubungi administrator sekolah.",
      );
    const [schedule, grades] = await Promise.all([
      api.schedules(),
      api.gradesAll({ id_guru: teacher.id_guru, per_page: 100 }),
    ]);
    return { teacher, schedule: schedule.data, grades: grades.data };
  }, [user.id, user.name]);
  const { data, loading, error, reload } = useApiData(loader);
  const teacher = data?.teacher ?? {};
  const schedule = data?.schedule ?? [];
  const grades = data?.grades ?? [];
  return (
    <PortalLayout>
      <PageHeading
        crumb={[{ label: "Dashboard" }]}
        title="Dashboard Guru"
        desc="Ringkasan jadwal mengajar dan nilai yang tercatat pada sistem akademik."
      />
      <RequestState loading={loading} error={error} onRetry={reload}>
        <section className="dashboard-welcome">
          <div>
            <span className="eyebrow">PORTAL GURU</span>
            <h1>
              Selamat Datang,
              <br />
              <em>{teacher.nama}</em>
            </h1>
            <p>
              Kelola jadwal mengajar dan capaian akademik siswa melalui satu
              portal.
            </p>
            <div className="welcome-pills">
              <span>
                <GraduationCap size={14} /> NIP {teacher.nip}
              </span>
            </div>
          </div>
          <div className="welcome-illustration" aria-hidden="true">
            <span>👩‍🏫</span>
            <div className="orbit orb1" />
            <div className="orbit orb2" />
          </div>
        </section>
        <section className="stats-grid">
          <StatCard
            label="JADWAL MENGAJAR"
            value={String(schedule.length)}
            meta="Sesi yang ditugaskan"
            icon={CalendarDays}
          />
          <StatCard
            label="NILAI TERCATAT"
            value={String(grades.length)}
            meta="Data nilai Anda"
            icon={BookOpen}
            accent="blue"
          />
          <StatCard
            label="KELAS DIAJAR"
            value={String(
              new Set(
                schedule
                  .map((item) => item.kelas?.id_kelas)
                  .filter(Boolean),
              ).size,
            )}
            meta="Berdasarkan jadwal"
            icon={UsersRound}
            accent="purple"
          />
        </section>
        <div className="dash-lower-grid">
          <section className="surface calendar-card">
            <div className="surface-heading">
              <div>
                <span className="eyebrow">MENGAJAR</span>
                <h2>Jadwal Terdekat</h2>
              </div>
              <Link to="/guru/jadwal">Lihat jadwal →</Link>
            </div>
            {schedule.length ? (
                schedule.slice(0, 6).map((item) => (
                <div className="mini-event" key={item.id_jadwal}>
                  <time>{item.jam_mulai?.slice(0, 5)}</time>
                  <i className="event-line" />
                  <div>
                    <b>{item.mata_pelajaran?.nama_mapel || "Mata pelajaran"}</b>
                    <small>
                      {item.hari} · {item.kelas?.nama_kelas || "Kelas"} ·{" "}
                      {item.jam_selesai?.slice(0, 5)}
                    </small>
                  </div>
                </div>
              ))
            ) : (
              <p className="portal-empty">Belum ada jadwal mengajar.</p>
            )}
          </section>
          <section className="surface calendar-card">
            <div className="surface-heading">
              <div>
                <span className="eyebrow">PENILAIAN</span>
                <h2>Nilai yang Dikelola</h2>
              </div>
              <Link to="/guru/nilai">Input nilai →</Link>
            </div>
            <p className="portal-empty">
              Simpan dan perbarui nilai siswa. Nilai akhir dihitung otomatis
              oleh sistem.
            </p>
          </section>
        </div>
      </RequestState>
    </PortalLayout>
  );
}

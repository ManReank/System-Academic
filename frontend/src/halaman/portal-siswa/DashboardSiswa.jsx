import React from "react";
import { Award, BookOpen, CalendarDays, GraduationCap } from "lucide-react";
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
import { api } from "../../layanan/layananAkademik.js";

export default function DashboardSiswa() {
  const loader = React.useCallback(async () => {
    const [report, grades, schedules] = await Promise.all([
      api.report(),
      api.grades(),
      api.schedules(),
    ]);
    return { report, grades: grades.data, schedules: schedules.data };
  }, []);
  const { data, loading, error, reload } = useApiData(loader);
  const report = data?.report ?? {};
  const siswa = report.siswa ?? {};
  const rapor = report.rapor ?? [];
  const grades = data?.grades || [];
  const schedules = data?.schedules || [];
  const average = grades.length
    ? (
        grades.reduce((sum, item) => sum + Number(item.nilai_akhir || 0), 0) /
        grades.length
      ).toFixed(2)
    : "—";
  const subjects = new Set(
    grades.map(
      (item) =>
        item.mata_pelajaran?.id_mapel || item.mata_pelajaran?.kode_mapel,
    ),
  ).size;

  return (
    <PortalLayout>
      <PageHeading
        crumb={[{ label: "Dashboard" }]}
        title="Dashboard Siswa"
        desc="Ringkasan nilai dan jadwal belajar yang tersimpan di sistem akademik."
      />
      <RequestState loading={loading} error={error} onRetry={reload}>
        <section className="dashboard-welcome">
          <div>
            <span className="eyebrow">SISTEM INFORMASI AKADEMIK</span>
            <h1>
              Selamat Datang,
              <br />
              <em>{siswa.nama || "Siswa"}!</em>
            </h1>
            <p>
              Berikut ringkasan data akademik Anda dari Sistem Akademik SMK
              Kemangkon.
            </p>
            <div className="welcome-pills">
              <span>
                <GraduationCap size={14} />{" "}
                {siswa.kelas || "Kelas belum ditentukan"}
              </span>
            </div>
          </div>
          <div className="welcome-illustration" aria-hidden="true">
            <span>🎓</span>
            <div className="orbit orb1" />
            <div className="orbit orb2" />
          </div>
        </section>

        <section className="stats-grid">
          <StatCard
            label="RATA-RATA NILAI"
            value={average}
            meta="Dihitung dari nilai akhir API"
            icon={Award}
          />
          <StatCard
            label="MATA PELAJARAN"
            value={String(subjects)}
            meta={`${grades.length} catatan nilai`}
            icon={BookOpen}
            accent="blue"
          />
          <StatCard
            label="JADWAL BELAJAR"
            value={String(schedules.length)}
            meta="Sesi pada jadwal kelas Anda"
            icon={CalendarDays}
            accent="purple"
          />
          <StatCard
            label="PERIODE RAPOR"
            value={String(rapor.length || 0)}
            meta="Tahun ajaran dan semester"
            icon={GraduationCap}
            accent="orange"
          />
        </section>

        <div className="dash-lower-grid">
          <section className="surface table-surface">
            <div className="surface-heading">
              <div>
                <span className="eyebrow">HASIL BELAJAR</span>
                <h2>Nilai Terbaru</h2>
              </div>
              <Link to="/siswa/nilai">Lihat semua →</Link>
            </div>
            {grades.length ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>MATA PELAJARAN</th>
                      <th>SEMESTER</th>
                      <th>TUGAS</th>
                      <th>UTS</th>
                      <th>UAS</th>
                      <th>NILAI AKHIR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grades.slice(0, 6).map((item) => (
                      <tr key={item.id_nilai}>
                        <td>
                          <b>
                            {item.mata_pelajaran?.nama_mapel ||
                              "Mata pelajaran"}
                          </b>
                          <small>{item.guru?.nama || "Guru pengampu"}</small>
                        </td>
                        <td>
                          {item.semester} · {item.tahun_ajaran}
                        </td>
                        <td>{item.nilai_tugas}</td>
                        <td>{item.nilai_uts}</td>
                        <td>{item.nilai_uas}</td>
                        <td>
                          <strong>{item.nilai_akhir}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="portal-empty">Belum ada nilai yang diterbitkan.</p>
            )}
          </section>
          <section className="surface calendar-card">
            <div className="surface-heading">
              <div>
                <span className="eyebrow">AKADEMIK</span>
                <h2>Jadwal Pelajaran</h2>
              </div>
              <Link to="/siswa/jadwal">Detail →</Link>
            </div>
            {schedules.length ? (
              schedules.slice(0, 5).map((item) => (
                <div className="mini-event" key={item.id_jadwal}>
                  <time>{item.jam_mulai?.slice(0, 5)}</time>
                  <i className="event-line" />
                  <div>
                    <b>{item.mata_pelajaran?.nama_mapel || "Mata pelajaran"}</b>
                    <small>
                      {item.hari} · {item.jam_selesai?.slice(0, 5)} ·{" "}
                      {item.guru?.nama || "Guru"}
                    </small>
                  </div>
                </div>
              ))
            ) : (
              <p className="portal-empty">Jadwal kelas belum tersedia.</p>
            )}
          </section>
        </div>
      </RequestState>
    </PortalLayout>
  );
}

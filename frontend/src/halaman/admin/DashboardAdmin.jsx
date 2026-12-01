import React from "react";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import TataLetakAdmin from "../../komponen/admin/TataLetakAdmin.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { api } from "../../layanan/layananAkademik.js";

const modules = [
  ["Data Siswa", "Kelola profil dan penempatan kelas.", "siswa", UsersRound],
  ["Data Guru", "Kelola akun dan profil guru.", "guru", GraduationCap],
  [
    "Data Kelas",
    "Atur tingkat, wali kelas, dan rombongan belajar.",
    "kelas",
    BookOpen,
  ],
  [
    "Mata Pelajaran",
    "Kelola kode dan nama mata pelajaran.",
    "mata-pelajaran",
    BookOpen,
  ],
  [
    "Jadwal Pelajaran",
    "Atur kelas, pengajar, waktu, dan mata pelajaran.",
    "jadwal",
    CalendarDays,
  ],
  ["Manajemen User", "Kelola akun dan peran pengguna.", "users", UsersRound],
  ["Data Nilai", "Lihat nilai yang dicatat guru.", "nilai", GraduationCap],
];

export default function DashboardAdmin() {
  const loader = React.useCallback(async () => {
    const [stats, students, schedules] = await Promise.all([
      api.dashboardStats(),
      api.students({ per_page: 6 }),
      api.schedulesAll({ per_page: 6 }),
    ]);
    return { stats, students: students.data, schedules: schedules.data };
  }, []);
  const { data, loading, error, reload } = useApiData(loader);
  const stats = data?.stats?.totals || {};
  const students = data?.students ?? [];
  const schedules = data?.schedules ?? [];
  return (
    <TataLetakAdmin>
      <RequestState loading={loading} error={error} onRetry={reload}>
        <section className="admin-welcome">
          <span className="eyebrow">SISTEM INFORMASI AKADEMIK</span>
          <h1>Dashboard Administrasi</h1>
          <p>
            Pantau data akademik SMK Negeri 1 Kemangkon dan buka modul
            pengelolaan yang diperlukan.
          </p>
        </section>
        <div className="admin-stats">
          {[
            ["TOTAL SISWA", stats.siswa, UsersRound],
            ["TOTAL GURU", stats.guru, GraduationCap],
            ["TOTAL KELAS", stats.kelas, BookOpen],
            ["MATA PELAJARAN", stats.mata_pelajaran, BookOpen],
            ["JADWAL", stats.jadwal, CalendarDays],
            ["CATATAN NILAI", stats.nilai, GraduationCap],
          ].map(([label, value, Icon]) => (
            <div key={label}>
              <Icon size={18} />
              <small>{label}</small>
              <b>{Number(value || 0).toLocaleString("id-ID")}</b>
              <span>Data dari API akademik</span>
            </div>
          ))}
        </div>
        <section className="admin-module-section">
          <div className="admin-section-heading">
            <div>
              <span className="eyebrow">MODUL AKADEMIK</span>
              <h2>Pengelolaan Data</h2>
            </div>
          </div>
          <div className="admin-actions">
            {modules.map(([title, description, path, Icon]) => (
              <Link key={path} to={`/admin/${path}`}>
                <span>
                  <Icon size={19} />
                </span>
                <b>{title}</b>
                <small>{description}</small>
              </Link>
            ))}
          </div>
        </section>
        <div className="admin-lists">
          <section>
            <div className="surface-heading">
              <h2>SISWA TERDAFTAR</h2>
              <Link to="/admin/siswa">Kelola siswa</Link>
            </div>
            {students.length ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>NAMA</th>
                      <th>KELAS</th>
                      <th>JENIS KELAMIN</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((item) => (
                      <tr key={item.id_siswa}>
                        <td>
                          <b>{item.nama}</b>
                        </td>
                        <td>{item.kelas?.nama_kelas || "Belum ditempatkan"}</td>
                        <td>{item.jenis_kelamin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="portal-empty">Belum ada data siswa.</p>
            )}
          </section>
          <section>
            <div className="surface-heading">
              <h2>JADWAL AKADEMIK</h2>
              <Link to="/admin/jadwal">Kelola jadwal</Link>
            </div>
            {schedules.length ? (
              schedules.map((item) => (
                <div className="admin-schedule" key={item.id_jadwal}>
                  <span>{item.hari}</span>
                  <b>{item.jam_mulai?.slice(0, 5)}</b>
                  <small>
                    {item.kelas?.nama_kelas} · {item.mata_pelajaran?.nama_mapel}
                  </small>
                </div>
              ))
            ) : (
              <p className="portal-empty">Belum ada data jadwal.</p>
            )}
          </section>
        </div>
      </RequestState>
    </TataLetakAdmin>
  );
}

import React from "react";
import { Award, Download, GraduationCap } from "lucide-react";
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

export default function NilaiSiswa() {
  const [period, setPeriod] = React.useState("Semua periode");
  const loader = React.useCallback(() => api.grades(), []);
  const { data: result, loading, error, reload } = useApiData(loader);
  const grades = result?.data || [];
  const periods = [
    ...new Set(grades.map((item) => `${item.tahun_ajaran} · ${item.semester}`)),
  ];
  const filtered =
    period === "Semua periode"
      ? grades
      : grades.filter(
          (item) => `${item.tahun_ajaran} · ${item.semester}` === period,
        );
  const average = filtered.length
    ? (
        filtered.reduce((sum, item) => sum + Number(item.nilai_akhir), 0) /
        filtered.length
      ).toFixed(2)
    : "—";

  return (
    <PortalLayout>
      <PageHeading
        crumb={[
          { label: "Dashboard", to: "/siswa/dashboard" },
          { label: "Nilai Akademik" },
        ]}
        title="Hasil Belajar Siswa"
        desc="Nilai tugas, ujian tengah semester, dan ujian akhir yang tercatat oleh guru."
        action={
          <button
            className="btn-lime"
            type="button"
            onClick={() => window.print()}
          >
            <Download size={15} /> Cetak Nilai
          </button>
        }
      />
      <RequestState loading={loading} error={error} onRetry={reload}>
        <section className="stats-grid">
          <StatCard
            label="RATA-RATA NILAI AKHIR"
            value={average}
            meta="Dari periode terpilih"
            icon={Award}
          />
          <StatCard
            label="MATA PELAJARAN"
            value={String(
              new Set(filtered.map((item) => item.mata_pelajaran?.id_mapel))
                .size,
            )}
            meta={`${filtered.length} catatan nilai`}
            icon={GraduationCap}
            accent="blue"
          />
          <div className="surface nilai-period-filter">
            <label htmlFor="nilai-periode">PERIODE AKADEMIK</label>
            <select
              id="nilai-periode"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option>Semua periode</option>
              {periods.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <Link to="/siswa/rapor">Lihat rapor per semester →</Link>
          </div>
        </section>
        <section className="surface table-surface grades-table">
          <div className="surface-heading">
            <div>
              <span className="eyebrow">DATA AKADEMIK</span>
              <h2>Nilai Hasil Belajar Siswa</h2>
            </div>
            <small>{filtered.length} catatan</small>
          </div>
          {filtered.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>PERIODE</th>
                    <th>MATA PELAJARAN</th>
                    <th>GURU PENGAMPU</th>
                    <th>TUGAS</th>
                    <th>UTS</th>
                    <th>UAS</th>
                    <th>NILAI AKHIR</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id_nilai}>
                      <td>
                        {item.tahun_ajaran}
                        <small>{item.semester}</small>
                      </td>
                      <td>
                        <b>{item.mata_pelajaran?.nama_mapel || "—"}</b>
                        <small>{item.mata_pelajaran?.kode_mapel || ""}</small>
                      </td>
                      <td>{item.guru?.nama || "—"}</td>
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
            <p className="portal-empty">Belum ada nilai pada periode ini.</p>
          )}
          <div className="grade-notes">
            <div>
              <Award />
              <span>
                <b>Nilai akhir dihitung oleh sistem</b>
                <small>Bobot: tugas 30%, UTS 30%, dan UAS 40%.</small>
              </span>
            </div>
          </div>
        </section>
      </RequestState>
    </PortalLayout>
  );
}

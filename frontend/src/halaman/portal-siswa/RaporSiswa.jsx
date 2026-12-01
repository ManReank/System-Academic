import React from "react";
import { Download, FileText } from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import { PageHeading } from "../../komponen/portal/KepalaHalamanPortal.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { api } from "../../layanan/layananAkademik.js";

export default function RaporSiswa() {
  const loader = React.useCallback(() => api.report(), []);
  const { data, loading, error, reload } = useApiData(loader);
  const siswa = data?.siswa ?? {};
  const rapor = data?.rapor ?? [];
  return (
    <PortalLayout>
      <PageHeading
        crumb={[
          { label: "Dashboard", to: "/siswa/dashboard" },
          { label: "Rapor Saya" },
        ]}
        title="Rapor Akademik"
        desc="Rekap capaian belajar per tahun ajaran dan semester."
        action={
          <button
            className="btn-lime"
            type="button"
            onClick={() => window.print()}
          >
            <Download size={15} /> Cetak Rapor
          </button>
        }
      />
      <RequestState loading={loading} error={error} onRetry={reload}>
        <div className="surface report-student">
          <FileText />
          <div>
            <small>NAMA SISWA</small>
            <b>{siswa.nama || "—"}</b>
          </div>
          <div>
            <small>KELAS</small>
            <b>{siswa.kelas || "Belum ditentukan"}</b>
          </div>
        </div>
        {rapor.length ? (
          rapor.map((term) => (
            <section
              className="surface table-surface report-term"
              key={term.periode}
            >
              <div className="surface-heading">
                <div>
                  <span className="eyebrow">HASIL BELAJAR</span>
                  <h2>{term.periode}</h2>
                </div>
                <strong className="report-average">
                  Rata-rata {Number(term.rata_rata).toFixed(2)}
                </strong>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>MATA PELAJARAN</th>
                      <th>KODE</th>
                      <th>GURU PENGAMPU</th>
                      <th>TUGAS</th>
                      <th>UTS</th>
                      <th>UAS</th>
                      <th>NILAI AKHIR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(term.nilai ?? []).map((item) => (
                      <tr key={`${term.periode}-${item.kode_mapel}`}>
                        <td>
                          <b>{item.mata_pelajaran}</b>
                        </td>
                        <td>{item.kode_mapel}</td>
                        <td>{item.guru}</td>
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
            </section>
          ))
        ) : (
          <section className="surface portal-empty">
            Rapor belum tersedia. Rapor akan tampil setelah nilai diterbitkan.
          </section>
        )}
      </RequestState>
    </PortalLayout>
  );
}

import React from "react";
import { BookOpen, Plus, Save, Trash2, X } from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import { PageHeading } from "../../komponen/portal/KepalaHalamanPortal.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { useAuth } from "../../konteks/AuthContext.jsx";
import { api } from "../../layanan/layananAkademik.js";

const blankForm = {
  id_siswa: "",
  id_mapel: "",
  nilai_tugas: "",
  nilai_uts: "",
  nilai_uas: "",
  tahun_ajaran: "",
  semester: "Ganjil",
};

export default function NilaiGuru() {
  const { user } = useAuth();
  const [form, setForm] = React.useState(blankForm);
  const [editingId, setEditingId] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState({});
  const [message, setMessage] = React.useState("");
  const [query, setQuery] = React.useState("");
  const loader = React.useCallback(async () => {
    const teacher = await api.teacherProfile(user);
    if (!teacher)
      throw new Error(
        "Profil guru belum terhubung ke akun ini. Hubungi administrator sekolah.",
      );
    const [grades, students, subjects] = await Promise.all([
      api.gradesAll({ id_guru: teacher.id_guru, per_page: 100 }),
      api.students({ per_page: 100 }),
      api.subjects({ per_page: 100 }),
    ]);
    return {
      teacher,
      grades: grades.data,
      students: students.data,
      subjects: subjects.data,
    };
  }, [user.id, user.name]);
  const { data, loading, error: loadError, reload } = useApiData(loader);
  const teacher = data?.teacher ?? {};
  const students = data?.students ?? [];
  const subjects = data?.subjects ?? [];

  function beginEdit(item) {
    setEditingId(item.id_nilai);
    setForm({
      id_siswa: String(item.siswa?.id_siswa || ""),
      id_mapel: String(item.mata_pelajaran?.id_mapel || ""),
      nilai_tugas: String(item.nilai_tugas),
      nilai_uts: String(item.nilai_uts),
      nilai_uas: String(item.nilai_uas),
      tahun_ajaran: item.tahun_ajaran,
      semester: item.semester,
    });
    setError("");
    setFieldErrors({});
    setMessage("");
    document
      .getElementById("form-nilai-guru")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(blankForm);
    setError("");
    setFieldErrors({});
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setFieldErrors({});
    setMessage("");
    const payload = {
      id_siswa: Number(form.id_siswa),
      id_mapel: Number(form.id_mapel),
      id_guru: teacher.id_guru,
      nilai_tugas: Number(form.nilai_tugas),
      nilai_uts: Number(form.nilai_uts),
      nilai_uas: Number(form.nilai_uas),
      tahun_ajaran: form.tahun_ajaran.trim(),
      semester: form.semester,
    };
    try {
      const result = editingId
        ? await api.update("nilai", editingId, payload)
        : await api.create("nilai", payload);
      setMessage(
        result?.message ||
          (editingId
            ? "Nilai berhasil diperbarui."
            : "Nilai berhasil disimpan."),
      );
      cancelEdit();
      await reload();
    } catch (requestError) {
      setError(requestError.message);
      setFieldErrors(requestError.errors || {});
    } finally {
      setBusy(false);
    }
  }

  async function removeGrade(item) {
    if (
      !window.confirm(
        `Hapus nilai ${item.mata_pelajaran?.nama_mapel || "ini"} untuk ${item.siswa?.nama || "siswa"}?`,
      )
    )
      return;
    setError("");
    setMessage("");
    try {
      await api.remove("nilai", item.id_nilai);
      setMessage("Nilai berhasil dihapus.");
      await reload();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const matchingGrades = (data?.grades || []).filter((item) =>
    `${item.siswa?.nama || ""} ${item.mata_pelajaran?.nama_mapel || ""} ${item.tahun_ajaran}`
      .toLocaleLowerCase("id-ID")
      .includes(query.toLocaleLowerCase("id-ID")),
  );

  return (
    <PortalLayout>
      <PageHeading
        crumb={[
          { label: "Dashboard", to: "/guru/dashboard" },
          { label: "Input Nilai" },
        ]}
        title="Pengelolaan Nilai"
        desc="Input dan perbarui komponen nilai. Sistem menghitung nilai akhir secara otomatis."
      />
      <RequestState loading={loading} error={loadError} onRetry={reload}>
        {message && (
          <p className="request-message" role="status">
            {message}
          </p>
        )}
        {error && (
          <p className="request-inline-error" role="alert">
            {error}
          </p>
        )}
        <section className="surface grade-entry-panel" id="form-nilai-guru">
          <div className="surface-heading">
            <div>
              <span className="eyebrow">
                {editingId ? "PERBARUI HASIL BELAJAR" : "INPUT HASIL BELAJAR"}
              </span>
              <h2>{editingId ? "Edit Nilai Siswa" : "Tambah Nilai Siswa"}</h2>
            </div>
            {editingId && (
              <button className="btn-light" type="button" onClick={cancelEdit}>
                <X size={15} /> Batal
              </button>
            )}
          </div>
          <form className="grade-entry-form" onSubmit={submit}>
            <label>
              Siswa
              <select
                required
                value={form.id_siswa}
                onChange={(event) =>
                  setForm({ ...form, id_siswa: event.target.value })
                }
              >
                <option value="">Pilih siswa</option>
                {students.map((item) => (
                  <option value={item.id_siswa} key={item.id_siswa}>
                    {item.nama}
                    {item.kelas?.nama_kelas
                      ? ` · ${item.kelas.nama_kelas}`
                      : ""}
                  </option>
                ))}
              </select>
              {fieldErrors.id_siswa?.[0] && (
                <small className="field-error">{fieldErrors.id_siswa[0]}</small>
              )}
            </label>
            <label>
              Mata pelajaran
              <select
                required
                value={form.id_mapel}
                onChange={(event) =>
                  setForm({ ...form, id_mapel: event.target.value })
                }
              >
                <option value="">Pilih mata pelajaran</option>
                {subjects.map((item) => (
                  <option value={item.id_mapel} key={item.id_mapel}>
                    {item.nama_mapel} ({item.kode_mapel})
                  </option>
                ))}
              </select>
              {fieldErrors.id_mapel?.[0] && (
                <small className="field-error">{fieldErrors.id_mapel[0]}</small>
              )}
            </label>
            <label>
              Tahun ajaran
              <input
                required
                pattern="\d{4}/\d{4}"
                placeholder="2026/2027"
                value={form.tahun_ajaran}
                onChange={(event) =>
                  setForm({ ...form, tahun_ajaran: event.target.value })
                }
              />
              {fieldErrors.tahun_ajaran?.[0] && (
                <small className="field-error">
                  {fieldErrors.tahun_ajaran[0]}
                </small>
              )}
            </label>
            <label>
              Semester
              <select
                value={form.semester}
                onChange={(event) =>
                  setForm({ ...form, semester: event.target.value })
                }
              >
                <option>Ganjil</option>
                <option>Genap</option>
              </select>
              {fieldErrors.semester?.[0] && (
                <small className="field-error">{fieldErrors.semester[0]}</small>
              )}
            </label>
            {[
              ["nilai_tugas", "Nilai Tugas"],
              ["nilai_uts", "Nilai UTS"],
              ["nilai_uas", "Nilai UAS"],
            ].map(([name, label]) => (
              <label key={name}>
                {label}
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  required
                  value={form[name]}
                  onChange={(event) =>
                    setForm({ ...form, [name]: event.target.value })
                  }
                />
                {fieldErrors[name]?.[0] && (
                  <small className="field-error">{fieldErrors[name][0]}</small>
                )}
              </label>
            ))}
            <div className="grade-entry-submit">
              <small>
                Nilai akhir: Tugas 30% + UTS 30% + UAS 40% (dihitung server)
              </small>
              <button className="btn-lime" disabled={busy}>
                {busy ? (
                  "Menyimpan..."
                ) : (
                  <>
                    <Save size={15} />{" "}
                    {editingId ? "Simpan perubahan" : "Simpan nilai"}
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        <section className="surface table-surface grades-table">
          <div className="surface-heading">
            <div>
              <span className="eyebrow">DAFTAR PENILAIAN</span>
              <h2>Nilai yang Anda Kelola</h2>
            </div>
            <label className="search-control">
              <BookOpen size={15} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari siswa atau mapel"
              />
            </label>
          </div>
          {matchingGrades.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>SISWA</th>
                    <th>MATA PELAJARAN</th>
                    <th>PERIODE</th>
                    <th>TUGAS</th>
                    <th>UTS</th>
                    <th>UAS</th>
                    <th>NILAI AKHIR</th>
                    <th>AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {matchingGrades.map((item) => (
                    <tr key={item.id_nilai}>
                      <td>{item.siswa?.nama || "—"}</td>
                      <td>{item.mata_pelajaran?.nama_mapel || "—"}</td>
                      <td>
                        {item.semester}
                        <small>{item.tahun_ajaran}</small>
                      </td>
                      <td>{item.nilai_tugas}</td>
                      <td>{item.nilai_uts}</td>
                      <td>{item.nilai_uas}</td>
                      <td>
                        <strong>{item.nilai_akhir}</strong>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button type="button" onClick={() => beginEdit(item)}>
                            Edit
                          </button>
                          <button
                            className="danger"
                            type="button"
                            onClick={() => removeGrade(item)}
                            aria-label={`Hapus nilai ${item.id_nilai}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="portal-empty">
              Belum ada nilai yang cocok dengan pencarian.
            </p>
          )}
        </section>
      </RequestState>
    </PortalLayout>
  );
}

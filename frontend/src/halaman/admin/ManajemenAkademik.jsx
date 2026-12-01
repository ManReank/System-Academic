import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { Plus, Save, Search, Trash2, X } from "lucide-react";
import TataLetakAdmin from "../../komponen/admin/TataLetakAdmin.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { api } from "../../layanan/layananAkademik.js";

const resources = {
  users: {
    path: "users",
    title: "Manajemen User",
    description: "Kelola akun dan peran yang dapat mengakses sistem akademik.",
    id: "id",
    loader: api.users,
    columns: [
      ["name", "Nama"],
      ["username", "Username"],
      ["email", "Email"],
      ["role", "Peran"],
    ],
    fields: [
      { name: "name", label: "Nama", required: true },
      { name: "username", label: "Username", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      {
        name: "password",
        label: "Kata sandi",
        type: "password",
        requiredCreate: true,
        minLength: 8,
      },
      {
        name: "role",
        label: "Peran",
        type: "select",
        required: true,
        options: [
          ["admin", "Admin"],
          ["guru", "Guru"],
          ["siswa", "Siswa"],
        ],
      },
    ],
  },
  siswa: {
    path: "siswa",
    title: "Data Siswa",
    description:
      "Kelola profil siswa. Akun pengguna harus tersedia sebelum profil siswa dibuat.",
    id: "id_siswa",
    loader: api.students,
    columns: [
      ["nama", "Nama"],
      ["user.username", "Username"],
      ["kelas.nama_kelas", "Kelas"],
      ["jenis_kelamin", "Jenis Kelamin"],
    ],
    fields: [
      {
        name: "user_id",
        read: "user.id",
        label: "Akun siswa",
        type: "relation",
        relation: "students",
        required: true,
      },
      {
        name: "id_kelas",
        read: "kelas.id_kelas",
        label: "Kelas",
        type: "relation",
        relation: "classes",
      },
      { name: "nama", label: "Nama siswa", required: true, maxLength: 100 },
      {
        name: "jenis_kelamin",
        label: "Jenis kelamin",
        type: "select",
        required: true,
        options: [
          ["L", "Laki-laki"],
          ["P", "Perempuan"],
        ],
      },
      { name: "tanggal_lahir", label: "Tanggal lahir", type: "date" },
      { name: "alamat", label: "Alamat", type: "textarea" },
    ],
  },
  guru: {
    path: "guru",
    title: "Data Guru",
    description: "Kelola profil guru dan akun yang ditautkan.",
    id: "id_guru",
    loader: api.teachers,
    columns: [
      ["nip", "NIP"],
      ["nama", "Nama"],
      ["user.username", "Username"],
      ["no_telp", "Telepon"],
    ],
    fields: [
      {
        name: "user_id",
        read: "user.id",
        label: "Akun guru",
        type: "relation",
        relation: "teacherUsers",
        required: true,
      },
      { name: "nip", label: "NIP", required: true },
      { name: "nama", label: "Nama guru", required: true },
      {
        name: "jenis_kelamin",
        label: "Jenis kelamin",
        type: "select",
        required: true,
        options: [
          ["L", "Laki-laki"],
          ["P", "Perempuan"],
        ],
      },
      { name: "no_telp", label: "Nomor telepon" },
      { name: "alamat", label: "Alamat", type: "textarea" },
    ],
  },
  kelas: {
    path: "kelas",
    title: "Data Kelas",
    description: "Atur rombongan belajar, tingkat, dan wali kelas.",
    id: "id_kelas",
    loader: api.classes,
    columns: [
      ["nama_kelas", "Nama kelas"],
      ["tingkat", "Tingkat"],
      ["wali_kelas.nama", "Wali kelas"],
      ["siswa_count", "Jumlah siswa"],
    ],
    fields: [
      { name: "nama_kelas", label: "Nama kelas", required: true },
      {
        name: "tingkat",
        label: "Tingkat",
        type: "select",
        required: true,
        options: [
          ["X", "X"],
          ["XI", "XI"],
          ["XII", "XII"],
        ],
      },
      {
        name: "id_wali_kelas",
        read: "wali_kelas.id_guru",
        label: "Wali kelas",
        type: "relation",
        relation: "teachers",
      },
    ],
  },
  "mata-pelajaran": {
    path: "mata-pelajaran",
    title: "Mata Pelajaran",
    description: "Kelola kode dan nama mata pelajaran pada kurikulum.",
    id: "id_mapel",
    loader: api.subjects,
    columns: [
      ["kode_mapel", "Kode"],
      ["nama_mapel", "Nama mata pelajaran"],
      ["jadwal_count", "Jadwal"],
      ["nilai_count", "Catatan nilai"],
    ],
    fields: [
      {
        name: "kode_mapel",
        label: "Kode mapel",
        required: true,
        maxLength: 10,
      },
      { name: "nama_mapel", label: "Nama mata pelajaran", required: true },
    ],
  },
  jadwal: {
    path: "jadwal",
    title: "Jadwal Pelajaran",
    description:
      "Kelola jadwal kelas. Server memeriksa bentrok guru dan kelas saat disimpan.",
    id: "id_jadwal",
    loader: api.schedulesAll,
    columns: [
      ["hari", "Hari"],
      ["jam_mulai", "Mulai"],
      ["jam_selesai", "Selesai"],
      ["kelas.nama_kelas", "Kelas"],
      ["mata_pelajaran.nama_mapel", "Mata pelajaran"],
      ["guru.nama", "Guru"],
    ],
    fields: [
      {
        name: "id_kelas",
        read: "kelas.id_kelas",
        label: "Kelas",
        type: "relation",
        relation: "classes",
        required: true,
      },
      {
        name: "id_mapel",
        read: "mata_pelajaran.id_mapel",
        label: "Mata pelajaran",
        type: "relation",
        relation: "subjects",
        required: true,
      },
      {
        name: "id_guru",
        read: "guru.id_guru",
        label: "Guru",
        type: "relation",
        relation: "teachers",
        required: true,
      },
      {
        name: "hari",
        label: "Hari",
        type: "select",
        required: true,
        options: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"].map(
          (day) => [day, day],
        ),
      },
      { name: "jam_mulai", label: "Jam mulai", type: "time", required: true },
      {
        name: "jam_selesai",
        label: "Jam selesai",
        type: "time",
        required: true,
      },
    ],
  },
  nilai: {
    path: "nilai",
    title: "Data Nilai",
    description:
      "Lihat nilai yang dicatat guru. Perubahan nilai hanya dapat dilakukan oleh guru pengampu.",
    id: "id_nilai",
    loader: api.gradesAll,
    readOnly: true,
    columns: [
      ["siswa.nama", "Siswa"],
      ["mata_pelajaran.nama_mapel", "Mata pelajaran"],
      ["guru.nama", "Guru"],
      ["tahun_ajaran", "Tahun ajaran"],
      ["semester", "Semester"],
      ["nilai_akhir", "Nilai akhir"],
    ],
    fields: [],
  },
};

const relations = {
  students: () =>
    api
      .users({ role: "siswa", per_page: 100 })
      .then((result) =>
        result.data.map((item) => ({
          value: item.id,
          label: `${item.name} · ${item.username}`,
          hasProfile: Boolean(item.has_profile?.siswa),
        })),
      ),
  teacherUsers: () =>
    api
      .users({ role: "guru", per_page: 100 })
      .then((result) =>
        result.data.map((item) => ({
          value: item.id,
          label: `${item.name} · ${item.username}`,
          hasProfile: Boolean(item.has_profile?.guru),
        })),
      ),
  teachers: () =>
    api
      .teachers({ per_page: 100 })
      .then((result) =>
        result.data.map((item) => ({
          value: item.id_guru,
          label: `${item.nama} · ${item.nip}`,
        })),
      ),
  classes: () =>
    api
      .classes({ per_page: 100 })
      .then((result) =>
        result.data.map((item) => ({
          value: item.id_kelas,
          label: `${item.nama_kelas} · ${item.tingkat}`,
        })),
      ),
  subjects: () =>
    api
      .subjects({ per_page: 100 })
      .then((result) =>
        result.data.map((item) => ({
          value: item.id_mapel,
          label: `${item.nama_mapel} · ${item.kode_mapel}`,
        })),
      ),
};

function readPath(object, path) {
  return path.split(".").reduce((value, key) => value?.[key], object);
}
function initialForm(config) {
  return Object.fromEntries(
    config.fields.map((field) => [field.name, field.options?.[0]?.[0] || ""]),
  );
}

function ResourcePage({ config }) {
  const [query, setQuery] = React.useState("");
  const [appliedQuery, setAppliedQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState(() => initialForm(config));
  const [options, setOptions] = React.useState({});
  const [formOpen, setFormOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const [message, setMessage] = React.useState("");
  const hasSearch = [
    "users",
    "siswa",
    "guru",
    "kelas",
    "mata-pelajaran",
  ].includes(config.path);
  const loader = React.useCallback(async () => {
    const params = { per_page: 15, page };
    if (hasSearch && appliedQuery) params.search = appliedQuery;
    const [records, ...relationData] = await Promise.all([
      config.loader(params),
      ...Object.entries(relations)
        .filter(([key]) =>
          config.fields.some((field) => field.relation === key),
        )
        .map(async ([key, loaderFn]) => [key, await loaderFn()]),
    ]);
    return { records, relations: Object.fromEntries(relationData) };
  }, [config, page, hasSearch, appliedQuery]);
  const { data, loading, error: loadError, reload } = useApiData(loader);

  React.useEffect(() => {
    setOptions(data?.relations || {});
  }, [data]);

  function startCreate() {
    setEditing(null);
    setForm(initialForm(config));
    setErrors({});
    setError("");
    setMessage("");
    setFormOpen(true);
  }
  function startEdit(record) {
    setEditing(record[config.id]);
    setForm(
      Object.fromEntries(
        config.fields.map((field) => {
          let value = readPath(record, field.read || field.name) ?? "";
          if (field.type === "time" && value) value = String(value).slice(0, 5);
          return [field.name, String(value)];
        }),
      ),
    );
    setErrors({});
    setError("");
    setMessage("");
    setFormOpen(true);
  }
  function closeForm() {
    setFormOpen(false);
    setEditing(null);
    setForm(initialForm(config));
    setErrors({});
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setErrors({});
    setError("");
    setMessage("");
    const payload = {};
    for (const field of config.fields) {
      const value = form[field.name];
      if (field.name === "password" && !value) continue;
      if (
        value === "" &&
        !field.required &&
        !(field.requiredCreate && !editing)
      )
        continue;
      payload[field.name] = field.type === "relation" ? Number(value) : value;
    }
    try {
      await (editing
        ? api.update(config.path, editing, payload)
        : api.create(config.path, payload));
      setMessage(
        editing ? "Data berhasil diperbarui." : "Data berhasil ditambahkan.",
      );
      closeForm();
      await reload();
    } catch (requestError) {
      setError(requestError.message);
      setErrors(requestError.errors || {});
    } finally {
      setBusy(false);
    }
  }

  async function remove(record) {
    const name =
      record.nama ||
      record.name ||
      record.nama_kelas ||
      record.nama_mapel ||
      `ID ${record[config.id]}`;
    if (!window.confirm(`Hapus ${name}? Tindakan ini tidak dapat dibatalkan.`))
      return;
    setError("");
    setMessage("");
    try {
      await api.remove(config.path, record[config.id]);
      setMessage("Data berhasil dihapus.");
      await reload();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const visibleRecords = (data?.records?.data || []).filter((record) => {
    if (hasSearch || !appliedQuery) return true;
    return config.columns.some(([path]) =>
      String(readPath(record, path) ?? "")
        .toLocaleLowerCase("id-ID")
        .includes(appliedQuery.toLocaleLowerCase("id-ID")),
    );
  });
  const meta = data?.records?.meta;

  return (
    <TataLetakAdmin>
      <section className="admin-welcome">
        <span className="eyebrow">PENGELOLAAN AKADEMIK</span>
        <h1>{config.title}</h1>
        <p>{config.description}</p>
      </section>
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
      <section className="admin-data-panel">
        <div className="admin-data-toolbar">
          <form
            className="admin-search"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(1);
              setAppliedQuery(query.trim());
            }}
          >
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Cari ${config.title.toLocaleLowerCase("id-ID")}...`}
            />
            <button type="submit">Cari</button>
          </form>
          {!config.readOnly && (
            <button className="btn-lime" type="button" onClick={startCreate}>
              <Plus size={16} /> Tambah data
            </button>
          )}
        </div>
        <RequestState loading={loading} error={loadError} onRetry={reload}>
          {visibleRecords.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {config.columns.map(([, label]) => (
                      <th key={label}>{label}</th>
                    ))}
                    {!config.readOnly && <th>AKSI</th>}
                  </tr>
                </thead>
                <tbody>
                  {visibleRecords.map((record) => (
                    <tr key={record[config.id]}>
                      {config.columns.map(([path, label]) => (
                        <td key={label}>
                          {String(readPath(record, path) ?? "—")}
                        </td>
                      ))}
                      {!config.readOnly && (
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              onClick={() => startEdit(record)}
                            >
                              Ubah
                            </button>
                            <button
                              className="danger"
                              type="button"
                              onClick={() => remove(record)}
                              aria-label="Hapus"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="portal-empty">Tidak ada data yang cocok.</p>
          )}
          <div className="admin-pagination">
            <span>
              {meta?.total ?? visibleRecords.length} data · Halaman{" "}
              {meta?.current_page || 1} dari {meta?.last_page || 1}
            </span>
            <div>
              <button
                disabled={!data?.records?.links?.prev}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                Sebelumnya
              </button>
              <button
                disabled={!data?.records?.links?.next}
                onClick={() => setPage((current) => current + 1)}
              >
                Berikutnya
              </button>
            </div>
          </div>
        </RequestState>
      </section>

      {formOpen && (
        <div
          className="admin-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <section
            className="admin-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-form-title"
          >
            <div className="admin-section-heading">
              <div>
                <span className="eyebrow">
                  {editing ? "PERBARUI DATA" : "DATA AKADEMIK"}
                </span>
                <h2 id="admin-form-title">
                  {editing ? `Ubah ${config.title}` : `Tambah ${config.title}`}
                </h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={closeForm}
                aria-label="Tutup"
              >
                <X size={18} />
              </button>
            </div>
            <form className="admin-record-form" onSubmit={submit}>
              {config.fields.map((field) => (
                <label key={field.name}>
                  {field.label}
                  {field.type === "relation" ? (
                    <select
                      required={Boolean(field.required)}
                      value={form[field.name]}
                      onChange={(event) =>
                        setForm({ ...form, [field.name]: event.target.value })
                      }
                    >
                      <option value="">
                        Pilih {field.label.toLocaleLowerCase("id-ID")}
                      </option>
                      {(options[field.relation] || [])
                        .filter(
                          (option) =>
                            !option.hasProfile ||
                            Number(form[field.name]) === Number(option.value),
                        )
                        .map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                            {option.hasProfile
                              ? " · profil sudah terhubung"
                              : ""}
                          </option>
                        ))}
                    </select>
                  ) : field.type === "select" ? (
                    <select
                      required={Boolean(field.required)}
                      value={form[field.name]}
                      onChange={(event) =>
                        setForm({ ...form, [field.name]: event.target.value })
                      }
                    >
                      <option value="">
                        Pilih {field.label.toLocaleLowerCase("id-ID")}
                      </option>
                      {field.options.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      required={Boolean(field.required)}
                      value={form[field.name]}
                      onChange={(event) =>
                        setForm({ ...form, [field.name]: event.target.value })
                      }
                    />
                  ) : (
                    <input
                      type={field.type || "text"}
                      required={Boolean(
                        field.required || (field.requiredCreate && !editing),
                      )}
                      minLength={field.minLength}
                      maxLength={field.maxLength}
                      value={form[field.name]}
                      onChange={(event) =>
                        setForm({ ...form, [field.name]: event.target.value })
                      }
                    />
                  )}
                  {errors[field.name]?.[0] && (
                    <small className="field-error">
                      {errors[field.name][0]}
                    </small>
                  )}
                </label>
              ))}
              <div className="admin-form-actions">
                <button type="button" className="btn-light" onClick={closeForm}>
                  Batal
                </button>
                <button className="btn-lime" disabled={busy}>
                  {busy ? (
                    "Menyimpan..."
                  ) : (
                    <>
                      <Save size={15} /> Simpan
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </TataLetakAdmin>
  );
}

export default function ManajemenAkademik() {
  const { resource } = useParams();
  const config = resources[resource];
  if (!config) return <Navigate to="/admin/dashboard" replace />;
  return <ResourcePage key={resource} config={config} />;
}

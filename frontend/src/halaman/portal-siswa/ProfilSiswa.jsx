import React from "react";
import { GraduationCap, KeyRound, Mail, UserRound } from "lucide-react";
import { PortalLayout } from "../../komponen/portal/TataLetakPortal.jsx";
import { PageHeading } from "../../komponen/portal/KepalaHalamanPortal.jsx";
import {
  RequestState,
  useApiData,
} from "../../komponen/portal/StatusPermintaan.jsx";
import { useAuth } from "../../konteks/AuthContext.jsx";
import { api } from "../../layanan/layananAkademik.js";

export default function ProfilSiswa() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = React.useState(false);
  const [passwordOpen, setPasswordOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const loader = React.useCallback(async () => {
    const [student, report] = await Promise.all([
      api.studentProfile(user),
      api.report(),
    ]);
    return { student, report };
  }, [user]);
  const { data, loading, error: loadError, reload } = useApiData(loader);
  const [form, setForm] = React.useState({
    name: user.name || "",
    email: user.email || "",
  });
  const [password, setPassword] = React.useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: "",
  });

  async function saveProfile(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await api.updateProfile(form);
      updateUser(result.user);
      setEditing(false);
      setMessage(result.message || "Profil berhasil diperbarui.");
      reload();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function savePassword(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await api.changePassword(password);
      setPassword({
        current_password: "",
        new_password: "",
        new_password_confirmation: "",
      });
      setPasswordOpen(false);
      setMessage(result.message || "Kata sandi berhasil diubah.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <PortalLayout>
      <PageHeading
        crumb={[
          { label: "Dashboard", to: "/siswa/dashboard" },
          { label: "Profil Saya" },
        ]}
        title="Profil Saya"
        desc="Informasi akun dan data akademik yang tercatat di sistem sekolah."
        action={<span className="school-year">Akun Siswa</span>}
      />
      <RequestState loading={loading} error={loadError} onRetry={reload}>
        <div className="profile-sheet">
          <div className="profile-banner">
            <div className="avatar large">
              {user.name
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase()}
            </div>
            <div>
              <span className="grade-pill">● AKUN AKTIF</span>
              <h2>{data?.student?.nama || user.name}</h2>
              <p>SMK Negeri 1 Kemangkon</p>
              <div className="profile-tags">
                <span>
                  {data?.student?.kelas?.nama_kelas ||
                    data?.report?.siswa?.kelas ||
                    "Kelas belum ditentukan"}
                </span>
                <span>{user.username}</span>
              </div>
            </div>
            <div className="profile-actions">
              <button
                className="btn-light"
                type="button"
                onClick={() => {
                  setForm({ name: user.name || "", email: user.email || "" });
                  setEditing((value) => !value);
                }}
              >
                Ubah Profil
              </button>
              <button
                className="btn-light"
                type="button"
                onClick={() => {
                  setError("");
                  setPasswordOpen((value) => !value);
                }}
              >
                <KeyRound size={15} /> Ubah Kata Sandi
              </button>
            </div>
          </div>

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

          {editing && (
            <form className="profile-edit-form" onSubmit={saveProfile}>
              <label>
                Nama akun
                <input
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                />
              </label>
              <button className="btn-lime" disabled={busy}>
                {busy ? "Menyimpan..." : "Simpan perubahan"}
              </button>
            </form>
          )}

          {passwordOpen && (
            <form className="profile-edit-form" onSubmit={savePassword}>
              <label>
                Kata sandi saat ini
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password.current_password}
                  onChange={(event) =>
                    setPassword({
                      ...password,
                      current_password: event.target.value,
                    })
                  }
                />
              </label>
              <label>
                Kata sandi baru
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={password.new_password}
                  onChange={(event) =>
                    setPassword({
                      ...password,
                      new_password: event.target.value,
                    })
                  }
                />
              </label>
              <label>
                Ulangi kata sandi baru
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={password.new_password_confirmation}
                  onChange={(event) =>
                    setPassword({
                      ...password,
                      new_password_confirmation: event.target.value,
                    })
                  }
                />
              </label>
              <button className="btn-lime" disabled={busy}>
                {busy ? "Memproses..." : "Perbarui kata sandi"}
              </button>
            </form>
          )}

          <div className="profile-columns">
            <section>
              <h3>
                <UserRound size={17} /> IDENTITAS AKUN
              </h3>
              {[
                ["Nama siswa", data?.student?.nama || user.name],
                ["Username", user.username],
                ["Email", user.email || "Belum diisi"],
                [
                  "Jenis kelamin",
                  data?.student?.jenis_kelamin === "L"
                    ? "Laki-laki"
                    : data?.student?.jenis_kelamin === "P"
                      ? "Perempuan"
                      : "Belum dicatat",
                ],
                [
                  "Tanggal lahir",
                  data?.student?.tanggal_lahir || "Belum dicatat",
                ],
                ["Alamat", data?.student?.alamat || "Belum dicatat"],
              ].map(([label, value]) => (
                <div className="profile-row" key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </div>
              ))}
            </section>
            <section>
              <h3>
                <GraduationCap size={17} /> INFORMASI AKADEMIK
              </h3>
              {[
                ["Status akun", "Aktif"],
                [
                  "Kelas",
                  data?.student?.kelas?.nama_kelas ||
                    data?.report?.siswa?.kelas ||
                    "Belum ditentukan",
                ],
                [
                  "Tingkat",
                  data?.student?.kelas?.tingkat || "Belum ditentukan",
                ],
                ["Sekolah", "SMK Negeri 1 Kemangkon"],
                ["ID siswa", data?.student?.id_siswa || "Belum terhubung"],
              ].map(([label, value]) => (
                <div className="profile-row" key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </div>
              ))}
              <div className="profile-row">
                <span>
                  <Mail size={14} /> Kontak administrasi
                </span>
                <b>info@smkn1kemangkon.sch.id</b>
              </div>
            </section>
          </div>
          <small className="profile-note">
            Data identitas akademik dikelola melalui administrasi sekolah. Anda
            dapat memperbarui nama akun, email, dan kata sandi.
          </small>
        </div>
      </RequestState>
    </PortalLayout>
  );
}

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CircleHelp, GraduationCap } from "lucide-react";
import { ImageSlot, imageAssets } from "../../komponen/umum/SlotGambar.jsx";
import { useAuth } from "../../konteks/AuthContext.jsx";
import { roleHome } from "../../layanan/layananAkademik.js";

export default function LoginSiswa() {
  const [values, setValues] = React.useState({ username: "", password: "" });
  const [remember, setRemember] = React.useState(false);
  const [error, setError] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState({});
  const [busy, setBusy] = React.useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setFieldErrors({});
    try {
      const user = await signIn(values, remember);
      navigate(roleHome[user.role], { replace: true });
    } catch (err) {
      setError(err.message || "Login gagal. Silakan coba kembali.");
      setFieldErrors(err.errors || {});
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="login-screen">
      <Link to="/" className="login-back">
        ← <span>Kembali ke website</span>
      </Link>
      <div className="login-left">
        <div className="portal-brand login-brand">
          <span className="brand-mark">
            <GraduationCap />
          </span>
          <span>
            <b>
              SMK NEGERI 1<br />
              KEMANGKON
            </b>
            <small>PORTAL AKADEMIK</small>
          </span>
        </div>
        <span className="login-kicker">PORTAL AKADEMIK</span>
        <h1>
          MASA DEPAN
          <br />
          DIMULAI DARI
          <br />
          <em>SINI.</em>
        </h1>
        <p>
          Ruang digital untuk belajar, tumbuh, dan mewujudkan cita-cita bersama
          SMK Negeri 1 Kemangkon.
        </p>
        <span className="login-slogan">#TARUNA IT'S ME</span>
        <ImageSlot
          src={imageAssets.studentPortrait}
          alt="Siswa SMK Kemangkon"
          fallback="👩🏻‍🎓"
          className="login-photo-slot"
        />
      </div>
      <section className="login-card">
        <div className="login-card-heading">
          <span className="eyebrow">SELAMAT DATANG KEMBALI</span>
          <h2>Login Portal Akademik</h2>
          <p>Gunakan akun yang diberikan oleh administrasi sekolah.</p>
        </div>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={submit}>
          <label>
            Username
            <input
              autoComplete="username"
              aria-invalid={Boolean(fieldErrors.username)}
              value={values.username}
              onChange={(e) =>
                setValues({ ...values, username: e.target.value })
              }
              placeholder="Masukkan username kamu"
              required
            />
            {fieldErrors.username?.[0] && (
              <small className="field-error">{fieldErrors.username[0]}</small>
            )}
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(fieldErrors.password)}
              value={values.password}
              onChange={(e) =>
                setValues({ ...values, password: e.target.value })
              }
              placeholder="Masukkan password"
              required
            />
            {fieldErrors.password?.[0] && (
              <small className="field-error">{fieldErrors.password[0]}</small>
            )}
          </label>
          <div className="form-row">
            <label className="check-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />{" "}
              Ingat saya
            </label>
            <Link to="/pusat-bantuan">Bantuan akses akun</Link>
          </div>
          <button className="btn-lime login-submit" disabled={busy}>
            {busy ? "Memproses..." : "Masuk ke Portal"} <ArrowRight size={17} />
          </button>
        </form>
        <div className="login-help">
          <CircleHelp size={16} />
          <span>
            Butuh bantuan?{" "}
            <a href="mailto:info@smkn1kemangkon.sch.id">
              Hubungi admin sekolah
            </a>
          </span>
        </div>
        <small className="login-legal">
          Akses khusus bagi pengguna terdaftar SMK Negeri 1 Kemangkon.
        </small>
      </section>
      <div className="login-footer">
        © 2025 SMK Negeri 1 Kemangkon <span>Privasi · Bantuan</span>
      </div>
    </main>
  );
}

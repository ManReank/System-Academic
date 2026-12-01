import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut } from "lucide-react";
import { useAuth } from "../../konteks/AuthContext.jsx";

const links = [
  ["Dashboard", "/admin/dashboard"],
  ["Pengguna", "/admin/users"],
  ["Siswa", "/admin/siswa"],
  ["Guru", "/admin/guru"],
  ["Kelas", "/admin/kelas"],
  ["Mata Pelajaran", "/admin/mata-pelajaran"],
  ["Jadwal", "/admin/jadwal"],
  ["Nilai", "/admin/nilai"],
];

export default function TataLetakAdmin({ children }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  async function logout() {
    await signOut();
    navigate("/login", { replace: true });
  }
  return (
    <div className="admin-page">
      <header className="admin-topbar">
        <Link to="/admin/dashboard" className="admin-brand">
          <span className="brand-mark">
            <GraduationCap size={18} />
          </span>
          <b>
            SISTEM INFORMASI AKADEMIK<small>SMK NEGERI 1 KEMANGKON</small>
          </b>
        </Link>
        <nav className="admin-nav" aria-label="Navigasi administrasi">
          {links.map(([label, path]) => (
            <NavLink end={path === "/admin/dashboard"} key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-user">
          <span>{user?.name}</span>
          <button type="button" onClick={logout} aria-label="Keluar">
            <LogOut size={16} />
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <b>SMK NEGERI 1 KEMANGKON</b>
        <span>Sistem Informasi Akademik</span>
      </footer>
    </div>
  );
}

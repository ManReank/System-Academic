import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  School,
  Menu,
  Home,
  CalendarDays,
  ClipboardCheck,
  BookOpen,
  CircleUserRound,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "../../konteks/AuthContext.jsx";
import { roleHome } from "../../layanan/layananAkademik.js";

const studentLinks = [
  ["Dashboard", "/siswa/dashboard", Home],
  ["Profil Saya", "/siswa/profil", CircleUserRound],
  ["Nilai Akademik", "/siswa/nilai", BookOpen],
  ["Jadwal Pelajaran", "/siswa/jadwal", CalendarDays],
  ["Rapor Akademik", "/siswa/rapor", ClipboardCheck],
];
const teacherLinks = [
  ["Dashboard", "/guru/dashboard", Home],
  ["Jadwal Mengajar", "/guru/jadwal", CalendarDays],
  ["Input Nilai", "/guru/nilai", BookOpen],
];

function initials(name = "") {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "AK"
  );
}

export function PortalLayout({ children }) {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const isTeacher = user?.role === "guru";
  const links = isTeacher ? teacherLinks : studentLinks;
  const home = roleHome[user?.role] || "/login";
  const roleLabel = isTeacher ? "Guru" : "Siswa";

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  return (
    <div className="portal-shell">
      <header className="portal-top">
        <Link to={home} className="portal-brand">
          <span className="brand-mark">
            <School size={18} />
          </span>
          <span>
            <b>SMK N 1 KEMANGKON</b>
            <small>SISTEM INFORMASI AKADEMIK</small>
          </span>
        </Link>
        <div className="top-right">
          <span className="school-year">Portal {roleLabel}</span>
          <div className="user-menu">
            <span className="avatar mini">{initials(user?.name)}</span>
            <span>
              {user?.name}
              <small>{user?.username}</small>
            </span>
          </div>
          <button
            className="mobile-menu on-dark"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="portal-body">
        <aside className={`portal-sidebar ${open ? "show" : ""}`}>
          <div className="side-user">
            <div className="avatar">AN</div>
            <div>
              <b>{user?.name}</b>
              <small>{user?.username} · {roleLabel}</small>
            </div>
          </div>
          <span className="side-caption">MENU UTAMA</span>
          {links.map(([label, to, Icon]) => (
            <NavLink
              end
              to={to}
              key={to}
              className={({ isActive }) =>
                `side-link ${isActive ? "active" : ""}`
              }
              onClick={() => setOpen(false)}
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
          <div className="side-bottom">
            <Link to="/" className="side-link">
              <School size={17} />
              Website Sekolah
            </Link>
            <button className="side-link logout" onClick={handleSignOut}>
              <LogOut size={17} />
              Keluar
            </button>
          </div>
        </aside>
        <main className="portal-main">{children}</main>
      </div>
    </div>
  );
}

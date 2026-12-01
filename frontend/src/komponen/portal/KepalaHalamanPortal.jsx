import { Breadcrumb } from "../../komponen/umum/JejakNavigasi.jsx";
import { useAuth } from "../../konteks/AuthContext.jsx";

export function PageHeading({ crumb, title, desc, action }) {
  const { user } = useAuth();
  return (
    <>
      <Breadcrumb items={crumb} />
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            PORTAL {user?.role === "guru" ? "GURU" : "SISWA"} ·{" "}
            {crumb.at(-1).label.toUpperCase()}
          </span>
          <h1>{title}</h1>
          {desc && <p>{desc}</p>}
        </div>
        {action}
      </div>
    </>
  );
}

export function StatCard({ label, value, meta, icon: Icon, accent = "green" }) {
  return (
    <div className="stat-card">
      <span className={`stat-icon ${accent}`}>
        <Icon size={18} />
      </span>
      <small>{label}</small>
      <b>{value}</b>
      <span className="stat-meta">{meta}</span>
    </div>
  );
}

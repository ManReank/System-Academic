import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Beranda from "./halaman/umum/Beranda.jsx";
import ProfilSekolah from "./halaman/umum/ProfilSekolah.jsx";
import SejarahSekolah from "./halaman/umum/SejarahSekolah.jsx";
import VisiMisi from "./halaman/umum/VisiMisi.jsx";
import StrukturOrganisasi from "./halaman/umum/StrukturOrganisasi.jsx";
import Jurusan from "./halaman/umum/Jurusan.jsx";
import PrestasiSekolah from "./halaman/umum/PrestasiSekolah.jsx";
import Aktivitas from "./halaman/umum/Aktivitas.jsx";
import DaftarBerita from "./halaman/umum/DaftarBerita.jsx";
import DetailBerita from "./halaman/umum/DetailBerita.jsx";
import Ppdb from "./halaman/umum/Ppdb.jsx";
import InformasiLayanan from "./halaman/umum/InformasiLayanan.jsx";
import LoginSiswa from "./halaman/portal-siswa/LoginSiswa.jsx";
import DashboardSiswa from "./halaman/portal-siswa/DashboardSiswa.jsx";
import ProfilSiswa from "./halaman/portal-siswa/ProfilSiswa.jsx";
import NilaiSiswa from "./halaman/portal-siswa/NilaiSiswa.jsx";
import JadwalSiswa from "./halaman/portal-siswa/JadwalSiswa.jsx";
import DashboardAdmin from "./halaman/admin/DashboardAdmin.jsx";
import DashboardGuru from "./halaman/portal-guru/DashboardGuru.jsx";
import NilaiGuru from "./halaman/portal-guru/NilaiGuru.jsx";
import JadwalGuru from "./halaman/portal-guru/JadwalGuru.jsx";
import RaporSiswa from "./halaman/portal-siswa/RaporSiswa.jsx";
import ManajemenAkademik from "./halaman/admin/ManajemenAkademik.jsx";
import {
  AuthProvider,
  GuestRoute,
  ProtectedRoute,
} from "./konteks/AuthContext.jsx";
import "./gaya/utama.css";
import "./gaya/halamanRinci.css";

function PeruteanAplikasi() {
  const location = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <Routes>
      <Route path="/" element={<Beranda />} />
      <Route path="/profil" element={<ProfilSekolah />} />
      <Route path="/sejarah" element={<SejarahSekolah />} />
      <Route path="/visi-misi" element={<VisiMisi />} />
      <Route path="/struktur" element={<StrukturOrganisasi />} />
      <Route path="/jurusan" element={<Jurusan />} />
      <Route path="/prestasi" element={<PrestasiSekolah />} />
      <Route path="/aktivitas" element={<Aktivitas />} />
      <Route path="/berita" element={<DaftarBerita />} />
      <Route path="/berita/:id" element={<DetailBerita />} />
      <Route path="/ppdb" element={<Ppdb />} />
      <Route
        path="/kebijakan-privasi"
        element={<InformasiLayanan jenis="privasi" />}
      />
      <Route
        path="/syarat-ketentuan"
        element={<InformasiLayanan jenis="ketentuan" />}
      />
      <Route
        path="/pusat-bantuan"
        element={<InformasiLayanan jenis="bantuan" />}
      />
      <Route
        path="/login"
        element={
          <GuestRoute>
            <LoginSiswa />
          </GuestRoute>
        }
      />
      <Route
        path="/siswa"
        element={<Navigate to="/siswa/dashboard" replace />}
      />
      <Route
        path="/siswa/dashboard"
        element={
          <ProtectedRoute roles={["siswa"]}>
            <DashboardSiswa />
          </ProtectedRoute>
        }
      />
      <Route
        path="/siswa/profil"
        element={
          <ProtectedRoute roles={["siswa"]}>
            <ProfilSiswa />
          </ProtectedRoute>
        }
      />
      <Route
        path="/siswa/nilai"
        element={
          <ProtectedRoute roles={["siswa"]}>
            <NilaiSiswa />
          </ProtectedRoute>
        }
      />
      <Route
        path="/siswa/jadwal"
        element={
          <ProtectedRoute roles={["siswa"]}>
            <JadwalSiswa />
          </ProtectedRoute>
        }
      />
      <Route
        path="/siswa/rapor"
        element={
          <ProtectedRoute roles={["siswa"]}>
            <RaporSiswa />
          </ProtectedRoute>
        }
      />
      <Route
        path="/siswa/pengumuman"
        element={<Navigate to="/siswa/dashboard" replace />}
      />
      <Route
        path="/siswa/presensi"
        element={<Navigate to="/siswa/dashboard" replace />}
      />
      <Route
        path="/siswa/tugas"
        element={<Navigate to="/siswa/dashboard" replace />}
      />
      <Route path="/guru" element={<Navigate to="/guru/dashboard" replace />} />
      <Route
        path="/guru/dashboard"
        element={
          <ProtectedRoute roles={["guru"]}>
            <DashboardGuru />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guru/jadwal"
        element={
          <ProtectedRoute roles={["guru"]}>
            <JadwalGuru />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guru/nilai"
        element={
          <ProtectedRoute roles={["guru"]}>
            <NilaiGuru />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={<Navigate to="/admin/dashboard" replace />}
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute roles={["admin"]}>
            <DashboardAdmin />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/:resource"
        element={
          <ProtectedRoute roles={["admin"]}>
            <ManajemenAkademik />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function Aplikasi() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PeruteanAplikasi />
      </AuthProvider>
    </BrowserRouter>
  );
}

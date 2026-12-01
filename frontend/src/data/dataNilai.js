export const grades = [
  ["Pemrograman Web & Jaringan", "Agus Tiyono, S.T.", 92, 88, 96],
  ["Keamanan Jaringan & Siber", "Bambang Susanto, S.Kom.", 88, 91, 90],
  ["Matematika Terapan & Logika Biner", "Dewi Ratna, S.Kom.", 84, 82, 90],
  ["Dasar Dasar Teknik Jaringan Komputer", "Ayu Fitriani, S.Pd.", 90, 93, 88],
  ["Administrasi Infrastruktur Jaringan", "Dwi Hartono, M.Kom.", 86, 88, 91],
  ["Bahasa Indonesia", "Sri Mulyani, S.Pd.", 91, 87, 89],
  ["Pendidikan Pancasila", "Rina Setiawati, S.Pd.", 95, 92, 94],
  ["Produk Kreatif & Kewirausahaan", "Budi Santoso, S.Pd.", 88, 90, 92],
].map(([subject, teacher, task, mid, final], i) => ({
  id: i + 1,
  subject,
  teacher,
  task,
  mid,
  final,
  score: Math.round(task * 0.3 + mid * 0.3 + final * 0.4),
  grade: i === 2 ? "B+" : "A",
}));

export const attendance = Array.from({ length: 12 }, (_, i) => ({
  date: `${String(18 - i).padStart(2, "0")} Nov 2024`,
  day: ["Senin", "Jumat", "Kamis", "Rabu", "Selasa"][i % 5],
  time: `06:${String(38 + (i % 20)).padStart(2, "0")}`,
  method:
    i % 3 === 0
      ? "RFID Tap Gate Taruna"
      : i % 3 === 1
        ? "Fingerprint Lab Cisco"
        : "QR Code Sekolah",
  status: i === 5 ? "Sakit" : i === 8 ? "Izin" : "Hadir",
  note: [
    "Apel Taruna & Pembiasaan Disiplin",
    "Praktik Jaringan & Pembelajaran Disiplin",
    "Materi Workshop Keamanan Siber",
  ][i % 3],
}));

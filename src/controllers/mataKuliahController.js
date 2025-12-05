import db from "../config/db.js";

// (opsional) tetap simpan siapa yang membuat matkul
export const createMataKuliah = (req, res) => {
  const { nama_matakuliah, kode_matakuliah } = req.body;
  const mahasiswa_id = req.mahasiswa.id;

  const sql = "INSERT INTO mata_kuliah (nama_matakuliah, kode_matakuliah, mahasiswa_id) VALUES (?, ?, ?)";

  db.query(sql, [nama_matakuliah, kode_matakuliah, mahasiswa_id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Gagal menyimpan mata kuliah", error: err });
    }
    res.status(201).json({ message: "Mata kuliah berhasil dibuat!", id: result.insertId });
  });
};

// === GLOBAL: semua user lihat daftar yang sama ===
export const getAllMataKuliah = (req, res) => {
  const sql = "SELECT matakuliah_id, nama_matakuliah, kode_matakuliah FROM mata_kuliah ORDER BY nama_matakuliah";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Gagal mengambil mata kuliah", error: err });
    }
    res.json(results);
  });
};

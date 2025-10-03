const { Berita } = require('../models');

exports.getAllBerita = async (req, res) => {
  const berita = await Berita.findAll();
  res.json(berita);
};

exports.getBeritaById = async (req, res) => {
  try {
    const { id } = req.params;
    const berita = await Berita.findByPk(id);
    if (!berita) return res.status(404).json({ message: 'Berita tidak ditemukan' });
    res.json(berita);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil berita', error: err.message });
  }
};

exports.tambahBerita = async (req, res) => {
  try {
    console.log('DEBUG tambahBerita req.body:', req.body);
    console.log('DEBUG tambahBerita req.file:', req.file);

    const { judul, isi, kategori: kategoriRaw, jurusan: jurusanRaw, tanggal, penulis } = req.body;

    // kategori may be sent as JSON string (array) or plain string
    let kategori = kategoriRaw || null;
    if (kategori) {
      try {
        const parsed = JSON.parse(kategori);
        if (Array.isArray(parsed)) kategori = parsed.join(", ");
        else kategori = String(parsed);
      } catch (e) {
        kategori = String(kategori);
      }
    }

    // jurusan may be sent as JSON string (array) or plain string (optional)
    let jurusan = jurusanRaw || null;
    if (jurusan) {
      try {
        const parsedJ = JSON.parse(jurusan);
        if (Array.isArray(parsedJ)) jurusan = parsedJ.join(", ");
        else jurusan = String(parsedJ);
      } catch (e) {
        jurusan = String(jurusan);
      }
    }

    const gambar = req.file ? req.file.filename : null;

    // jangan paksa gambar wajib — agar gagal simpan tidak terjadi jika upload gagal
    if (!judul || !isi || !kategori || !tanggal || !penulis) {
      return res.status(400).json({ message: "Isi semua field!" });
    }

    const berita = await Berita.create({
      judul,
      isi,
      gambar,
      kategori,
      jurusan, // save jurusan
      tanggal,
      penulis
    });
    res.status(201).json({ message: "Berita berhasil ditambah!", berita });
  } catch (err) {
    res.status(500).json({ message: "Gagal menambah berita", error: err.message });
  }
};

exports.updateBerita = async (req, res) => {
  try {
    const { id } = req.params;
    const berita = await Berita.findByPk(id);
    if (!berita) return res.status(404).json({ message: 'Berita tidak ditemukan' });

    const { judul, isi, kategori: kategoriRaw, jurusan: jurusanRaw, tanggal, penulis } = req.body;

    let kategori = kategoriRaw || null;
    if (kategori) {
      try {
        const parsed = JSON.parse(kategori);
        if (Array.isArray(parsed)) kategori = parsed.join(", ");
        else kategori = String(parsed);
      } catch (e) {
        kategori = String(kategori);
      }
    }

    let jurusan = jurusanRaw || null;
    if (jurusan) {
      try {
        const parsedJ = JSON.parse(jurusan);
        if (Array.isArray(parsedJ)) jurusan = parsedJ.join(", ");
        else jurusan = String(parsedJ);
      } catch (e) {
        jurusan = String(jurusan);
      }
    }

    const gambar = req.file ? req.file.filename : berita.gambar;

    await berita.update({ judul, isi, kategori, jurusan, tanggal, penulis, gambar });
    res.json({ message: 'Berita berhasil diupdate', berita });
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengupdate berita', error: err.message });
  }
};

exports.deleteBerita = async (req, res) => {
  try {
    const { id } = req.params;
    const berita = await Berita.findByPk(id);
    if (!berita) return res.status(404).json({ message: 'Berita tidak ditemukan' });
    await berita.destroy();
    res.json({ message: 'Berita berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus berita', error: err.message });
  }
};
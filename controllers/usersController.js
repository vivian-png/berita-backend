const { User } = require('../models');
const bcrypt = require('bcrypt');

exports.createUser = async (req, res) => {
  const { nama, email, password } = req.body;
  if (!nama || !email || !password) return res.status(400).json({ message: 'nama, email, dan password wajib diisi' });
  try {
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: 'Email sudah terdaftar' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ nama, email, password: hash });
    return res.status(201).json({ id: user.id, nama: user.nama, email: user.email });
  } catch (err) {
    return res.status(500).json({ message: 'Gagal membuat user', error: err.message });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['id', 'nama', 'email'] });
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: 'Gagal mengambil daftar users', error: err.message });
  }
};

exports.updatePassword = async (req, res) => {
  const { id } = req.params;
  const { password } = req.body;
  if (!password) return res.status(400).json({ message: 'password wajib diisi' });
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
    const hash = await bcrypt.hash(password, 10);
    user.password = hash;
    await user.save();
    return res.json({ message: 'Password diperbarui' });
  } catch (err) {
    return res.status(500).json({ message: 'Gagal memperbarui password', error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { nama, email } = req.body;
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
    user.nama = nama || user.nama;
    user.email = email || user.email;
    await user.save();
    return res.json({ id: user.id, nama: user.nama, email: user.email });
  } catch (err) {
    return res.status(500).json({ message: 'Gagal memperbarui user', error: err.message });
  }
};

// DEBUG: return raw user record (including password hash) -- remove in production
exports.getUserRaw = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
    return res.json({ id: user.id, nama: user.nama, email: user.email, password: user.password });
  } catch (err) {
    return res.status(500).json({ message: 'Gagal mengambil user', error: err.message });
  }
};

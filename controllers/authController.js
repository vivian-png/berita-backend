const { User } = require('../models');
const bcrypt = require('bcrypt');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Email tidak ditemukan" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Password salah" });

  // Determine role: prefer stored user.role, fallback to admin email check (admin1@gmail.com), otherwise 'reporter'
  const role = user.role || (user.email === 'admin1@gmail.com' ? 'admin' : 'reporter');
    res.json({ message: "Login berhasil", user: { id: user.id, email: user.email, nama: user.nama, role } });
  } catch (err) {
    res.status(500).json({ message: "Login gagal", error: err.message });
  }
};
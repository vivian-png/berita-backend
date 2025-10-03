const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
// tambahkan ini untuk serve file upload agar frontend bisa mengakses gambar
app.use('/uploads', express.static('uploads'));

const beritaRoute = require('./routes/beritaRoute');
app.use('/api/berita', beritaRoute);

const authRoute = require('./routes/authRoute');
app.use('/api/auth', authRoute);

// users management (Admin)
const usersRoute = require('./routes/usersRoute');
app.use('/api/users', usersRoute);

app.get('/', (req, res) => {
  res.send('Backend Express Berjalan!');
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
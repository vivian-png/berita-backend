const express = require('express');
const router = express.Router();
const beritaController = require('../controllers/beritaController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// Note: controller accepts additional fields from the form (including `jurusan`)
// because multer places text fields on req.body. No extra parsing is required here.
router.post('/tambah', upload.single('gambar'), beritaController.tambahBerita);
router.get('/', beritaController.getAllBerita);
router.get('/:id', beritaController.getBeritaById);
router.put('/:id', upload.single('gambar'), beritaController.updateBerita);
router.delete('/:id', beritaController.deleteBerita);

module.exports = router;
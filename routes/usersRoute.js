const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

router.post('/', usersController.createUser);
router.get('/', usersController.listUsers);
router.put('/:id', usersController.updateUser);
router.patch('/:id/password', usersController.updatePassword);
router.get('/:id/raw', usersController.getUserRaw);

module.exports = router;

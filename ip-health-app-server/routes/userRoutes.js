const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { auth } = require('../middlewares/auth');

router.get('/profile', auth, UserController.getProfile);
router.put('/profile', auth, UserController.updateProfile);
router.put('/password', auth, UserController.updatePassword);

module.exports = router;
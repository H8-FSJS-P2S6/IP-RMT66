const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const passport = require('../middlewares/passport');

router.post('/login', AuthController.login);
router.post('/register', AuthController.register);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  AuthController.googleLogin
);

module.exports = router;
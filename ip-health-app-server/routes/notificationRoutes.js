const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/notificationController');
const { auth } = require('../middlewares/auth');

router.get('/', auth, NotificationController.getMyNotifications);
router.put('/:id/read', auth, NotificationController.markAsRead);

module.exports = router;
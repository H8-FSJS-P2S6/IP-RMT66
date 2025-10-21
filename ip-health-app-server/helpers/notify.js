const { Notification } = require('../models');

async function createNotification(UserId, message) {
  try {
    await Notification.create({
      UserId,
      message,
      isRead: false
    });
  } catch (err) {
    console.error("Notification error:", err.message);
  }
}

module.exports = { createNotification };
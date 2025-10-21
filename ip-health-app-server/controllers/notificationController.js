const { Notification } = require('../models');

class NotificationController {
  static async getMyNotifications(req, res, next) {
    try {
      const notifications = await Notification.findAll({
        where: { UserId: req.user.id },
        order: [['createdAt', 'DESC']]
      });
      res.json(notifications);
    } catch (err) {
      next(err);
    }
  }

  static async markAsRead(req, res, next) {
    try {
      const { id } = req.params;
      const notif = await Notification.findByPk(id);
      if (!notif || notif.UserId !== req.user.id) {
        throw { status: 404, message: "Notification not found" };
      }
      notif.isRead = true;
      await notif.save();
      res.json({ message: "Notification marked as read" });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = NotificationController;
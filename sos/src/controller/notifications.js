import Notification from "../database/models/notification.js";

// Admin: get all notifications
export const getAllNotifications = async (req, res) => {
    try {
        const notifications = await Notification.findAll();
        if (!notifications.length)
            return res.status(404).json({ message: "No notifications found" });
        res.status(200).json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Any user: get their own notifications
export const getMyNotifications = async (req, res) => {
    try {
        const notifications = await Notification.findAll({ where: { userId: req.user.id } });
        if (!notifications.length)
            return res.status(404).json({ message: "No notifications found" });
        res.status(200).json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Any user: get single notification (own only, admin unrestricted)
export const getSingleNotification = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);
        if (!notification)
            return res.status(404).json({ message: "Notification not found" });
        if (req.user.role !== "admin" && notification.userId !== req.user.id)
            return res.status(403).json({ message: "Forbidden" });
        res.status(200).json(notification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin: create notification manually
export const createNotification = async (req, res) => {
    try {
        const newNotification = await Notification.create(req.body);
        res.status(201).json(newNotification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Any user: mark their own notification as read
export const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);
        if (!notification)
            return res.status(404).json({ message: "Notification not found" });
        if (req.user.role !== "admin" && notification.userId !== req.user.id)
            return res.status(403).json({ message: "Forbidden" });
        await notification.update({ isRead: true });
        res.status(200).json(notification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin: delete notification
export const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);
        if (!notification)
            return res.status(404).json({ message: "Notification not found" });
        await notification.destroy();
        res.status(200).json({ message: "Notification deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

import express from "express";
import protect, { authorizeRoles } from "../middleware/auth.js";
import {
    getAllNotifications,
    getMyNotifications,
    getSingleNotification,
    createNotification,
    markAsRead,
    deleteNotification,
} from "../controller/notifications.js";

const router = express.Router();

// Admin
router.get("/api/notifications", protect, authorizeRoles("admin"), getAllNotifications);
router.post("/api/notifications", protect, authorizeRoles("admin"), createNotification);
router.delete("/api/notifications/:id", protect, authorizeRoles("admin"), deleteNotification);

// Any authenticated user
router.get("/api/notifications/my", protect, getMyNotifications);
router.get("/api/notifications/:id", protect, getSingleNotification);
router.patch("/api/notifications/:id/read", protect, markAsRead);

export default router;

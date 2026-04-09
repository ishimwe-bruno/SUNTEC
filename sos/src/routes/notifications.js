import express from 'express';
import { getAllNotifications, getSingleNotification, createNotification, markAsRead, deleteNotification } from '../controller/notifications.js';

const router = express.Router();

router.get('/api/getAllNotifications', getAllNotifications);
router.get('/api/getSingleNotification/:id', getSingleNotification);
router.post('/api/createNotification', createNotification);
router.patch('/api/markAsRead/:id', markAsRead);
router.delete('/api/deleteNotification/:id', deleteNotification);

export default router;

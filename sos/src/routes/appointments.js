import express from 'express';
import { getAllAppointments, getSingleAppointment, createAppointment, updateAppointment, deleteAppointment } from '../controller/appointments.js';

const router = express.Router();

router.get('/api/getAllAppointments', getAllAppointments);
router.get('/api/getSingleAppointment/:id', getSingleAppointment);
router.post('/api/createAppointment', createAppointment);
router.put('/api/updateAppointment/:id', updateAppointment);
router.delete('/api/deleteAppointment/:id', deleteAppointment);

export default router;

import express from 'express';
import { getAllAvailabilities, getSingleAvailability, createAvailability, updateAvailability, deleteAvailability } from '../controller/doctorAvailability.js';

const router = express.Router();

router.get('/api/getAllAvailabilities', getAllAvailabilities);
router.get('/api/getSingleAvailability/:id', getSingleAvailability);
router.post('/api/createAvailability', createAvailability);
router.put('/api/updateAvailability/:id', updateAvailability);
router.delete('/api/deleteAvailability/:id', deleteAvailability);

export default router;

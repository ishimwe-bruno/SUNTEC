import express from "express";
import protect, { authorizeRoles } from "../middleware/auth.js";
import {
    getAllAppointments,
    getMyAppointmentsAsDoctor,
    getMyAppointmentsAsPatient,
    getSingleAppointment,
    bookAppointment,
    cancelAppointment,
    updateAppointment,
    deleteAppointment,
} from "../controller/appointments.js";

const router = express.Router();

// Admin
router.get("/api/appointments", protect, authorizeRoles("admin"), getAllAppointments);
router.put("/api/appointments/:id", protect, authorizeRoles("admin"), updateAppointment);
router.delete("/api/appointments/:id", protect, authorizeRoles("admin"), deleteAppointment);

// Doctor
router.get("/api/appointments/my/doctor", protect, authorizeRoles("doctor"), getMyAppointmentsAsDoctor);
router.patch("/api/appointments/:id/cancel", protect, authorizeRoles("doctor"), cancelAppointment);

// Patient
router.get("/api/appointments/my/patient", protect, authorizeRoles("patient"), getMyAppointmentsAsPatient);
router.post("/api/appointments", protect, authorizeRoles("patient"), bookAppointment);

// Shared (admin, doctor, patient — ownership checked inside)
router.get("/api/appointments/:id", protect, getSingleAppointment);

export default router;

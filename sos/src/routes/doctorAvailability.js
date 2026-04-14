import express from "express";
import protect, { authorizeRoles } from "../middleware/auth.js";
import {
    getAllAvailabilities,
    getMyAvailabilities,
    getSingleAvailability,
    createAvailability,
    updateAvailability,
    deleteAvailability,
} from "../controller/doctorAvailability.js";

const router = express.Router();

// Admin or any authenticated: view all
router.get("/api/availabilities", protect, getAllAvailabilities);
router.get("/api/availabilities/:id", protect, getSingleAvailability);

// Doctor: manage their own
router.get("/api/availabilities/my", protect, authorizeRoles("doctor"), getMyAvailabilities);
router.post("/api/availabilities", protect, authorizeRoles("doctor"), createAvailability);
router.put("/api/availabilities/:id", protect, authorizeRoles("doctor", "admin"), updateAvailability);
router.delete("/api/availabilities/:id", protect, authorizeRoles("doctor", "admin"), deleteAvailability);

export default router;

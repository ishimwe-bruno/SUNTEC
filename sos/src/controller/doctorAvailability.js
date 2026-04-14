import DoctorAvailability from "../database/models/doctorAvaibility.js";

// Admin or any authenticated: get all availabilities
export const getAllAvailabilities = async (req, res) => {
    try {
        const availabilities = await DoctorAvailability.findAll();
        if (!availabilities.length)
            return res.status(404).json({ message: "No availabilities found" });
        res.status(200).json(availabilities);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor: get their own availabilities
export const getMyAvailabilities = async (req, res) => {
    try {
        const availabilities = await DoctorAvailability.findAll({ where: { doctorId: req.user.id } });
        if (!availabilities.length)
            return res.status(404).json({ message: "No availabilities found" });
        res.status(200).json(availabilities);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Any authenticated: get single availability
export const getSingleAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability)
            return res.status(404).json({ message: "Availability not found" });
        res.status(200).json(availability);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor: create their own availability
export const createAvailability = async (req, res) => {
    try {
        const newAvailability = await DoctorAvailability.create({
            ...req.body,
            doctorId: req.user.id,
        });
        res.status(201).json(newAvailability);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor or admin: update availability
export const updateAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability)
            return res.status(404).json({ message: "Availability not found" });
        if (req.user.role !== "admin" && availability.doctorId !== req.user.id)
            return res.status(403).json({ message: "Forbidden" });
        await availability.update(req.body);
        res.status(200).json(availability);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor or admin: delete availability
export const deleteAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability)
            return res.status(404).json({ message: "Availability not found" });
        if (req.user.role !== "admin" && availability.doctorId !== req.user.id)
            return res.status(403).json({ message: "Forbidden" });
        await availability.destroy();
        res.status(200).json({ message: "Availability deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

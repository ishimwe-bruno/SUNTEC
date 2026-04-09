import DoctorAvailability from "../database/models/doctorAvaibility.js";

// Get all availabilities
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

// Get single availability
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

// Create availability
export const createAvailability = async (req, res) => {
    try {
        const newAvailability = await DoctorAvailability.create(req.body);
        res.status(201).json(newAvailability);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update availability
export const updateAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability)
            return res.status(404).json({ message: "Availability not found" });
        await availability.update(req.body);
        res.status(200).json(availability);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete availability
export const deleteAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability)
            return res.status(404).json({ message: "Availability not found" });
        await availability.destroy();
        res.status(200).json({ message: "Availability deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

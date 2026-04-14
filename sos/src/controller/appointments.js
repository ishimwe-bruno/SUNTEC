import Appointment from "../database/models/appointment.js";
import Notification from "../database/models/notification.js";
import User from "../database/models/users.js";

// helper to create a notification
const notify = (userId, title, message) =>
    Notification.create({ userId, title, message });

// Admin: get all appointments
export const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll();
        if (!appointments.length)
            return res.status(404).json({ message: "No appointments found" });
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor: get appointments assigned to them
export const getMyAppointmentsAsDoctor = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({ where: { doctorId: req.user.id } });
        if (!appointments.length)
            return res.status(404).json({ message: "No appointments found" });
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Patient: get their own appointments
export const getMyAppointmentsAsPatient = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({ where: { patientId: req.user.id } });
        if (!appointments.length)
            return res.status(404).json({ message: "No appointments found" });
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin / Doctor / Patient: get single appointment
export const getSingleAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment)
            return res.status(404).json({ message: "Appointment not found" });

        const { role, id } = req.user;
        if (role === "patient" && appointment.patientId !== id)
            return res.status(403).json({ message: "Forbidden" });
        if (role === "doctor" && appointment.doctorId !== id)
            return res.status(403).json({ message: "Forbidden" });

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Patient: book an appointment → notify doctor
export const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time, notes } = req.body;

        const doctor = await User.findOne({ where: { id: doctorId, role: "doctor" } });
        if (!doctor)
            return res.status(404).json({ message: "Doctor not found" });

        const appointment = await Appointment.create({
            patientId: req.user.id,
            doctorId,
            date,
            time,
            notes,
        });

        const patient = await User.findByPk(req.user.id);
        await notify(
            doctorId,
            "New Appointment Request",
            `Patient ${patient.fullName} has booked an appointment on ${date} at ${time}.`
        );

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor: cancel appointment with reason → notify patient
export const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment)
            return res.status(404).json({ message: "Appointment not found" });

        if (appointment.doctorId !== req.user.id)
            return res.status(403).json({ message: "Forbidden: not your appointment" });

        if (appointment.status === "cancelled")
            return res.status(400).json({ message: "Appointment is already cancelled" });

        const { reason } = req.body;
        if (!reason)
            return res.status(400).json({ message: "Cancellation reason is required" });

        await appointment.update({ status: "cancelled", cancellationReason: reason });

        const doctor = await User.findByPk(req.user.id);
        await notify(
            appointment.patientId,
            "Appointment Cancelled",
            `Dr. ${doctor.fullName} cancelled your appointment on ${appointment.date} at ${appointment.time}. Reason: ${reason}`
        );

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin: update any appointment
export const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment)
            return res.status(404).json({ message: "Appointment not found" });
        await appointment.update(req.body);
        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin: delete appointment
export const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment)
            return res.status(404).json({ message: "Appointment not found" });
        await appointment.destroy();
        res.status(200).json({ message: "Appointment deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

import sequelize from "../../config/db.js";
import User from "./users.js";
import Appointment from "./appointment.js";
import DoctorAvailability from "./doctorAvaibility.js";
import Notification from "./notification.js";

const db = {
    sequelize,
    User,
    Appointment,
    DoctorAvailability,
    Notification
};

export default db;

import sequelize from "../../config/db.js";
import DoctorAvailability from "../models/doctorAvaibility.js";

export const createDoctorAvailabilityTable = async () => {
    await sequelize.authenticate();
    await DoctorAvailability.sync({ alter: true, logging: false });
    console.log("Doctor availabilities table created successfully🔥🔥🔥🔥🔥🔥");
}
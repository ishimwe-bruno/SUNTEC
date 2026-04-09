import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import express from "express";
import sequelize from "./sos/src/config/db.js";
import "./sos/src/database/index.js";
import authRouter from "./sos/src/routes/auth.js";
import userRouter from "./sos/src/routes/users.js";
import appointmentRouter from "./sos/src/routes/appointments.js";
import doctorAvailabilityRouter from "./sos/src/routes/doctorAvailability.js";
import notificationRouter from "./sos/src/routes/notifications.js";
import { seedUsers } from "./sos/src/database/seeds/users.js";
import { seedAppointments } from "./sos/src/database/seeds/appointment.js";
import { seedDoctorAvailability } from "./sos/src/database/seeds/doctorAvailability.js";
import { seedNotifications } from "./sos/src/database/seeds/notification.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => {
    console.log("Database connected...");
    return sequelize.sync();
  })
  .then(() => {
    app.use(authRouter);
    app.use(userRouter);
    app.use(appointmentRouter);
    app.use(doctorAvailabilityRouter);
    app.use(notificationRouter);
    app.listen(PORT, async () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log("Your database is running🔥🔥🔥🔥🔥🔥");
      const ids = await seedUsers();
      if (ids) {
        await seedDoctorAvailability(ids.doctorId);
        await seedAppointments(ids.patientId, ids.doctorId);
        await seedNotifications(ids.patientId, ids.doctorId);
      }
    });
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
    process.exit(1);
  });

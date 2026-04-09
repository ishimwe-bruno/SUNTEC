import DoctorAvailability from "../models/doctorAvaibility.js";

export const seedDoctorAvailability = async (doctorId) => {
    try {
        const availabilities = [
            { doctorId, date: '2024-04-15', startTime: '08:00:00', endTime: '17:00:00', isAvailable: true },
            { doctorId, date: '2024-04-16', startTime: '09:00:00', endTime: '16:00:00', isAvailable: true },
            { doctorId, date: '2024-04-17', startTime: '08:30:00', endTime: '15:30:00', isAvailable: false },
            { doctorId, date: '2024-04-18', startTime: '10:00:00', endTime: '18:00:00', isAvailable: true }
        ];

        await DoctorAvailability.bulkCreate(availabilities, { ignoreDuplicates: true });
        console.log('Doctor availability seeded successfully');
    } catch (error) {
        console.error('Error seeding doctor availability:', error);
    }
};
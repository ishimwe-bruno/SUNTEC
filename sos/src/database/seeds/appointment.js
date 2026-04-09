import Appointment from "../models/appointment.js";

export const seedAppointments = async (patientId, doctorId) => {
    try {
        const appointments = [
            {
                patientId,
                doctorId,
                date: '2024-04-15',
                time: '10:00:00',
                status: 'scheduled',
                notes: 'Regular checkup'
            },
            {
                patientId,
                doctorId,
                date: '2024-04-20',
                time: '14:30:00',
                status: 'scheduled',
                notes: 'Follow-up consultation'
            },
            {
                patientId,
                doctorId,
                date: '2024-04-18',
                time: '09:00:00',
                status: 'completed',
                notes: 'Initial consultation'
            }
        ];

        await Appointment.bulkCreate(appointments, { ignoreDuplicates: true });
        console.log('Appointments seeded successfully');
    } catch (error) {
        console.error('Error seeding appointments:', error);
    }
};
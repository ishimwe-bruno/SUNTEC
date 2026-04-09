import Notification from "../models/notification.js";

export const seedNotifications = async (patientId, doctorId) => {
    try {
        const notifications = [
            {
                title: 'Appointment Reminder',
                message: 'You have an appointment scheduled for tomorrow at 10:00 AM with Dr. John Doe.',
                userId: patientId,
                isRead: false
            },
            {
                title: 'Appointment Confirmed',
                message: 'Your appointment on April 20th at 2:30 PM has been confirmed.',
                userId: patientId,
                isRead: true
            },
            {
                title: 'System Update',
                message: 'Welcome to the new Santec healthcare platform. Your account has been successfully set up.',
                userId: doctorId,
                isRead: true
            }
        ];

        await Notification.bulkCreate(notifications, { ignoreDuplicates: true });
        console.log('Notifications seeded successfully');
    } catch (error) {
        console.error('Error seeding notifications:', error);
    }
};
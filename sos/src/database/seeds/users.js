import User from "../models/users.js";
import bcrypt from "bcrypt";

export const seedUsers = async () => {
    try {
        const hashedPassword = await bcrypt.hash('password123', 10);
        const users = [
            {
                fullName: 'Shema Patient',
                email: 'shema@gmail.com',
                phoneNumber: '0789462854',
                password: hashedPassword,
                gender: 'male',
                role: 'patient',
                status: 'active',
                date_of_birth: '2005-02-12',
                location: 'Muhanga',
                emergency_contact: '0784612384'
            },
            {
                fullName: 'Dr. John Doe',
                email: 'doctor@gmail.com',
                phoneNumber: '0789123456',
                password: hashedPassword,
                gender: 'male',
                role: 'doctor',
                status: 'active',
                date_of_birth: '1980-05-15',
                location: 'Kigali',
                emergency_contact: '0789654321'
            },
            {
                fullName: 'Admin User',
                email: 'admin@gmail.com',
                phoneNumber: '0789876543',
                password: hashedPassword,
                gender: 'female',
                role: 'admin',
                status: 'active',
                date_of_birth: '1990-08-20',
                location: 'Kigali',
                emergency_contact: '0789123456'
            }
        ];

        await User.bulkCreate(users, { ignoreDuplicates: true });
        console.log('Users seeded successfully');

        const patient = await User.findOne({ where: { email: 'shema@gmail.com' } });
        const doctor = await User.findOne({ where: { email: 'doctor@gmail.com' } });
        if (!patient || !doctor) {
            console.error('Seed error: patient or doctor not found after seeding');
            return null;
        }
        return { patientId: patient.id, doctorId: doctor.id };
    } catch (error) {
        console.error('Error seeding users:', error);
    }
};
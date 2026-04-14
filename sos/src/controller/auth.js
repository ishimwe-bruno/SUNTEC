import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import nodemailer from "nodemailer";
import User from "../database/models/users.js";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const Register = async (req, res) => {
    try {
        const { password, ...userData } = req.body;
        const existing = await User.findOne({ where: { email: userData.email } });
        if (existing)
            return res.status(409).json({ message: "User/Account already exists" });
        const hashPassword = await bcrypt.hash(password, 10);
        const userAccount = await User.create({ ...userData, password: hashPassword });
        res.status(201).json({ message: "User created successfully", userAccount });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(401).json({ message: "Invalid credentials" });
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
        res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user)
            return res.status(404).json({ message: "User not found" });

        const token = crypto.randomBytes(32).toString("hex");
        const expiry = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

        await user.update({ resetToken: token, resetTokenExpiry: expiry });

        const resetLink = `${process.env.CLIENT_URL}/reset-password?token=${token}`;

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: user.email,
            subject: "Password Reset Request",
            html: `<p>Click the link below to reset your password. It expires in 1 hour.</p>
                   <a href="${resetLink}">${resetLink}</a>`,
        });

        res.status(200).json({ message: "Password reset link sent to your email" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;
        const user = await User.findOne({ where: { resetToken: token } });

        if (!user || user.resetTokenExpiry < new Date())
            return res.status(400).json({ message: "Invalid or expired reset token" });

        const hashed = await bcrypt.hash(newPassword, 10);
        await user.update({ password: hashed, resetToken: null, resetTokenExpiry: null });

        res.status(200).json({ message: "Password reset successful" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
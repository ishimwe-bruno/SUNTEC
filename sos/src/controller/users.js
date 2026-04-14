import User from "../database/models/users.js";
import bcrypt from "bcrypt";

// Admin: get all users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ["password", "resetToken", "resetTokenExpiry"] } });
        if (!users.length)
            return res.status(404).json({ message: "No users found" });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin or self: get single user
export const singleUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ["password", "resetToken", "resetTokenExpiry"] },
        });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        if (req.user.role !== "admin" && req.user.id !== req.params.id)
            return res.status(403).json({ message: "Forbidden" });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin: create user
export const createUser = async (req, res) => {
    try {
        const { password, ...userData } = req.body;
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ ...userData, password: hashPassword });
        const { password: _, ...result } = newUser.toJSON();
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin or self: update user
export const updateUser = async (req, res) => {
    try {
        if (req.user.role !== "admin" && req.user.id !== req.params.id)
            return res.status(403).json({ message: "Forbidden" });

        const user = await User.findByPk(req.params.id);
        if (!user)
            return res.status(404).json({ message: "User not found" });

        // non-admins cannot change their own role or status
        if (req.user.role !== "admin") {
            delete req.body.role;
            delete req.body.status;
        }

        if (req.body.password)
            req.body.password = await bcrypt.hash(req.body.password, 10);

        await user.update(req.body);
        const { password, resetToken, resetTokenExpiry, ...result } = user.toJSON();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Admin: delete user
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user)
            return res.status(404).json({ message: "User not found" });
        await user.destroy();
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

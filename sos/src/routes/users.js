import express from "express";
import protect, { authorizeRoles } from "../middleware/auth.js";
import { getAllUsers, singleUser, createUser, updateUser, deleteUser } from "../controller/users.js";

const UserRouter = express.Router();

UserRouter.get("/api/users", protect, authorizeRoles("admin"), getAllUsers);
UserRouter.get("/api/users/:id", protect, singleUser);
UserRouter.post("/api/users", protect, authorizeRoles("admin"), createUser);
UserRouter.put("/api/users/:id", protect, updateUser);
UserRouter.delete("/api/users/:id", protect, authorizeRoles("admin"), deleteUser);

export default UserRouter;

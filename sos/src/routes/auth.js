import express from "express";
import { Register, login, forgotPassword, resetPassword } from "../controller/auth.js";

const AuthRoutes = express.Router();

AuthRoutes.post("/api/register", Register);
AuthRoutes.post("/api/login", login);
AuthRoutes.post("/api/forgot-password", forgotPassword);
AuthRoutes.post("/api/reset-password", resetPassword);

export default AuthRoutes;
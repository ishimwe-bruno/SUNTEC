import express from 'express'
import { getAllUsers,singleUser,updateUser,deleteUser, createUser } from '../controller/users.js'

const UserRooter = express.Router();

UserRooter.get("/api/getAllusers", getAllUsers);
UserRooter.get("/api/getSingleUser/:id", singleUser);
UserRooter.put("/api/updateUser/:id", updateUser);
UserRooter.post("/api/createUser", createUser);
UserRooter.delete("/api/removeUser/:id", deleteUser);

export default UserRooter;
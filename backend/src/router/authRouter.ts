import { Router } from "express"
import { login, signup, logout } from "../controllers/authController";
import { authenticate } from "../middlewares/authMiddleware";

const authrouter=Router();

authrouter.post("/login",login)
authrouter.post("/signup",signup)
authrouter.post("/logout", authenticate, logout)

export default authrouter
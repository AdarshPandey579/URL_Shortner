import { Router } from "express";
import authController from "../controller/auth.controller.js";

const authRouter = Router();

// localhost:5000/api/user/register
authRouter.post('/register', authController.register);

// localhost:5000/api/user/login
authRouter.post('/login', authController.login);

export default authRouter;
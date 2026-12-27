import { Router } from "express";
import authController from "../controller/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js"

const authRouter = Router();

// local:5000/api/user/check-auth
authRouter.get('/check-auth', authMiddleware, authController.checkAuth);

// localhost:5000/api/user/register
authRouter.post('/register', authController.register);

// localhost:5000/api/user/login
authRouter.post('/login', authController.login);

// localhost:5000/api/user/logout
authRouter.get('/logout', authController.logout);

export default authRouter;
import { Router } from "express";
import {registerController, loginController, googleLogin, forgotPasswordController, resetPasswordController, } from "../controllers/auth.controller";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/google", googleLogin);

router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;
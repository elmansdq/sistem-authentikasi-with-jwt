import { Request, Response } from "express";
import {registerUser, loginUser, googleLoginUser, forgotPassword, resetPassword,} from "../services/auth.service";
import { googleClient } from "../../../config/google";


// Controller untuk register
export async function registerController(req: Request, res: Response) {
  try {
    const { fullname, email, password } = req.body;

    const user = await registerUser({ fullname, email, password });

    const { password: _, ...userWithoutPassword } = user;

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: userWithoutPassword,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

// Controller untuk login
export async function loginController(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    return res.status(200).json({
      success: true,
      message: "Login berhasil",
      data: result,
    });
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
}

//Controller Register With Google
export const googleLogin = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { credential } = req.body;

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      res.status(401).json({
        success: false,
        message: "Google token tidak valid",
      });
      return;
    }

    const result = await googleLoginUser({
      fullname: payload.name ?? "",
      email: payload.email ?? "",
    });

    res.status(200).json({
      success: true,
      message: "Login Google berhasil",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Forgot Password
export async function forgotPasswordController(
  req: Request,
  res: Response
) {
  try {
    const { email } = req.body;

    const result = await forgotPassword(email);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

// Reset Password
export async function resetPasswordController(
  req: Request,
  res: Response
) {
  try {
    const { token, password } = req.body;

    await resetPassword(token, password);

    return res.status(200).json({
      success: true,
      message: "Password berhasil diubah",
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

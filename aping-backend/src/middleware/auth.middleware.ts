import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Custom type untuk req.user
export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: "ADMIN" | "USER";
  };
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Token tidak ditemukan",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { id: number; email: string; role: "ADMIN" | "USER" };

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token tidak valid",
    });
  }
}
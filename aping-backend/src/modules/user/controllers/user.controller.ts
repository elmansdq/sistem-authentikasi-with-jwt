import { Request, Response } from "express";

export function getProfile(req: Request, res: Response) {
  return res.status(200).json({
    success: true,
    data: (req as any).user, // req.user diisi oleh authMiddleware
  });
}
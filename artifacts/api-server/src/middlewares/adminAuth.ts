import { Request, Response, NextFunction } from "express";
import { verifyJWT } from "../lib/jwt.js";

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.admin_token as string | undefined;
  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const payload = verifyJWT(token);
  if (!payload) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  (req as Request & { admin: Record<string, unknown> }).admin = payload;
  next();
}

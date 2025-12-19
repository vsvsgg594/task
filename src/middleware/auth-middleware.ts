import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/fn/jwt-config";
import { Jwtload } from "../utils/fn/user-interface";
import { AuthenticatedRequest } from "../utils/fn/types/authenticateuser";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Token missing" });

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token) as Jwtload;

    if (!decoded) return res.status(403).json({ message: "Forbidden" });

    (req as AuthenticatedRequest).user = {
      userId: decoded.id, 
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error: any) {
    console.error("Authorization failed", error);
    return res.status(500).json({ message: "Authorization failed", error });
  }
};

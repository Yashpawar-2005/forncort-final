import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;



export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!JWT_SECRET) throw new Error("JWT_SECRET is not defined");

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = jwt.verify(token, JWT_SECRET) as { id: number };
    req.userId = decoded.id;

    next();
  } catch (error: any) {
    console.error("Authentication Error:", error);
    res.status(401).json({ message: error.message || "Unauthorized" });
  }
};

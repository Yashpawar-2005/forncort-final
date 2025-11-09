import client from "../helpers/db";
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export const signup = async (req: Request, res: Response) => {
  try {
    if (!JWT_SECRET) {
      console.log(JWT_SECRET)
    throw new Error("JWT_SECRET is not defined");
    }

    const { username, email, password } = req.body as { username: string; email: string; password: string };

    const existingUser = await client.user.findFirst({
      where: { OR: [{ email }, { username }] }
    });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await client.user.create({
      data: {
        username,
        email,
        password: hashedPassword
      }
    });

    const token = jwt.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: "1d" });

    res.status(201).json({ 
      message: "User created", 
      user: { id: newUser.id, username: newUser.username, email: newUser.email },
      token
    });

  } catch (error: any) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
}


export const login = async (req: Request, res: Response) => {
  try {
    if (!JWT_SECRET) throw new Error("JWT_SECRET is not defined");

    const { username, password } = req.body as { username: string; password: string };

    const user = await client.user.findUnique({ where: { username } });
    if (!user) return res.status(401).json({ message: "Invalid username or password" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid username or password" });

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1d" });

    res.status(200).json({ 
      message: "Logged in", 
      user: { id: user.id, username: user.username, email: user.email },
      token
    });

  } catch (error: any) {
    console.error("Login Error:", error);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
}

export const logout = async (req: Request, res: Response) => {
  try {
    // With token-based auth, logout is primarily handled client-side
    // This endpoint can be used for any server-side cleanup if needed
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error: any) {
    console.error("Logout Error:", error);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
}

import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User, { IUser } from "../models/User.js";

interface AuthRequestBody {
  name?: string;
  email: string;
  password: string;
}

interface JwtPayload {
  id: string;
  role: string;
}

export const register = async (req: Request<{}, {}, AuthRequestBody>, res: Response) => {
  const { name, email, password } = req.body;

  try {
    const existingUser: IUser | null = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser: IUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: newUser._id.toString(), role: newUser.role } as JwtPayload,
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    res.status(201).json({ user: newUser, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

export const login = async (req: Request<{}, {}, AuthRequestBody>, res: Response) => {
  const { email, password } = req.body;

  try {
    const user: IUser | null = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch: boolean = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id.toString(), role: user.role } as JwtPayload,
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    res.status(200).json({ user, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

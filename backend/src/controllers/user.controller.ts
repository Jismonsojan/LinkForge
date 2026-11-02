import type { Request, Response } from "express";
import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import asyncHandler from "../utils/asyncHandler";
import AppError from "../utils/AppError";
import User from "../models/users.model";

// JWT configuration
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from environment variables");
}

const userModal = User;



// =========================
// Register User
// =========================
const registerUser = asyncHandler(async (req: Request, res: Response) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new AppError("Name, Email, Password are required", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existEmail = await userModal.findOne({ email: normalizedEmail });

  if (existEmail) {
    throw new AppError("User already exists with this email", 409);
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await userModal.create({
    name,
    email: normalizedEmail,
    password: hashPassword,
  });

  res.status(201).json({
    success: true,
    message: "User Registered Successfully",
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
    }
  });
});


// =========================
// Login User
// =========================
const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and Password are Required", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  const checkUser = await userModal.findOne({
      email: normalizedEmail
  }).select("+password");

  if (!checkUser) {
    throw new AppError("User Not Found", 401);
  }

  const checkPassword = await bcrypt.compare(password, checkUser.password);

  if (!checkPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = jwt.sign(
    {
      id: checkUser.id,
      role: "user"
    },
    JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.status(200).json({
    success: true,
    message: 'Login Success',
    token,
    data: {
      _id: checkUser.id,
      name: checkUser.name,
      email: checkUser.email,
      role: "user"
    }
  });

});

// =========================
// Guest User
// =========================
const guestUser = asyncHandler(async (req: Request, res: Response) => {

  // Generate a unique guest ID
  const guestId = randomUUID();

  // Generate JWT for guest
  const token = jwt.sign(
    {
      id: guestId,
      role: "guest"
    },
    JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.status(200).json({
    success: true,
    message: "Guest login successful",
    token,
    data: {
      id: guestId,
      role: "guest"
    }
  });

});

const userController = {
  registerUser,
  loginUser,
  guestUser,
};

export default userController;
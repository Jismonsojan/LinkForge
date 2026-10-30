import type { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";


// =========================
// Register User
// =========================
const registerUser = asyncHandler(async (req: Request, res: Response) => {

});


// =========================
// Login User
// =========================
const loginUser = asyncHandler(async (req: Request, res: Response) => {

});

// =========================
// Guest User
// =========================
const guestUser = asyncHandler(async (req: Request, res: Response) => {

});



const userController = {
  registerUser,
  loginUser,
  guestUser,
};

export default userController;
import type { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";

// =========================
// Create URL
// =========================
const createUrl = asyncHandler(async (req: Request, res: Response) => {

});


// =========================
//  Update URL
// =========================
const updateUrl = asyncHandler(async (req: Request, res: Response) => {

});

// =========================
// Delete URL
// =========================
const deleteUrl = asyncHandler(async (req: Request, res: Response) => {

});

const userController = {
  createUrl,
  updateUrl,
  deleteUrl,
};

export default userController;
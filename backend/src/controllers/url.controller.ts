import type { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";

// =========================
// Create URL
// =========================
const createShortUrl = asyncHandler(async (req: Request, res: Response) => {

});

// =========================
//  Update URL
// =========================
const updateShortUrl = asyncHandler(async (req: Request, res: Response) => {

});

// =========================
// Delete URL
// =========================
const deleteShortUrl = asyncHandler(async (req: Request, res: Response) => {

});

const urlsController = {
  createShortUrl,
  updateShortUrl,
  deleteShortUrl,
};

export default urlsController;
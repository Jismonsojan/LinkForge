import type { Request, Response } from "express";
import { randomBytes } from "node:crypto";
import asyncHandler from "../utils/asyncHandler";
import Url from "../models/url.model";
import AppError from "../utils/AppError";


// =========================
// Create URL
// =========================
const createShortUrl = asyncHandler(async (req: Request, res: Response) => {

  const { originalUrl } = req.body;

  if( !originalUrl ) {
    throw new AppError("URL not found",401);
  }

  if(!req.user) {
    throw new AppError("Original URL is required", 400);
  }

  if(req.user?.role === "guest") {
    const existingUrl = await Url.findOne({
      userId: req.user.id 
    });

    if(existingUrl){
      throw new AppError(
            "Guest users can create only one URL. Please register to create more.",
            403
      );
    }
  }

  const shortCode = randomBytes(5).toString("base64url").slice(0, 7);

  const newUrl = await Url.create({
    originalUrl,
    shortCode,
    userId: req.user.id,
  });

  const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

  res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: {
          originalUrl: newUrl.originalUrl,
          shortCode: newUrl.shortCode,
          shortUrl,
          userId: newUrl.userId,
          clicks: newUrl.clicks,
      },
  });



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
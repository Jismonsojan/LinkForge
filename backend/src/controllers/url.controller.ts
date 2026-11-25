import type { Request, Response } from "express";
import { randomBytes } from "node:crypto";

import asyncHandler from "../utils/asyncHandler";
import UrlDb from "../models/url.model";
import AppError from "../utils/AppError";
import { success } from "zod";

// =========================
// Create Short URL
// =========================

const createShortUrl = asyncHandler(async (req: Request, res: Response) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    throw new AppError("Original URL is required", 400);
  }

  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }

  // Validate URL
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(originalUrl);
  } catch {
    throw new AppError("Invalid URL format", 400);
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new AppError("Only HTTP and HTTPS URLs are allowed", 400);
  }

  if (!process.env.BASE_URL) {
    throw new AppError("BASE_URL is not configured", 500);
  }

  // Check whether the user already shortened this URL
  const existingUrl = await UrlDb.findOne({
    originalUrl,
    userId: req.user.id,
  });

  // Return existing URL
  if (existingUrl) {
    res.status(200).json({
      success: true,
      alreadyExists: true,
      message: "You have already shortened this URL",

      data: {
        _id: existingUrl._id,
        originalUrl: existingUrl.originalUrl,
        shortCode: existingUrl.shortCode,
        shortUrl: `${process.env.BASE_URL}/${existingUrl.shortCode}`,
        userId: existingUrl.userId,
        clicks: existingUrl.clicks,
        createdAt: existingUrl.createdAt,
      },
    });

    return;
  }

  // Guest users can create only one URL
  if (req.user.role === "guest") {
    const guestUrl = await UrlDb.findOne({
      userId: req.user.id,
    });

    if (guestUrl) {
      throw new AppError(
        "Guest users can create only one URL. Please register to create more.",
        403
      );
    }
  }

  // Generate unique short code
  const shortCode = randomBytes(5).toString("base64url").slice(0, 7);

  // Create new URL
  const newUrl = await UrlDb.create({
    originalUrl,
    shortCode,
    userId: req.user.id,
  });

  const shortUrl = `${process.env.BASE_URL}/${newUrl.shortCode}`;

  res.status(201).json({
    success: true,
    alreadyExists: false,
    message: "Short URL created successfully",

    data: {
      _id: newUrl._id,
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      shortUrl,
      userId: newUrl.userId,
      clicks: newUrl.clicks,
      createdAt: newUrl.createdAt,
    },
  });

  return;
});

// =========================
// Redirect Short URL
// =========================

const redirectShortUrl = asyncHandler(async (req: Request, res: Response) => {
  const { shortCode } = req.params;

  const url = await UrlDb.findOne({ shortCode });

  if (!url) {
    throw new AppError("Short URL not found", 404);
  }

  // Check URL expiration
  if (url.expiresAt && url.expiresAt <= new Date()) {
    throw new AppError("This short URL has expired", 410);
  }

  // Increment click count
  url.clicks += 1;
  await url.save();

  // Redirect to original URL
  res.redirect(302, url.originalUrl);

  return;
});

// =========================
// Redirect Short URL
// =========================

const viewUserOwnUrls = asyncHandler(async (req: Request, res:Response) => {
    if(!req.user) {
      throw new AppError("Authentication required", 401);
    }

    const urls = await UrlDb.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "URLs fetched successfully",
      totalUrls: urls.length,
      data: urls.map((url) => ({
        _id: url._id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        clicks: url.clicks,
        createdAt: url.createdAt,
      })),
    });

    return;
  });


// =========================
// Update Short URL
// =========================

const updateShortUrl = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }

  const { shortCode, originalUrl } = req.body;

  if (!shortCode || !originalUrl) {
    throw new AppError(
      "Short code and original URL are required",
      400
    );
  }

  // Validate URL
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(originalUrl);
  } catch {
    throw new AppError("Invalid URL format", 400);
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new AppError(
      "Only HTTP and HTTPS URLs are allowed",
      400
    );
  }

  // Find and update URL belonging to logged-in user
  const updatedUrl = await UrlDb.findOneAndUpdate(
    {
      shortCode,
      userId: req.user.id,
    },
    {
      originalUrl: parsedUrl.href,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedUrl) {
    throw new AppError("URL not found or unauthorized", 404);
  }

  res.status(200).json({
    success: true,
    message: "URL updated successfully",
    data: {
      _id: updatedUrl._id,
      originalUrl: updatedUrl.originalUrl,
      shortCode: updatedUrl.shortCode,
      shortUrl: `${process.env.BASE_URL}/${updatedUrl.shortCode}`,
      clicks: updatedUrl.clicks,
      createdAt: updatedUrl.createdAt,
    },
  });

  return;
});

// =========================
// Delete Short URL
// =========================

const deleteShortUrl = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }

  const { shortCode } = req.body;

  if (!shortCode) {
    throw new AppError("Short code is required", 400);
  }

  const deletedUrl = await UrlDb.findOneAndDelete({
    shortCode,
    userId: req.user.id,
  });

  if (!deletedUrl) {
    throw new AppError("URL not found or unauthorized", 404);
  }

  res.status(200).json({
    success: true,
    message: "URL deleted successfully",
  });

  return;
});

// =========================
// Export Controller
// =========================

const urlsController = {
  createShortUrl,
  redirectShortUrl,
  viewUserOwnUrls,
  updateShortUrl,
  deleteShortUrl,
};

export default urlsController;
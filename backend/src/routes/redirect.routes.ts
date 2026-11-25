import { Router } from "express";
import urlsController from "../controllers/url.controller";

const router = Router();

router.get("/:shortCode", urlsController.redirectShortUrl);

export default router;
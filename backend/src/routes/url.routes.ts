import { Router } from "express";
import urlsController from "../controllers/url.controller";
import authMiddleware, { requireUser } from "../middleware/auth.middleware";

const router = Router();

router.post('/create',authMiddleware, urlsController.createShortUrl);
router.get('/my-urls', authMiddleware,requireUser, urlsController.viewUserOwnUrls)
router.put('/update', authMiddleware, requireUser, urlsController.updateShortUrl);
router.delete('/delete', authMiddleware, requireUser, urlsController.deleteShortUrl);

export default router;


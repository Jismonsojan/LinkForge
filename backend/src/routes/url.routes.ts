import { Router } from "express";
import urlController from "../controllers/url.controller";

const router = Router();

router.post('/create', urlController.createUrl);
router.put('/update', urlController.updateUrl);
router.delete('/delete', urlController.deleteUrl);

export default router;


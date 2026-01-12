import { Router } from "express";
import { monthly } from "../controllers/report.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.get("/monthly", requireAuth, monthly);
export default router;

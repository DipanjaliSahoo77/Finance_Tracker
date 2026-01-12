import { Router } from "express";
import { add } from "../controllers/budget.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/", requireAuth, add);
export default router;

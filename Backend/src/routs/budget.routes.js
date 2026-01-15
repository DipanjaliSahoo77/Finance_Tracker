import { Router } from "express";
import { add , getAll } from "../controllers/budget.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// Create budget
router.post("/", requireAuth, add);

// Get all budgets for user
router.get("/", requireAuth, getAll);

export default router;

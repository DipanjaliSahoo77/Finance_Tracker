import { Router } from "express";
import { add, list } from "../controllers/transaction.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/",requireAuth, add);
router.get("/", requireAuth,list);
export default router;

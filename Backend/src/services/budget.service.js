import { setBudget } from "../models/budget.model.js";

export const createBudget = (userId, body) =>
  setBudget([userId, body.category, body.amount, body.month]);

import { createBudget } from "../services/budget.service.js";
import { success } from "../utils/response.js";

export const add = async (req, res) => {
  await createBudget(req.user.id, req.body);
  success(res, "Budget set");
};

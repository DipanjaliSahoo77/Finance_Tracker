import { createBudget , getAllBudgets } from "../services/budget.service.js";
import { success} from "../utils/response.js";

export const add = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { category, amount, month } = req.body;
    console.log(userId)
    console.log(req.body);
    if (!userId) return res.status(401).json({ message: "Unauthorized" });


    await createBudget(userId, category, amount, month);
    success(res, "successfully budget inserted");

  } catch (e) {
    console.log(e);

  }



};

export const getAll = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const budgets = await getAllBudgets(userId);
    // const data=(budgets[0]) 
    success(res, "Budgets fetched successfully", budgets[0]);
  } catch (e) {
    console.log(e);
    failure(res, e, 500);
  }
};
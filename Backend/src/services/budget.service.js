import { setBudget , getBudgets } from "../models/budget.model.js";

export const createBudget = async (userId, category, amount, month) => {
  // console.log(userId, category, amount, month)
  await setBudget(userId, category, amount, month);

};
export const getAllBudgets = async (userId, category, amount, month) => {
  const budgets = await getBudgets(userId, category, amount, month);
  return budgets;
}
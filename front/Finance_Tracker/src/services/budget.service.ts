import { apiFetch } from "./api";

export const getBudgets = () => apiFetch("/budgets");

export const createBudget = (data: {
  category: string;
  amount: number;
  month: string;
}) =>
  apiFetch("/budgets", {
    method: "POST",
    body: JSON.stringify(data),
  });

import { useEffect, useState } from "react";
import { getBudgets, createBudget } from "../services/budget.service";

export interface Budget {
  id: number;
  category: string;
  amount: number;
  month: string;
}

export const useBudgetController = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const res = await getBudgets();
      setBudgets(res.data); // backend returns array
    } catch {
      setBudgets([]);
    } finally {
      setLoading(false);
    }
  };

  const addBudget = async (data: Omit<Budget, "id">) => {
    try {
      const res = await createBudget(data);
      const newBudget = res.data;

      setBudgets(prev => [...prev, newBudget]);
      setMessage("Budget added successfully");
    } catch {
      setMessage("Failed to add budget");
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  return { budgets, loading, message, addBudget };
};

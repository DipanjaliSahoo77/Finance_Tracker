import React, { useState } from "react";
import { useBudgetController } from "../controllers/useBudgetController";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Budgets: React.FC = () => {
  const { budgets, loading, message, addBudget } = useBudgetController();

  const [form, setForm] = useState({
    category: "",
    amount: "",
    month: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.category || !form.amount || !form.month) return;

    addBudget({
      category: form.category,
      amount: Number(form.amount),
      month: form.month,
    });

    setForm({ category: "", amount: "", month: "" });
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">
        <Navbar />

        <h1 className="text-2xl font-bold mb-4">Budgets</h1>

        {message && (
          <p className="mb-4 text-green-600 font-medium">{message}</p>
        )}

        <form
          onSubmit={submit}
          className="mb-6 p-4 bg-white rounded shadow flex flex-col gap-3 max-w-md"
        >
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="p-2 border rounded"
          />

          <input
            name="amount"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="p-2 border rounded"
          />

          <input
            name="month"
            placeholder="Month"
            value={form.month}
            onChange={handleChange}
            className="p-2 border rounded"
          />

          <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Add Budget
          </button>
        </form>

        <div className="space-y-2 max-w-md">
          {loading ? (
            <p>Loading budgets...</p>
          ) : budgets.length === 0 ? (
            <p>No budgets added yet.</p>
          ) : (
            budgets.map(b => (
              <div
                key={b.id}
                className="p-3 bg-white rounded shadow flex justify-between"
              >
                <span className="font-semibold">{b.category}</span>
                <span>₹{b.amount}</span>
                <span className="text-gray-500">{b.month}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Budgets;

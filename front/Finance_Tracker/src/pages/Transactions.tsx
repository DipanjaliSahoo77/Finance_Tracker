import React, { useState } from "react";
import { useTransactionController } from "../controllers/transaction.controller";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Transactions: React.FC = () => {
  const { transactions = [], loading, createTransaction } = useTransactionController(); // default empty array

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [type, setType] = useState<"income" | "expense">("income");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || amount <= 0) return;

    await createTransaction({
      description,
      amount,
      type,
      date: new Date().toISOString(), 
    });

    setDescription("");
    setAmount(0);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />
        <h1 className="text-2xl font-bold mb-4">Transactions</h1>

        <form
          onSubmit={handleSubmit}
          className="mb-6 p-4 bg-white rounded shadow flex flex-col gap-3 max-w-md"
        >
          <input
            type="text"
            placeholder="Description"
            className="p-2 border rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            className="p-2 border rounded"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          <select
            className="p-2 border rounded"
            value={type}
            onChange={(e) => setType(e.target.value as "income" | "expense")}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Add Transaction
          </button>
        </form>

        <div className="space-y-2 max-w-md">
          {loading ? (
            <p>Loading transactions...</p>
          ) : transactions.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            transactions.map((tx) => (
              <div
                key={tx.id}
                className="p-3 bg-white rounded shadow flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{tx.description}</p>
                  <p className="text-gray-500 text-sm">
                    {new Date(tx.date || tx.created_at).toLocaleString()} {/* fallback */}
                  </p>
                </div>
                <p className={tx.type === "income" ? "text-green-500" : "text-red-500"}>
                  {tx.type === "income" ? "+" : "-"}₹{tx.amount}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;

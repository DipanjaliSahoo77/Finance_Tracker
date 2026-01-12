import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import ActivityChart from "../components/ActivityChart";
import { useTransactionController } from "../controllers/transaction.controller";
import { FaArrowUp, FaArrowDown, FaWallet } from "react-icons/fa";

const Home: React.FC = () => {
  const { transactions = [], loading } = useTransactionController();

  const totalIncome = transactions
    .filter(tx => tx.type === "income")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const totalExpense = transactions
    .filter(tx => tx.type === "expense")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">
        <Navbar />

        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card
            title="Total Income"
            value={`₹${totalIncome}`}
            icon={<FaArrowUp className="text-green-500" />}
          />
          <Card
            title="Total Expenses"
            value={`₹${totalExpense}`}
            icon={<FaArrowDown className="text-red-500" />}
          />
          <Card
            title="Balance"
            value={`₹${balance}`}
            icon={<FaWallet className="text-blue-500" />}
          />
        </div>

        <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
          <h2 className="text-lg font-semibold mb-2">Activity</h2>

          <p className="text-sm text-gray-500 mb-4">
            🤖 Welcome back! Here’s your financial activity overview.
          </p>

          {loading ? (
            <p>Loading chart...</p>
          ) : (
            <ActivityChart transactions={transactions} />
            
          )}

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Income</p>
              <p className="text-xl font-bold text-green-600">
                ₹{totalIncome}
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Expense</p>
              <p className="text-xl font-bold text-red-600">
                ₹{totalExpense}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

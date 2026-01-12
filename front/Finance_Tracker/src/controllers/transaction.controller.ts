import { useEffect, useState } from "react";
import { getTransactions, addTransaction } from "../services/transaction.service";
import type { Transaction } from "../models/transaction.model";

export const useTransactionController = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchTransactions = async () => {
    setLoading(true);

    try {
      const data = await getTransactions();

      if (data?.success === false && data.message === "Unauthorized") {
        alert("Session expired. Please log in again.");
        localStorage.removeItem("token");
        window.location.href = "/signin";
        return;
      }

      setTransactions(data?.data || []);
    } catch (err) {
      console.error("Error fetching transactions:", err);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const createTransaction = async (tx: Omit<Transaction, "id">) => {
    try {
      const newTx = await addTransaction(tx);

      if (newTx && newTx.id) {
        setTransactions(prev => [newTx, ...prev]);
      }
    } catch (err) {
      console.error("Error creating transaction:", err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return { transactions, loading, fetchTransactions, createTransaction };
};

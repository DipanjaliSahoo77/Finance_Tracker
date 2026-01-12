import type { Transaction } from "../models/transaction.model";
import { apiFetch } from "./api";

export const getTransactions = async (): Promise<Transaction[]> => {
  return apiFetch("/transactions");
};

export const addTransaction = async (tx: Omit<Transaction, "id">): Promise<Transaction> => {
    console.log(tx)
  return apiFetch("/transactions", {
    method: "POST",
    body: JSON.stringify(tx),
  });
};

import { addTransaction, getTransactions } from "../models/transaction.model.js";

export const createTransaction = (userId, body) =>
  addTransaction([userId, body.type, body.amount, body.category]);

export const listTransactions = userId => getTransactions(userId);

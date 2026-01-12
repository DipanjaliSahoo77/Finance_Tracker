import { db } from "../config/db.js";

export const addTransaction = data =>
  db.query(
    "INSERT INTO transactions (user_id,type,amount,category) VALUES (?,?,?,?)",
    data
  );

export const getTransactions = userId =>
  db.query("SELECT * FROM transactions WHERE user_id=?", [userId]);

import { db } from "../config/db.js";

export const setBudget = data =>
  db.query(
    "INSERT INTO budgets (user_id,category,amount,month) VALUES (?,?,?,?)",
    data
  );

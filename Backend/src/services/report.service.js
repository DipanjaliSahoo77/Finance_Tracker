import { db } from "../config/db.js";

export const monthlyReport = userId =>
  db.query(
    `SELECT category, SUM(amount) AS total
     FROM transactions
     WHERE user_id=? AND type='expense'
     GROUP BY category`,
    [userId]
  );

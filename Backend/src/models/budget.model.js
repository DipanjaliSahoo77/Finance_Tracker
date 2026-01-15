import { db } from "../config/db.js";

export const setBudget = (user_id, category, amount, month) => {
  return db.query(
    "INSERT INTO budgets (user_id, category, amount, month) VALUES (?,?,?,?)",
[user_id, category, amount, month]  
  );
};

export const getBudgets = (user_id, category, amount, month) => {
  return db.query(
    "SELECT id, category, amount, month FROM budgets WHERE user_id = ?",
    [user_id, category, amount, month],
    
  );
};

// export const updateBudget = (id, data, callback) => {
//   db.query(
//     "UPDATE budgets SET category=?, amount=?, month=? WHERE id=?",
//     [...data, id],
//     callback
//   );
// };

// export const deleteBudget = (id, callback) => {
//   db.query("DELETE FROM budgets WHERE id=?", [id], callback);
// };

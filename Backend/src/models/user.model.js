import { db } from "../config/db.js";

export const createUser = (email, password) => {
  return db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, password]
  );
};

export const findUserByEmail = (email) => {
  return db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
};

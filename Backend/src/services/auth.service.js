import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/password.js";

export const registerUser = async (email, password) => {
  const hashed = await hashPassword(password);
  await createUser(email, hashed);
};

export const loginUser = async (email, password) => {
  const [[user]] = await findUserByEmail(email);
  if (!user) throw "Invalid credentials";

  const match = await comparePassword(password, user.password);
  if (!match) throw "Invalid credentials";

  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

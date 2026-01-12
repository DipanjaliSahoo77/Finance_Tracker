import { createTransaction, listTransactions } from "../services/transaction.service.js";
import { success } from "../utils/response.js";

export const add = async (req, res) => {
  await createTransaction(req.user.id, req.body);
  success(res, "Transaction added");
};

export const list = async (req, res) => {
  const [data] = await listTransactions(req.user.id);
  success(res, "Transactions fetched", data);
};

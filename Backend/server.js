import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from './src/routs/auth.routes.js';
import transactionRoutes from './src/routs/transaction.routes.js';
import budgetRoutes from './src/routs/budget.routes.js'
import reportRoutes from './src/routs/report.routes.js'



const app = express();

app.use(cors({
  origin: "http://localhost:5173", // replace with your Vite frontend URL
  credentials: true
}));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/reports", reportRoutes);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);

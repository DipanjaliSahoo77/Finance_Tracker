import React from "react";
import ReactECharts from "echarts-for-react";
import type { Transaction } from "../models/transaction.model";

interface Props {
  transactions: Transaction[];
}

const ActivityChart: React.FC<Props> = ({ transactions }) => {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const option = {
    tooltip: { trigger: "item" },
    legend: { bottom: 0 },
    series: [
      {
        name: "Finance Overview",
        type: "pie",
        radius: ["45%", "70%"],
        avoidLabelOverlap: false,
        label: { show: false },
        data: [
          { value: income, name: "Income" },
          { value: expense, name: "Expense" }
        ]
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 280 }} />;
};

export default ActivityChart;

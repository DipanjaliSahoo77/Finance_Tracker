import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <div className="w-56 p-4 bg-white shadow flex flex-col gap-4">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `p-2 rounded hover:bg-gray-200 ${isActive ? "bg-gray-200 font-bold" : ""}`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/transactions"
        className={({ isActive }) =>
          `p-2 rounded hover:bg-gray-200 ${isActive ? "bg-gray-200 font-bold" : ""}`
        }
      >
        Transactions
      </NavLink>

      <NavLink
        to="/budgets"
        className={({ isActive }) =>
          `p-2 rounded hover:bg-gray-200 ${isActive ? "bg-gray-200 font-bold" : ""}`
        }
      >
        Budgets
      </NavLink>
    </div>
  );
};

export default Sidebar;
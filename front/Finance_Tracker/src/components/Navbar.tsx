import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    navigate("/signin"); 
  };

  return (
    <div className="w-full p-4 bg-white shadow mb-4 flex justify-between items-center rounded">
      <h2 className="text-xl font-bold">Finance Tracker</h2>
      <button
        onClick={handleLogout}
        className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;

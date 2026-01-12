import React from "react";

interface Props {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  className?: string;
}

const Card: React.FC<Props> = ({ title, value, icon, className }) => {
  return (
    <div
      className={`flex items-center justify-between p-4 bg-white rounded-xl shadow-md ${className || ""}`}
    >
      <div>
        <p className="text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      {icon && <div className="text-3xl">{icon}</div>}
    </div>
  );
};

export default Card;

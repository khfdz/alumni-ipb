import React from "react";
const PersonCard = ({ person, bgColor = "purple" }) => {
  const bgColors = {
    purple: "from-purple-100 to-blue-100 text-purple-600",
    green: "from-green-100 to-emerald-100 text-green-600",
    blue: "from-blue-100 to-indigo-100 text-blue-600"
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
      <div className={`bg-gradient-to-br ${bgColors[bgColor]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
        <person.icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{person.name}</h3>
      <p className="text-gray-600">{person.position}</p>
    </div>
  );
};

export default PersonCard;
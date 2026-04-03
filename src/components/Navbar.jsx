import { useState } from "react";

const Navbar = ({ activePage = "Dashboard" }) => {
  const [role] = useState("Admin");

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">

      <div className="flex items-center gap-6 w-full max-w-lg">
        <h2 className="text-xl font-bold">{activePage}</h2>

        <div className="relative w-full">
          <input
            type="text"
            placeholder={`Search ${activePage.toLowerCase()}...`}
            className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          <span className="absolute left-3 top-2 text-gray-400">🔍</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Role: {role}
        </div>
        <button className="text-gray-500 hover:text-blue-600">🔔</button>
        <button className="text-gray-500 hover:text-blue-600">❓</button>
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
      </div>

    </div>
  );
};

export default Navbar;
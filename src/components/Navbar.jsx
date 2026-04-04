import { useState } from "react";
import { Bell, HelpCircle, Search } from "lucide-react";

const Navbar = ({ activePage = "Dashboard" }) => {
  const [role] = useState("Admin");

  return (
    <div className="flex justify-between items-center px-8 py-3 bg-white shadow-sm">

      {/* Left: Page title + Search */}
      <div className="flex items-center gap-6 w-full max-w-lg">
        <h2 className="text-xl font-bold text-gray-900 shrink-0">{activePage}</h2>

        <div className="relative w-full">
          <input
            type="text"
            placeholder={`Search ${activePage.toLowerCase()}...`}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-600 placeholder-gray-400"
          />
          <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>

      {/* Right: Role + icons + profile */}
      <div className="flex items-center gap-4 shrink-0">

        {/* Role badge */}
        <div className="text-xs font-semibold text-gray-500 tracking-widest uppercase">
          Role: {role}
        </div>

        {/* Bell with notification dot */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all">
          <Bell size={18} className="text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-400 rounded-full" />
        </button>

        {/* Help */}
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all">
          <HelpCircle size={18} className="text-gray-500" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">Arjun Mehta</p>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Role: Admin</p>
          </div>
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover"
          />
        </div>

      </div>

    </div>
  );
};

export default Navbar;
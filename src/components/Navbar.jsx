import { useState } from "react";
import { Bell, HelpCircle, Search, Menu } from "lucide-react";

const Navbar = ({ activePage = "Dashboard", onMenuClick }) => {
  const [role] = useState("Admin");

  return (
    <div className="flex justify-between items-center px-4 md:px-8 py-3 bg-white shadow-sm shrink-0">

      {/* Left: Hamburger (mobile) + Page title + Search */}
      <div className="flex items-center gap-3 md:gap-6 w-full max-w-lg">

        {/* Hamburger - only on mobile */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 transition-all shrink-0"
        >
          <Menu size={20} className="text-gray-600" />
        </button>

        <h2 className="text-lg md:text-xl font-bold text-gray-900 shrink-0">{activePage}</h2>

        {/* Search - hidden on small mobile, visible from sm up */}
        <div className="relative w-full hidden sm:block">
          <input
            type="text"
            placeholder={`Search ${activePage.toLowerCase()}...`}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-600 placeholder-gray-400"
          />
          <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>

      {/* Right: icons + profile */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">

        {/* Role badge - hidden on mobile */}
        <div className="hidden lg:block text-xs font-semibold text-gray-500 tracking-widest uppercase">
          Role: {role}
        </div>

        {/* Bell */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all">
          <Bell size={18} className="text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-400 rounded-full" />
        </button>

        {/* Help - hidden on mobile */}
        <button className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-gray-100 transition-all">
          <HelpCircle size={18} className="text-gray-500" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2">
          {/* Name - hidden on mobile */}
          <div className="hidden md:block text-right">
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

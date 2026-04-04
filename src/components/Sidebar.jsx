import { LayoutDashboard, ArrowLeftRight, TrendingUp, Settings, Eye } from "lucide-react";

const ALL_MENU_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, adminOnly: false },
  { label: "Transactions", icon: ArrowLeftRight, adminOnly: false },
  { label: "Insights", icon: TrendingUp, adminOnly: false },
  { label: "Settings", icon: Settings, adminOnly: true }, // Admin only
];

const Sidebar = ({ activePage, setActivePage, role = "Admin" }) => {
  const isAdmin = role === "Admin";

  const visibleItems = ALL_MENU_ITEMS.filter(
    (item) => !item.adminOnly || isAdmin
  );

  return (
    <div className="w-64 h-full bg-[#0f172a] text-white flex flex-col justify-between p-6">
      <div>
        {/* Brand */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold">Private Bank</h2>
          <p className="text-sm text-gray-400">Wealth Management</p>
        </div>

        {/* Role badge */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl mb-6 text-xs font-semibold ${
          isAdmin
            ? "bg-blue-600/20 text-blue-300"
            : "bg-amber-500/20 text-amber-300"
        }`}>
          <Eye size={13} />
          {isAdmin ? "🛡 Admin Access" : "👁 Viewer Access"}
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-2">
          {visibleItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActivePage(label)}
              className={`flex items-center gap-3 text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                activePage === label
                  ? "bg-white text-black font-medium"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        {/* Viewer restriction notice */}
        {!isAdmin && (
          <div className="mt-4 px-3 py-2.5 bg-white/5 rounded-xl border border-white/10">
            <p className="text-xs text-gray-400 leading-relaxed">
              🔒 Settings is restricted to Admin users only.
            </p>
          </div>
        )}
      </div>

      <div>
        {/* Disable New Transfer for Viewer */}
        <button
          disabled={!isAdmin}
          className={`w-full py-3 rounded-xl font-semibold transition-all ${
            isAdmin
              ? "bg-blue-600 hover:bg-blue-500 text-white"
              : "bg-gray-700 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isAdmin ? "+ New Transfer" : "🔒 New Transfer"}
        </button>
        {!isAdmin && (
          <p className="text-xs text-gray-500 text-center mt-2">
            Admin access required
          </p>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

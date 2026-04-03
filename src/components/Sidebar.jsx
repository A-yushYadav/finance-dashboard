import { LayoutDashboard, ArrowLeftRight, TrendingUp, Settings } from "lucide-react";

const Sidebar = ({ activePage, setActivePage }) => {
    const menuItems = [
        { label: "Dashboard", icon: LayoutDashboard },
        { label: "Transactions", icon: ArrowLeftRight },
        { label: "Insights", icon: TrendingUp },
        { label: "Settings", icon: Settings },
    ];

    return (
        <div className="w-64 h-screen bg-[#0f172a] text-white flex flex-col justify-between p-6">
            <div>
                <div className="mb-10">
                    <h2 className="text-xl font-semibold">Private Bank</h2>
                    <p className="text-sm text-gray-400">Wealth Management</p>
                </div>

                <nav className="flex flex-col gap-2">
                    {menuItems.map(({ label, icon: Icon }) => (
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
            </div>

            <div>
                <button className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-semibold transition-all">
                    + New Transfer
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
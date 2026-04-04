import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/Dashboard";
import Transactions from "../pages/Transactions";
import Insights from "../pages/Insights";
import Settings from "../pages/Settings";

const MainLayout = () => {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [role, setRole] = useState("Admin"); // "Admin" | "Viewer"
  const [searchQuery, setSearchQuery] = useState("");

  // Reset search when page changes
  const handlePageChange = (page) => {
    setActivePage(page);
    setSearchQuery("");
    setSidebarOpen(false);
  };

  const pageMap = {
    Dashboard: <Dashboard />,
    Transactions: <Transactions searchQuery={searchQuery} />,
    Insights: <Insights />,
    Settings: <Settings />,
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">

      {/* Mobile overlay backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 md:z-auto h-full transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <Sidebar
          activePage={activePage}
          setActivePage={handlePageChange}
          role={role}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden w-0 min-w-0">
        <Navbar
          activePage={activePage}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          role={role}
          onRoleChange={setRole}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <div className="flex-1 p-4 md:p-6 overflow-auto">
          {pageMap[activePage]}
        </div>
      </div>

    </div>
  );
};

export default MainLayout;

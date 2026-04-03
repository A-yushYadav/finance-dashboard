import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/Dashboard";
import Transactions from "../pages/Transactions";
import Insights from "../pages/Insights";
import Settings from "../pages/Settings";

const pageMap = {
  Dashboard: <Dashboard />,
  Transactions: <Transactions />,
  Insights: <Insights />,
  Settings: <Settings />,
};

const MainLayout = () => {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar activePage={activePage} />

        <div className="flex-1 p-6 overflow-auto">
          {pageMap[activePage]}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
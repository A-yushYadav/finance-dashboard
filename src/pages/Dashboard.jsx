import StatsCards from "../components/StatsCards";
import QuickActions from "../components/QuickActions";
import SpendingAnalytics from "../components/SpendingAnalytics";
import SmartInsights from "../components/SmartInsights";
import DashboardHeader from "../components/DashboardHeader";
import RecentTransactions from "../components/RecentTransactions";

const Dashboard = () => {
  return (
    <div className="space-y-6">

      {/* Row 1: Header */}
      <DashboardHeader />

      {/* Row 2: Stats Cards */}
      <StatsCards />

      {/* Row 3: Quick Actions + Spending Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">

        {/* Left column: Quick Actions + Smart Insights stacked */}
        <div className="flex flex-col gap-6">
          <QuickActions />
          <SmartInsights className="flex-1" />
        </div>

        {/* Right column: Spending Analytics */}
        <div className="xl:col-span-2">
          <SpendingAnalytics />
        </div>

      </div>

      {/* Row 4: Recent Transactions */}
      <RecentTransactions />

    </div>
  );
};

export default Dashboard;
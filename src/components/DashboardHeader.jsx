const DashboardHeader = () => {
  return (
    <div className="flex items-start justify-between">

      {/* Left: Title + subtitle */}
      <div>
        {/* <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1> */}
        <p className="text-sm text-gray-500 mt-1">
          Welcome back, your wealth is growing at{" "}
          <span className="text-green-500 font-semibold">12.4%</span>{" "}
          annually.
        </p>
      </div>

      {/* Right: Live Market badge */}
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
        {/* Pulsing green dot */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span className="text-xs font-semibold text-gray-600 tracking-wide">
          LIVE MARKET
        </span>
      </div>

    </div>
  );
};

export default DashboardHeader;
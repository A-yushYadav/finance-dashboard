const periods = ["Monthly", "Quarterly", "Yearly"];

const InsightsHeader = ({ activePeriod, setActivePeriod }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">

      {/* Left: Title + subtitle */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Spending Insights</h1>
        <p className="text-sm text-gray-400 mt-1">
          Personalized financial breakdown for October 2023
        </p>
      </div>

      {/* Right: Period toggle */}
      <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 shadow-sm self-start">
        {periods.map((period) => (
          <button
            key={period}
            onClick={() => setActivePeriod(period)}
            className={`px-3 md:px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activePeriod === period
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {period}
          </button>
        ))}
      </div>

    </div>
  );
};

export default InsightsHeader;

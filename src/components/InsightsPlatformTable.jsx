import { Download, TrendingUp, TrendingDown, Minus } from "lucide-react";

const platforms = [
  {
    name: "Zomato",
    category: "Food Delivery",
    volume: "12 Transactions",
    amount: "₹12,450",
    trend: 18,
    trendType: "up",
  },
  {
    name: "Amazon India",
    category: "Shopping",
    volume: "4 Transactions",
    amount: "₹8,900",
    trend: 5,
    trendType: "down",
  },
  {
    name: "Zerodha",
    category: "Investments",
    volume: "2 Transactions",
    amount: "₹25,000",
    trend: 0,
    trendType: "neutral",
  },
  {
    name: "Airtel Postpaid",
    category: "Utilities",
    volume: "1 Transaction",
    amount: "₹1,899",
    trend: 2,
    trendType: "down",
  },
];

const TrendBadge = ({ trend, trendType }) => {
  if (trendType === "up") {
    return (
      <div className="flex items-center gap-1 text-orange-500">
        <TrendingUp size={13} />
        <span className="text-xs font-semibold">{trend}%</span>
      </div>
    );
  }
  if (trendType === "down") {
    return (
      <div className="flex items-center gap-1 text-green-500">
        <TrendingDown size={13} />
        <span className="text-xs font-semibold">{trend}%</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1 text-gray-400">
      <Minus size={13} />
      <span className="text-xs font-semibold">0%</span>
    </div>
  );
};

const InsightsPlatformTable = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-800">Spending by Platform</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Breakdown of digital transactions across Indian services
          </p>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-medium text-gray-600 transition-all">
          <Download size={13} />
          Export Data
        </button>
      </div>

      {/* Table */}
      <div>
        {/* Column Headers */}
        <div className="grid grid-cols-12 px-3 py-2 border-b border-gray-100">
          <div className="col-span-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Platform</p>
          </div>
          <div className="col-span-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Category</p>
          </div>
          <div className="col-span-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Volume</p>
          </div>
          <div className="col-span-2 text-right">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Amount</p>
          </div>
          <div className="col-span-1 text-right">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Trend</p>
          </div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-50">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className="grid grid-cols-12 px-3 py-3.5 hover:bg-gray-50 transition-all cursor-pointer items-center"
            >
              <div className="col-span-3">
                <p className="text-sm font-medium text-gray-800">{platform.name}</p>
              </div>
              <div className="col-span-3">
                <p className="text-sm text-gray-500">{platform.category}</p>
              </div>
              <div className="col-span-3">
                <p className="text-sm text-gray-500">{platform.volume}</p>
              </div>
              <div className="col-span-2 text-right">
                <p className="text-sm font-semibold text-gray-800">{platform.amount}</p>
              </div>
              <div className="col-span-1 flex justify-end">
                <TrendBadge trend={platform.trend} trendType={platform.trendType} />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default InsightsPlatformTable;
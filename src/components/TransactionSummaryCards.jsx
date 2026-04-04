import { TrendingUp } from "lucide-react";

const TransactionSummaryCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

      {/* Monthly Spends */}
      <div className="bg-white rounded-2xl shadow-sm px-5 py-4 flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Monthly Spends</p>
        <p className="text-2xl font-bold text-gray-900">₹ 84,230</p>
        <div className="flex items-center gap-2">
          <TrendingUp size={13} className="text-orange-400" />
          <span className="text-sm font-semibold text-orange-400">+12%</span>
          <span className="text-sm text-gray-400">vs last month</span>
        </div>
      </div>

      {/* Most Used Method */}
      <div className="bg-white rounded-2xl shadow-sm px-5 py-4 flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Most Used Method</p>
        <p className="text-2xl font-bold text-gray-900">UPI (62%)</p>
        <div className="flex flex-col gap-1">
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: "62%" }} />
          </div>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>UPI</span>
            <span>62% of transactions</span>
          </div>
        </div>
      </div>

      {/* Credit Score */}
      <div className="bg-blue-600 rounded-2xl shadow-sm px-5 py-4 flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-widest text-blue-200 uppercase">Credit Score Impact</p>
        <p className="text-2xl font-bold text-white">Excellent</p>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
            <TrendingUp size={11} className="text-white" />
          </div>
          <span className="text-sm text-blue-100">Consistent EMI payments</span>
        </div>
      </div>

    </div>
  );
};

export default TransactionSummaryCards;
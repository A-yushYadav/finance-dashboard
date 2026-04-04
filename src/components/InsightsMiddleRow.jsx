import { ArrowLeftRight, TrendingUp, UtensilsCrossed, PiggyBank } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";

const savingsData = [
  { month: "JUN", value: 18000 },
  { month: "JUL", value: 22000 },
  { month: "AUG", value: 28000 },
  { month: "SEP", value: 32000, highlight: true },
  { month: "OCT", value: 38500, highlight: true },
];

const insights = [
  {
    icon: UtensilsCrossed,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    borderColor: "border-l-orange-400",
    title: "Dining Alert",
    desc: '"You spent 25% more on Food & Dining compared to last month."',
  },
  {
    icon: TrendingUp,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    borderColor: "border-l-blue-400",
    title: "Portfolio Growth",
    desc: '"Your SIP investment grew by 10% — consistent wealth building!"',
  },
  {
    icon: PiggyBank,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    borderColor: "border-l-blue-400",
    title: "Savings Goal",
    desc: '"Reduce Swiggy/Zomato spends to save ₹2,000 extra this month."',
    link: "Set Budget Limit",
  },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-3 py-2 text-xs">
        <p className="font-semibold text-gray-700">₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const InsightsMiddleRow = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

      {/* Card 1: UPI vs Card */}
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-800">UPI vs Card</h3>
          <ArrowLeftRight size={16} className="text-blue-500" />
        </div>

        {/* UPI */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">⊞</span>
              <span className="text-sm text-gray-700">UPI Payments</span>
            </div>
            <span className="text-sm font-semibold text-gray-800">₹52,400</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: "74%" }} />
          </div>
        </div>

        {/* Card */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">💳</span>
              <span className="text-sm text-gray-700">Card Spending</span>
            </div>
            <span className="text-sm font-semibold text-gray-800">₹18,200</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-300 rounded-full" style={{ width: "26%" }} />
          </div>
        </div>
      </div>

      {/* Card 2: Savings Trend */}
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-800">Savings Trend</h3>
          <span className="text-xs font-semibold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">
            +12.4%
          </span>
        </div>
        <p className="text-xs text-gray-400">
          You saved more than 65% of your peers this month.
        </p>

        {/* Bar chart */}
        <ResponsiveContainer width="100%" height={100}>
          <BarChart data={savingsData} barSize={20} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#9CA3AF" }} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {savingsData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.highlight ? "#3B82F6" : "#BFDBFE"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Bottom stats */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Current Month</p>
            <p className="text-base font-bold text-gray-800 mt-0.5">₹32,000</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Projected Savings</p>
            <p className="text-base font-bold text-gray-800 mt-0.5">₹38,500</p>
          </div>
        </div>
      </div>

      {/* Card 3: Smart Insights */}
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
        <h3 className="text-sm font-semibold text-gray-800">Smart Insights</h3>

        <div className="flex flex-col gap-3">
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <div
                key={index}
                className={`flex items-start gap-3 border-l-4 pl-3 py-1 ${insight.borderColor}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${insight.iconBg}`}>
                  <Icon size={14} className={insight.iconColor} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{insight.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{insight.desc}</p>
                  {insight.link && (
                    <button className="text-xs text-blue-500 font-medium mt-1 hover:underline">
                      {insight.link}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default InsightsMiddleRow;
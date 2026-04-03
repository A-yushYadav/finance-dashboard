import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from "recharts";

const monthlyData = [
  { month: "JAN", amount: 45000 },
  { month: "FEB", amount: 38000 },
  { month: "MAR", amount: 52000 },
  { month: "APR", amount: 41000 },
  { month: "MAY", amount: 60000 },
  { month: "JUN", amount: 84200 },
];

const paymentModes = [
  { name: "UPI",  value: 60, color: "#3B82F6" },
  { name: "Card", value: 30, color: "#1E293B" },
  { name: "Cash", value: 10, color: "#EF4444" },
];

const ACTIVE_COLOR = "#3B82F6";
const INACTIVE_COLOR = "#BFDBFE";

const DonutChart = ({ data }) => {
  const size = 130;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 48;
  const innerRadius = 32;

  let cumulative = 0;
  const slices = data.map((d) => {
    const start = cumulative;
    cumulative += d.value;
    return { ...d, start, end: cumulative };
  });

  const polarToCartesian = (cx, cy, r, angleDeg) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const describeArc = (cx, cy, r, startAngle, endAngle) => {
    const s = polarToCartesian(cx, cy, r, startAngle);
    const e = polarToCartesian(cx, cy, r, endAngle);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
  };

  return (
    <svg width={size} height={size}>
      {slices.map((slice, i) => {
        const startAngle = (slice.start / 100) * 360;
        const endAngle = (slice.end / 100) * 360;
        const outerPath = describeArc(cx, cy, radius, startAngle, endAngle - 0.5);
        const innerStart = polarToCartesian(cx, cy, innerRadius, endAngle - 0.5);
        const innerEnd = polarToCartesian(cx, cy, innerRadius, startAngle);
        const largeArc = endAngle - startAngle > 180 ? 1 : 0;
        return (
          <path
            key={i}
            d={`${outerPath} L ${innerStart.x} ${innerStart.y} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerEnd.x} ${innerEnd.y} Z`}
            fill={slice.color}
          />
        );
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="11" fill="#6B7280">Total</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="13" fontWeight="600" fill="#111827">100%</text>
    </svg>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg">
        <p className="font-semibold">₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const SpendingAnalytics = () => {
  const maxAmount = Math.max(...monthlyData.map((d) => d.amount));

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4 h-full">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800">Spending Analytics</h3>
        <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-medium">
          Last 6 Months
        </span>
      </div>

      {/* Charts row */}
      <div className="flex gap-6 flex-1">

        {/* Bar Chart */}
        <div className="flex-1 flex flex-col gap-2">
          <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Monthly Trend</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData} barSize={24} margin={{ top: 8, right: 0, left: -28, bottom: 0 }}>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#9CA3AF" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "#9CA3AF" }}
                tickFormatter={(v) => `${v / 1000}k`}
              />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                {monthlyData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.amount === maxAmount ? ACTIVE_COLOR : INACTIVE_COLOR}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Divider */}
        <div className="w-px bg-gray-100 self-stretch" />

        {/* Donut Chart */}
        <div className="flex flex-col gap-2 items-center justify-center min-w-[160px]">
          <p className="text-xs text-gray-400 font-medium tracking-wide uppercase self-start">Payment Modes</p>
          <div className="flex items-center gap-4">
            <DonutChart data={paymentModes} />
            <div className="flex flex-col gap-2">
              {paymentModes.map((mode) => (
                <div key={mode.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: mode.color }} />
                  <span className="text-xs text-gray-500">{mode.name} ({mode.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SpendingAnalytics;
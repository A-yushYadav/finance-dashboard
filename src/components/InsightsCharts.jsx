import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";

const monthlyData = [
  { month: "MAY", current: 52000, previous: 48000 },
  { month: "JUN", current: 61000, previous: 54000 },
  { month: "JUL", current: 55000, previous: 58000 },
  { month: "AUG", current: 67000, previous: 60000 },
  { month: "SEP", current: 72000, previous: 65000 },
  { month: "OCT", current: 84200, previous: 70000 },
];

const categories = [
  { name: "Food & Dining", percent: 42, color: "#3B82F6" },
  { name: "Investments",   percent: 28, color: "#93C5FD" },
  { name: "Others",        percent: 30, color: "#E5E7EB" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3 text-xs">
        <p className="font-semibold text-gray-700 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>
            {p.name}: ₹{p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// SVG donut chart
const DonutChart = () => {
  const size = 160;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 60;
  const inner = 42;

  let cumulative = 0;
  const slices = categories.map((c) => {
    const start = cumulative;
    cumulative += c.percent;
    return { ...c, start, end: cumulative };
  });

  const polar = (cx, cy, r, angle) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const arc = (cx, cy, r, startAngle, endAngle) => {
    const s = polar(cx, cy, r, startAngle);
    const e = polar(cx, cy, r, endAngle);
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${endAngle - startAngle > 180 ? 1 : 0} 1 ${e.x} ${e.y}`;
  };

  return (
    <svg width={size} height={size}>
      {slices.map((slice, i) => {
        const sa = (slice.start / 100) * 360;
        const ea = (slice.end / 100) * 360;
        const outerArc = arc(cx, cy, radius, sa, ea - 0.5);
        const is = polar(cx, cy, inner, ea - 0.5);
        const ie = polar(cx, cy, inner, sa);
        const large = ea - sa > 180 ? 1 : 0;
        return (
          <path
            key={i}
            d={`${outerArc} L ${is.x} ${is.y} A ${inner} ${inner} 0 ${large} 0 ${ie.x} ${ie.y} Z`}
            fill={slice.color}
          />
        );
      })}
      {/* Center text */}
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize="15" fontWeight="700" fill="#111827">₹84.2k</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="9" fill="#9CA3AF" letterSpacing="1">TOTAL SPENT</text>
    </svg>
  );
};

const InsightsCharts = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

      {/* Left: Line Chart */}
      <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-800">Monthly Spending Comparison</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span className="text-xs text-gray-500">Current Period</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              <span className="text-xs text-gray-500">Previous</span>
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthlyData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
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
              tickFormatter={(v) => `₹${v / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="current"
              name="Current"
              stroke="#3B82F6"
              strokeWidth={2.5}
              dot={{ fill: "#3B82F6", r: 4, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="previous"
              name="Previous"
              stroke="#E5E7EB"
              strokeWidth={2}
              dot={{ fill: "#E5E7EB", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Right: Donut Chart */}
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-gray-800">Category Breakdown</h3>

        {/* Donut */}
        <div className="flex justify-center">
          <DonutChart />
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2.5">
          {categories.map((cat) => (
            <div key={cat.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-sm text-gray-600">{cat.name}</span>
              </div>
              <span className="text-sm font-semibold text-gray-700">{cat.percent}%</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default InsightsCharts;
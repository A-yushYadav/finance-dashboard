import { Wallet, ShoppingCart, BadgeDollarSign, Clock } from "lucide-react";

const stats = [
  {
    badge: "SAVINGS",
    badgeColor: "bg-blue-100 text-blue-600",
    icon: Wallet,
    iconBg: "bg-blue-600",
    iconColor: "text-white",
    label: "Total Balance",
    value: "₹42,85,000",
    sub: "+₹1,25,000 this week",
    subColor: "text-green-600",
    subIcon: "↑",
    cardBg: "bg-blue-600",
    dark: true,
  },
  {
    badge: "OUTFLOW",
    badgeColor: "bg-orange-100 text-orange-500",
    icon: ShoppingCart,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    label: "Monthly Expenses",
    value: "₹84,200",
    sub: "12% above budget",
    subColor: "text-orange-500",
    subIcon: "⚠",
    cardBg: "bg-white",
    dark: false,
  },
  {
    badge: "INFLOW",
    badgeColor: "bg-blue-100 text-blue-500",
    icon: BadgeDollarSign,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    label: "Monthly Income",
    value: "₹3,50,000",
    sub: "Salary Credited",
    subColor: "text-green-600",
    subIcon: "✓",
    cardBg: "bg-white",
    dark: false,
  },
  {
    badge: "UPCOMING",
    badgeColor: "bg-purple-100 text-purple-500",
    icon: Clock,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-500",
    label: "EMI Due",
    value: "₹1,15,000",
    sub: "Due in 4 days",
    subColor: "text-gray-400",
    subIcon: "",
    cardBg: "bg-white",
    dark: false,
  },
];

const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const isDark = stat.dark;

        return (
          <div
            key={stat.label}
            className={`rounded-2xl p-5 shadow-sm flex flex-col gap-3 ${stat.cardBg} ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            {/* Top row: icon + badge */}
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.iconBg}`}>
                <Icon size={20} className={stat.iconColor} />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full tracking-wide ${stat.badgeColor}`}>
                {stat.badge}
              </span>
            </div>

            {/* Label */}
            <p className={`text-sm ${isDark ? "text-blue-100" : "text-gray-400"}`}>
              {stat.label}
            </p>

            {/* Value */}
            <p className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>
              {stat.value}
            </p>

            {/* Sub text */}
            <p className={`text-xs font-medium flex items-center gap-1 ${stat.subColor}`}>
              {stat.subIcon && <span>{stat.subIcon}</span>}
              {stat.sub}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
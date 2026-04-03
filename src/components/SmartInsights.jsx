import { TrendingUp, Tag } from "lucide-react";

const insights = [
  {
    icon: TrendingUp,
    iconColor: "text-orange-400",
    text: (
      <>
        UPI spending increased by{" "}
        <span className="text-orange-400 font-semibold">15%</span>{" "}
        compared to last month.
      </>
    ),
  },
  {
    icon: Tag,
    iconColor: "text-blue-400",
    text: (
      <>
        You saved{" "}
        <span className="text-blue-400 font-semibold">₹5,000</span>{" "}
        this month by using dining offers.
      </>
    ),
  },
];

const SmartInsights = ({ className = "" }) => {
  return (
    <div className={`bg-[#1e293b] rounded-2xl p-5 flex flex-col gap-4 ${className}`}>

      {/* Header */}
      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
        Smart Insights
      </p>

      {/* Insight rows */}
      <div className="flex flex-col gap-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="flex items-start gap-3">
              {/* Icon */}
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                <Icon size={16} className={insight.iconColor} />
              </div>
              {/* Text */}
              <p className="text-sm text-gray-300 leading-relaxed">
                {insight.text}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default SmartInsights;
import { ScanLine, Smartphone, FileText } from "lucide-react";

const actions = [
  {
    icon: ScanLine,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Pay via UPI",
    desc: "Scan & Pay instantly",
  },
  {
    icon: Smartphone,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Mobile Recharge",
    desc: "Jio, Airtel, Vi",
  },
  {
    icon: FileText,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    title: "Pay Bills",
    desc: "Electricity, Water, Gas",
  },
];

const QuickActions = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
      <h3 className="text-base font-semibold text-gray-800">Quick Actions</h3>

      <div className="flex flex-col gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.title}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-left w-full"
            >
              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${action.iconBg}`}>
                <Icon size={18} className={action.iconColor} />
              </div>

              {/* Text */}
              <div>
                <p className="text-sm font-medium text-gray-800">{action.title}</p>
                <p className="text-xs text-gray-400">{action.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
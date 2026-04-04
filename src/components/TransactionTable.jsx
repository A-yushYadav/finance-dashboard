import { UtensilsCrossed, Smartphone, Car, ShoppingBag, Pizza } from "lucide-react";

const transactions = [
  {
    icon: UtensilsCrossed, iconBg: "bg-orange-100", iconColor: "text-orange-500",
    name: "Swiggy", category: "Groceries", tag: "Order #SW7721",
    date: "Oct 24, 2023", time: "08:45 PM",
    method: "UPI", amount: "₹ 1,240.50", status: "PENDING", statusColor: "text-orange-500",
  },
  {
    icon: Smartphone, iconBg: "bg-blue-100", iconColor: "text-blue-500",
    name: "Reliance Digital", category: "EMI", tag: "Monthly Installment",
    date: "Oct 22, 2023", time: "11:15 AM",
    method: "Card • 4211", amount: "₹ 45,900.00", status: "SUCCESS", statusColor: "text-green-500",
  },
  {
    icon: Car, iconBg: "bg-gray-100", iconColor: "text-gray-600",
    name: "Uber India", category: "Fuel & Travel", tag: "Personal Trip",
    date: "Oct 21, 2023", time: "09:30 AM",
    method: "UPI", amount: "₹ 482.00", status: "SUCCESS", statusColor: "text-green-500",
  },
  {
    icon: ShoppingBag, iconBg: "bg-yellow-100", iconColor: "text-yellow-600",
    name: "Amazon.in", category: "Rent & Lifestyle", tag: "Electronics",
    date: "Oct 20, 2023", time: "02:22 PM",
    method: "Net Banking", amount: "₹ 2,499.00", status: "SUCCESS", statusColor: "text-green-500",
  },
  {
    icon: Pizza, iconBg: "bg-red-100", iconColor: "text-red-500",
    name: "Zomato", category: "Groceries", tag: "Dinner Order",
    date: "Oct 19, 2023", time: "09:10 PM",
    method: "UPI", amount: "₹ 865.00", status: "SUCCESS", statusColor: "text-green-500",
  },
];

const TransactionTable = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

      {/* Desktop Header - hidden on mobile */}
      <div className="hidden md:grid grid-cols-12 px-5 py-2.5 border-b border-gray-100 bg-gray-50">
        <div className="col-span-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Merchant & Category</p>
        </div>
        <div className="col-span-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Date & Time</p>
        </div>
        <div className="col-span-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Method</p>
        </div>
        <div className="col-span-2 text-right">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Amount</p>
        </div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-gray-50">
        {transactions.map((tx, index) => {
          const Icon = tx.icon;
          return (
            <div key={index} className="hover:bg-gray-50 transition-all cursor-pointer">

              {/* Mobile layout */}
              <div className="flex md:hidden items-center gap-3 px-4 py-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tx.iconBg}`}>
                  <Icon size={16} className={tx.iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-800 truncate">{tx.name}</p>
                    <p className="text-sm font-bold text-gray-800 shrink-0">{tx.amount}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-xs text-gray-400 truncate">{tx.category} • {tx.date}</p>
                    <p className={`text-[10px] font-semibold tracking-wider shrink-0 ${tx.statusColor}`}>
                      {tx.status}
                    </p>
                  </div>
                </div>
              </div>

              {/* Desktop layout */}
              <div className="hidden md:grid grid-cols-12 px-5 py-3 items-center">
                <div className="col-span-5 flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tx.iconBg}`}>
                    <Icon size={16} className={tx.iconColor} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{tx.name}</p>
                    <p className="text-xs text-gray-400">{tx.category} • {tx.tag}</p>
                  </div>
                </div>
                <div className="col-span-3">
                  <p className="text-sm text-gray-700">{tx.date}</p>
                  <p className="text-xs text-gray-400">{tx.time}</p>
                </div>
                <div className="col-span-2">
                  <span className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-600">
                    {tx.method}
                  </span>
                </div>
                <div className="col-span-2 text-right">
                  <p className="text-sm font-bold text-gray-800">{tx.amount}</p>
                  <p className={`text-[10px] font-semibold tracking-wider mt-0.5 ${tx.statusColor}`}>
                    {tx.status}
                  </p>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TransactionTable;

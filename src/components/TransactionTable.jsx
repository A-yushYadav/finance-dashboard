import { UtensilsCrossed, Smartphone, Car, ShoppingBag, Pizza } from "lucide-react";

const transactions = [
  {
    icon: UtensilsCrossed,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    name: "Swiggy",
    category: "Groceries",
    tag: "Order #SW7721",
    date: "Oct 24, 2023",
    time: "08:45 PM",
    method: "UPI",
    amount: "₹ 1,240.50",
    status: "PENDING",
    statusColor: "text-orange-500",
  },
  {
    icon: Smartphone,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-500",
    name: "Reliance Digital",
    category: "EMI",
    tag: "Monthly Installment",
    date: "Oct 22, 2023",
    time: "11:15 AM",
    method: "Card • 4211",
    amount: "₹ 45,900.00",
    status: "SUCCESS",
    statusColor: "text-green-500",
  },
  {
    icon: Car,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600",
    name: "Uber India",
    category: "Fuel & Travel",
    tag: "Personal Trip",
    date: "Oct 21, 2023",
    time: "09:30 AM",
    method: "UPI",
    amount: "₹ 482.00",
    status: "SUCCESS",
    statusColor: "text-green-500",
  },
  {
    icon: ShoppingBag,
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    name: "Amazon.in",
    category: "Rent & Lifestyle",
    tag: "Electronics",
    date: "Oct 20, 2023",
    time: "02:22 PM",
    method: "Net Banking",
    amount: "₹ 2,499.00",
    status: "SUCCESS",
    statusColor: "text-green-500",
  },
  {
    icon: Pizza,
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
    name: "Zomato",
    category: "Groceries",
    tag: "Dinner Order",
    date: "Oct 19, 2023",
    time: "09:10 PM",
    method: "UPI",
    amount: "₹ 865.00",
    status: "SUCCESS",
    statusColor: "text-green-500",
  },
];

const TransactionTable = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

      {/* Scroll Wrapper (prevents breaking) */}
      <div className="overflow-x-auto">

        {/* Header */}
        <div className="flex items-center px-6 py-3 bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase tracking-wide gap-4 whitespace-nowrap">
          <div className="w-[45%] min-w-[300px]">Merchant & Category</div>
          <div className="w-[25%] min-w-[180px]">Date & Time</div>
          <div className="w-[15%] min-w-[140px]">Method</div>
          <div className="w-[15%] min-w-[140px] text-right">Amount</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-100">
          {transactions.map((tx, index) => {
            const Icon = tx.icon;
            return (
              <div
                key={index}
                className="flex items-center px-6 py-4 gap-4 hover:bg-gray-50 transition whitespace-nowrap"
              >

                {/* Merchant */}
                <div className="w-[45%] min-w-[300px] flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tx.iconBg}`}>
                    <Icon size={18} className={tx.iconColor} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-900">{tx.name}</p>
                    <p className="text-xs text-gray-500">
                      {tx.category} • {tx.tag}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div className="w-[25%] min-w-[180px]">
                  <p className="text-sm text-gray-700">{tx.date}</p>
                  <p className="text-xs text-gray-500">{tx.time}</p>
                </div>

                {/* Method */}
                <div className="w-[15%] min-w-[140px]">
                  <span className="inline-block px-3 py-1 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-700">
                    {tx.method}
                  </span>
                </div>

                {/* Amount */}
                <div className="w-[15%] min-w-[140px] text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {tx.amount}
                  </p>
                  <p className={`text-xs mt-0.5 ${tx.statusColor}`}>
                    {tx.status}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default TransactionTable;
const transactions = [
  {
    name: "Swiggy Delivery",
    date: "24 Oct, 2023 • 08:30 PM",
    amount: "-₹1,240",
    amountColor: "text-red-500",
    method: "UPI • HDFC BANK",
    bg: "bg-orange-100",
    initials: "S",
    initialsColor: "text-orange-500",
  },
  {
    name: "Zomato Limited",
    date: "24 Oct, 2023 • 12:15 PM",
    amount: "-₹860",
    amountColor: "text-red-500",
    method: "CREDIT CARD • ICICI",
    bg: "bg-red-100",
    initials: "Z",
    initialsColor: "text-red-500",
  },
  {
    name: "Uber India",
    date: "23 Oct, 2023 • 06:45 PM",
    amount: "-₹420",
    amountColor: "text-red-500",
    method: "UPI • PHONEPE",
    bg: "bg-gray-900",
    initials: "U",
    initialsColor: "text-white",
  },
  {
    name: "Amazon Pay",
    date: "22 Oct, 2023 • 10:20 AM",
    amount: "-₹12,499",
    amountColor: "text-red-500",
    method: "DEBIT CARD • SBI",
    bg: "bg-yellow-100",
    initials: "A",
    initialsColor: "text-yellow-700",
  },
  {
    name: "Salary Credit • Google India",
    date: "21 Oct, 2023 • 09:00 AM",
    amount: "+₹3,50,000",
    amountColor: "text-green-500",
    method: "NEFT TRANSFER",
    bg: "bg-blue-100",
    initials: "+",
    initialsColor: "text-blue-600",
  },
];

const RecentTransactions = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800 underline underline-offset-4">
          Recent Transactions
        </h3>
        <button className="text-xs font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-all">
          View All Activity
        </button>
      </div>

      {/* Transaction rows */}
      <div className="flex flex-col divide-y divide-gray-50">
        {transactions.map((tx, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-3 hover:bg-gray-50 px-2 rounded-xl transition-all cursor-pointer"
          >
            {/* Left: Avatar + name + date */}
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-semibold text-sm ${tx.bg} ${tx.initialsColor}`}
              >
                {tx.initials}
              </div>

              {/* Name + date */}
              <div>
                <p className="text-sm font-medium text-gray-800">{tx.name}</p>
                <p className="text-xs text-gray-400">{tx.date}</p>
              </div>
            </div>

            {/* Right: Amount + method */}
            <div className="text-right">
              <p className={`text-sm font-bold ${tx.amountColor}`}>
                {tx.amount}
              </p>
              <p className="text-[10px] text-gray-400 tracking-wide font-medium uppercase mt-0.5">
                {tx.method}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default RecentTransactions;
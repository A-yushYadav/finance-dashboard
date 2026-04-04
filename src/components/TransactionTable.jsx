import { useState, useMemo, useEffect } from "react";
import { UtensilsCrossed, Smartphone, Car, ShoppingBag, Pizza, Zap, Home, Dumbbell, Plane, Coffee, Wifi, Fuel, ChevronLeft, ChevronRight } from "lucide-react";

const PER_PAGE = 8;

const ALL_TRANSACTIONS = [
  { icon: UtensilsCrossed, iconBg: "bg-orange-100", iconColor: "text-orange-500", name: "Swiggy", category: "Groceries", tag: "Order #SW7721", date: "Oct 24, 2023", time: "08:45 PM", daysAgo: 1, method: "UPI", rawMethod: "UPI", amount: "₹ 1,240.50", status: "PENDING", statusColor: "text-orange-500" },
  { icon: Pizza, iconBg: "bg-red-100", iconColor: "text-red-500", name: "Zomato", category: "Groceries", tag: "Dinner Order", date: "Oct 19, 2023", time: "09:10 PM", daysAgo: 6, method: "UPI", rawMethod: "UPI", amount: "₹ 865.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Coffee, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", name: "Starbucks", category: "Groceries", tag: "Morning Coffee", date: "Oct 15, 2023", time: "09:00 AM", daysAgo: 10, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 620.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: UtensilsCrossed, iconBg: "bg-orange-100", iconColor: "text-orange-500", name: "Blinkit", category: "Groceries", tag: "Grocery Delivery", date: "Oct 10, 2023", time: "11:30 AM", daysAgo: 15, method: "UPI", rawMethod: "UPI", amount: "₹ 1,890.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Pizza, iconBg: "bg-red-100", iconColor: "text-red-500", name: "Dominos", category: "Groceries", tag: "Weekend Order", date: "Sep 28, 2023", time: "07:45 PM", daysAgo: 27, method: "UPI", rawMethod: "UPI", amount: "₹ 749.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Coffee, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", name: "Cafe Coffee Day", category: "Groceries", tag: "Team Lunch", date: "Sep 20, 2023", time: "01:15 PM", daysAgo: 35, method: "Cash", rawMethod: "Cash", amount: "₹ 1,200.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Smartphone, iconBg: "bg-blue-100", iconColor: "text-blue-500", name: "Reliance Digital", category: "EMI", tag: "Monthly Installment", date: "Oct 22, 2023", time: "11:15 AM", daysAgo: 3, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 45,900.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Home, iconBg: "bg-green-100", iconColor: "text-green-600", name: "HDFC Home Loan", category: "EMI", tag: "Monthly EMI", date: "Oct 5, 2023", time: "10:00 AM", daysAgo: 20, method: "Net Banking", rawMethod: "Net Banking", amount: "₹ 28,500.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Smartphone, iconBg: "bg-blue-100", iconColor: "text-blue-500", name: "Bajaj Finance", category: "EMI", tag: "Laptop EMI", date: "Sep 25, 2023", time: "09:00 AM", daysAgo: 30, method: "Debit Card", rawMethod: "Debit Card", amount: "₹ 5,200.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Smartphone, iconBg: "bg-purple-100", iconColor: "text-purple-500", name: "Apple EMI", category: "EMI", tag: "iPhone 15 Pro", date: "Sep 10, 2023", time: "12:00 PM", daysAgo: 45, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 9,999.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Car, iconBg: "bg-gray-100", iconColor: "text-gray-600", name: "Uber India", category: "Fuel & Travel", tag: "Personal Trip", date: "Oct 21, 2023", time: "09:30 AM", daysAgo: 4, method: "UPI", rawMethod: "UPI", amount: "₹ 482.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Fuel, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", name: "Indian Oil", category: "Fuel & Travel", tag: "Petrol Fill", date: "Oct 18, 2023", time: "08:00 AM", daysAgo: 7, method: "UPI", rawMethod: "UPI", amount: "₹ 2,500.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Plane, iconBg: "bg-sky-100", iconColor: "text-sky-500", name: "IndiGo Airlines", category: "Fuel & Travel", tag: "Bangalore Trip", date: "Oct 12, 2023", time: "06:00 AM", daysAgo: 13, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 8,450.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Car, iconBg: "bg-gray-100", iconColor: "text-gray-600", name: "Rapido", category: "Fuel & Travel", tag: "Office Commute", date: "Oct 3, 2023", time: "08:30 AM", daysAgo: 22, method: "UPI", rawMethod: "UPI", amount: "₹ 120.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Fuel, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", name: "HP Petrol Pump", category: "Fuel & Travel", tag: "Weekend Drive", date: "Sep 30, 2023", time: "11:00 AM", daysAgo: 25, method: "Cash", rawMethod: "Cash", amount: "₹ 1,800.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: ShoppingBag, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", name: "Amazon.in", category: "Rent & Lifestyle", tag: "Electronics", date: "Oct 20, 2023", time: "02:22 PM", daysAgo: 5, method: "Net Banking", rawMethod: "Net Banking", amount: "₹ 2,499.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Home, iconBg: "bg-green-100", iconColor: "text-green-600", name: "NoBroker Rent", category: "Rent & Lifestyle", tag: "October Rent", date: "Oct 1, 2023", time: "10:00 AM", daysAgo: 24, method: "Net Banking", rawMethod: "Net Banking", amount: "₹ 22,000.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Dumbbell, iconBg: "bg-purple-100", iconColor: "text-purple-500", name: "Cult.fit", category: "Rent & Lifestyle", tag: "Monthly Membership", date: "Oct 1, 2023", time: "09:00 AM", daysAgo: 24, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 2,999.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: ShoppingBag, iconBg: "bg-pink-100", iconColor: "text-pink-500", name: "Myntra", category: "Rent & Lifestyle", tag: "Festive Sale", date: "Sep 15, 2023", time: "03:45 PM", daysAgo: 40, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 4,599.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: ShoppingBag, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", name: "Flipkart", category: "Rent & Lifestyle", tag: "Big Billion Day", date: "Sep 8, 2023", time: "12:00 PM", daysAgo: 47, method: "Debit Card", rawMethod: "Debit Card", amount: "₹ 6,799.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: UtensilsCrossed, iconBg: "bg-orange-100", iconColor: "text-orange-500", name: "EazeDiner", category: "Food & Dining", tag: "Anniversary Dinner", date: "Oct 16, 2023", time: "08:30 PM", daysAgo: 9, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 3,450.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Coffee, iconBg: "bg-yellow-100", iconColor: "text-yellow-700", name: "Third Wave Coffee", category: "Food & Dining", tag: "Client Meet", date: "Oct 11, 2023", time: "11:00 AM", daysAgo: 14, method: "UPI", rawMethod: "UPI", amount: "₹ 980.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Pizza, iconBg: "bg-red-100", iconColor: "text-red-500", name: "Pizza Hut", category: "Food & Dining", tag: "Team Dinner", date: "Sep 22, 2023", time: "08:00 PM", daysAgo: 33, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 2,100.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Zap, iconBg: "bg-yellow-100", iconColor: "text-yellow-500", name: "BESCOM", category: "Rent & Lifestyle", tag: "Electricity Bill", date: "Oct 8, 2023", time: "10:15 AM", daysAgo: 17, method: "Net Banking", rawMethod: "Net Banking", amount: "₹ 1,450.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Wifi, iconBg: "bg-blue-100", iconColor: "text-blue-500", name: "Airtel Broadband", category: "Rent & Lifestyle", tag: "Monthly Plan", date: "Oct 6, 2023", time: "09:00 AM", daysAgo: 19, method: "UPI", rawMethod: "UPI", amount: "₹ 999.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Smartphone, iconBg: "bg-blue-100", iconColor: "text-blue-500", name: "Jio Recharge", category: "Rent & Lifestyle", tag: "Mobile Plan", date: "Sep 27, 2023", time: "07:00 PM", daysAgo: 28, method: "UPI", rawMethod: "UPI", amount: "₹ 299.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Zap, iconBg: "bg-yellow-100", iconColor: "text-yellow-500", name: "Tata Power", category: "Rent & Lifestyle", tag: "Electricity Bill", date: "Sep 5, 2023", time: "11:00 AM", daysAgo: 50, method: "Net Banking", rawMethod: "Net Banking", amount: "₹ 1,780.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Plane, iconBg: "bg-sky-100", iconColor: "text-sky-500", name: "Air India", category: "Fuel & Travel", tag: "Delhi Trip", date: "Aug 20, 2023", time: "05:00 AM", daysAgo: 65, method: "Credit Card", rawMethod: "Credit Card", amount: "₹ 12,300.00", status: "SUCCESS", statusColor: "text-green-500" },
  { icon: Car, iconBg: "bg-gray-100", iconColor: "text-gray-600", name: "Ola Cabs", category: "Fuel & Travel", tag: "Airport Drop", date: "Aug 19, 2023", time: "03:00 AM", daysAgo: 66, method: "UPI", rawMethod: "UPI", amount: "₹ 650.00", status: "SUCCESS", statusColor: "text-green-500" },
];

const getDateThreshold = (label) => ({ "Last 7 Days": 7, "Last 30 Days": 30, "Last 3 Months": 90, "Last 6 Months": 180, "This Year": 365 }[label] ?? 30);

const TransactionTable = ({ filters, searchQuery = "", onFilteredChange }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    setCurrentPage(1);
    const days = getDateThreshold(filters.date);
    const q = searchQuery.trim().toLowerCase();
    return ALL_TRANSACTIONS.filter((tx) => {
      const dateOk = tx.daysAgo <= days;
      const methodOk = filters.method === "All Methods" || tx.rawMethod === filters.method;
      const catOk = filters.category === "All Categories" || tx.category === filters.category;
      const searchOk = !q || (
        tx.name.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.rawMethod.toLowerCase().includes(q) ||
        tx.tag.toLowerCase().includes(q) ||
        tx.amount.toLowerCase().includes(q)
      );
      return dateOk && methodOk && catOk && searchOk;
    });
  }, [filters, searchQuery]);

  // Notify parent whenever filtered list changes so export always has current data
  useEffect(() => {
    if (onFilteredChange) onFilteredChange(filtered);
  }, [filtered, onFilteredChange]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const start = filtered.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
  const end = Math.min(currentPage * PER_PAGE, filtered.length);

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) { for (let i = 1; i <= totalPages; i++) pages.push(i); return pages; }
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="hidden md:grid grid-cols-12 px-5 py-2.5 border-b border-gray-100 bg-gray-50">
          <div className="col-span-5"><p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Merchant & Category</p></div>
          <div className="col-span-3"><p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Date & Time</p></div>
          <div className="col-span-2"><p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Method</p></div>
          <div className="col-span-2 text-right"><p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Amount</p></div>
        </div>

        {paginated.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">
            {searchQuery
              ? `No transactions found for "${searchQuery}".`
              : "No transactions found for the selected filters."}
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {paginated.map((tx, index) => {
              const Icon = tx.icon;
              return (
                <div key={index} className="hover:bg-gray-50 transition-all cursor-pointer">
                  {/* Mobile */}
                  <div className="flex md:hidden items-center gap-3 px-4 py-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tx.iconBg}`}><Icon size={16} className={tx.iconColor} /></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-800 truncate">{tx.name}</p>
                        <p className="text-sm font-bold text-gray-800 shrink-0">{tx.amount}</p>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <p className="text-xs text-gray-400 truncate">{tx.category} • {tx.date}</p>
                        <p className={`text-[10px] font-semibold tracking-wider shrink-0 ${tx.statusColor}`}>{tx.status}</p>
                      </div>
                    </div>
                  </div>
                  {/* Desktop */}
                  <div className="hidden md:grid grid-cols-12 px-5 py-3 items-center">
                    <div className="col-span-5 flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tx.iconBg}`}><Icon size={16} className={tx.iconColor} /></div>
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
                      <span className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-600">{tx.method}</span>
                    </div>
                    <div className="col-span-2 text-right">
                      <p className="text-sm font-bold text-gray-800">{tx.amount}</p>
                      <p className={`text-[10px] font-semibold tracking-wider mt-0.5 ${tx.statusColor}`}>{tx.status}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {filtered.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            Showing <span className="text-gray-700 font-medium">{start}–{end}</span> of <span className="text-gray-700 font-medium">{filtered.length}</span> transactions
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
              <ChevronLeft size={16} />
            </button>
            {getPageNumbers().map((page, i) =>
              page === "..." ? (
                <span key={`d${i}`} className="w-8 h-8 flex items-center justify-center text-sm text-gray-400">...</span>
              ) : (
                <button key={page} onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${page === currentPage ? "bg-blue-600 text-white" : "border border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
                  {page}
                </button>
              )
            )}
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionTable;

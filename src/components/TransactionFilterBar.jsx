import { useState } from "react";
import { Calendar, CreditCard, Tag, Download, Plus, ChevronDown } from "lucide-react";

const FilterDropdown = ({ id, icon: Icon, value, options, openId, setOpenId, onChange }) => {
  const isOpen = openId === id;
  return (
    <div className="relative">
      <button
        onClick={() => setOpenId(isOpen ? null : id)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-all whitespace-nowrap"
      >
        <Icon size={15} className="text-gray-400" />
        <span className="hidden sm:inline">{value}</span>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-[160px] py-1">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setOpenId(null); }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-all ${value === opt ? "text-blue-600 font-medium" : "text-gray-600"}`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const TransactionFilterBar = ({ filters, setFilters }) => {
  const [openId, setOpenId] = useState(null);
  const update = (key) => (val) => setFilters((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2 flex-1">
        <FilterDropdown id="date" icon={Calendar} value={filters.date} onChange={update("date")}
          options={["Last 7 Days", "Last 30 Days", "Last 3 Months", "Last 6 Months", "This Year"]}
          openId={openId} setOpenId={setOpenId} />
        <FilterDropdown id="method" icon={CreditCard} value={filters.method} onChange={update("method")}
          options={["All Methods", "UPI", "Credit Card", "Debit Card", "Net Banking", "Cash"]}
          openId={openId} setOpenId={setOpenId} />
        <FilterDropdown id="category" icon={Tag} value={filters.category} onChange={update("category")}
          options={["All Categories", "Groceries", "Fuel & Travel", "Rent & Lifestyle", "EMI", "Food & Dining"]}
          openId={openId} setOpenId={setOpenId} />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-all font-medium whitespace-nowrap">
          <Download size={15} className="text-gray-500" />
          <span className="hidden sm:inline">Download Statement</span>
          <span className="sm:hidden">Export</span>
        </button>
        <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-all whitespace-nowrap">
          <Plus size={15} />
          <span className="hidden sm:inline">Add Transaction</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </div>
  );
};

export default TransactionFilterBar;

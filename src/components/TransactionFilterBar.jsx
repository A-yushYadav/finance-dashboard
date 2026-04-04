import { useState } from "react";
import { Calendar, CreditCard, Tag, Download, Plus, ChevronDown } from "lucide-react";

const FilterDropdown = ({ icon: Icon, label, options }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(label);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-all whitespace-nowrap"
      >
        <Icon size={15} className="text-gray-400" />
        <span className="hidden sm:inline">{selected}</span>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-[160px] py-1">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { setSelected(opt); setOpen(false); }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-all ${
                selected === opt ? "text-blue-600 font-medium" : "text-gray-600"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const TransactionFilterBar = () => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">

      {/* Filter dropdowns */}
      <div className="flex flex-wrap items-center gap-2 flex-1">
        <FilterDropdown
          icon={Calendar}
          label="Last 30 Days"
          options={["Last 7 Days", "Last 30 Days", "Last 3 Months", "Last 6 Months", "This Year"]}
        />
        <FilterDropdown
          icon={CreditCard}
          label="Payment Method"
          options={["All Methods", "UPI", "Credit Card", "Debit Card", "Net Banking", "Cash"]}
        />
        <FilterDropdown
          icon={Tag}
          label="Category"
          options={["All Categories", "Groceries", "Fuel & Travel", "Rent & Lifestyle", "EMI", "Food & Dining"]}
        />
      </div>

      {/* Action buttons */}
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

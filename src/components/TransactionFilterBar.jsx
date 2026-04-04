import { useState, useRef, useEffect } from "react";
import { Calendar, CreditCard, Tag, Download, Plus, ChevronDown, FileText, FileJson } from "lucide-react";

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

const TransactionFilterBar = ({ filters, setFilters, transactions = [] }) => {
  const [openId, setOpenId] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const exportRef = useRef(null);

  const update = (key) => (val) => setFilters((prev) => ({ ...prev, [key]: val }));

  // Close export dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (exportRef.current && !exportRef.current.contains(e.target)) {
        setExportOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const exportCSV = () => {
    if (!transactions.length) return;

    const headers = ["Name", "Category", "Tag", "Date", "Time", "Method", "Amount", "Status"];
    const rows = transactions.map((tx) => [
      tx.name,
      tx.category,
      tx.tag,
      tx.date,
      tx.time,
      tx.rawMethod,
      tx.amount,
      tx.status,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    downloadFile(csvContent, "transactions.csv", "text/csv");
    setExportOpen(false);
    showToast(`Exported ${transactions.length} transactions as CSV`);
  };

  const exportJSON = () => {
    if (!transactions.length) return;

    const data = transactions.map(({ name, category, tag, date, time, rawMethod, amount, status }) => ({
      name,
      category,
      tag,
      date,
      time,
      method: rawMethod,
      amount,
      status,
    }));

    downloadFile(JSON.stringify(data, null, 2), "transactions.json", "application/json");
    setExportOpen(false);
    showToast(`Exported ${transactions.length} transactions as JSON`);
  };

  const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
      {/* Toast notification */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 animate-fade-in">
          <span className="text-green-400">✓</span>
          {toastMsg}
        </div>
      )}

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

        {/* Download Statement dropdown */}
        <div className="relative" ref={exportRef}>
          <button
            onClick={() => setExportOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-all font-medium whitespace-nowrap"
          >
            <Download size={15} className="text-gray-500" />
            <span className="hidden sm:inline">Download Statement</span>
            <span className="sm:hidden">Export</span>
            <ChevronDown size={14} className={`text-gray-400 transition-transform ${exportOpen ? "rotate-180" : ""}`} />
          </button>

          {exportOpen && (
            <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 w-52 py-1.5 overflow-hidden">
              {/* Header */}
              <div className="px-4 py-1.5 border-b border-gray-100 mb-1">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                  Export {transactions.length} transactions
                </p>
              </div>

              {/* CSV option */}
              <button
                onClick={exportCSV}
                disabled={!transactions.length}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
                  <FileText size={15} className="text-green-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">Export as CSV</p>
                  <p className="text-xs text-gray-400">Excel-compatible format</p>
                </div>
              </button>

              {/* JSON option */}
              <button
                onClick={exportJSON}
                disabled={!transactions.length}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                  <FileJson size={15} className="text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">Export as JSON</p>
                  <p className="text-xs text-gray-400">Structured data format</p>
                </div>
              </button>
            </div>
          )}
        </div>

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

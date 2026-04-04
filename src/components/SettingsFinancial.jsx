import { Plus, MoreVertical } from "lucide-react";

const banks = [
  {
    name: "HDFC Bank",
    type: "Savings Account",
    last4: "8829",
    upi: "alex@okaxis",
    primary: true,
    bg: "bg-gray-900",
    initial: "H",
  },
  {
    name: "ICICI Bank",
    type: "Current Account",
    last4: "4410",
    upi: "alex@okicici",
    primary: false,
    bg: "bg-gray-100",
    initial: "I",
  },
];

const SettingsFinancial = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">Financial Settings</h3>
        <button className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-500 transition-all">
          <Plus size={14} />
          Add New
        </button>
      </div>

      {/* Bank cards */}
      <div className="grid grid-cols-2 gap-3">
        {banks.map((bank) => (
          <div key={bank.name} className="border border-gray-100 rounded-xl p-3 flex flex-col gap-2 hover:bg-gray-50 transition-all">
            <div className="flex items-center justify-between">
              <div className={`w-8 h-8 rounded-lg ${bank.bg} flex items-center justify-center`}>
                <span className={`text-xs font-bold ${bank.bg === "bg-gray-900" ? "text-white" : "text-gray-600"}`}>
                  {bank.initial}
                </span>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={14} />
              </button>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{bank.name}</p>
              <p className="text-xs text-gray-400">{bank.type} •••• {bank.last4}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{bank.upi}</span>
              {bank.primary && (
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  Primary UPI
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Linked Cards */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Linked Cards</p>
        <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-7 bg-gray-900 rounded-md" />
            <div>
              <p className="text-sm font-medium text-gray-800">Insignia Visa Infinite</p>
              <p className="text-xs text-gray-400">Ending in 9012 • Expires 08/27</p>
            </div>
          </div>
          <button className="text-xs font-semibold text-blue-600 hover:text-blue-500">Edit</button>
        </div>
      </div>

    </div>
  );
};

export default SettingsFinancial;
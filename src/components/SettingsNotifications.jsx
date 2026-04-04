import { useState } from "react";

const Toggle = ({ enabled, onChange }) => (
  <button
    onClick={() => onChange(!enabled)}
    className={`relative w-10 h-6 rounded-full transition-all ${enabled ? "bg-blue-600" : "bg-gray-200"}`}
  >
    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${enabled ? "left-5" : "left-1"}`} />
  </button>
);

const SettingsNotifications = () => {
  const [txnAlerts, setTxnAlerts]   = useState(true);
  const [invUpdates, setInvUpdates] = useState(true);
  const [promoOffers, setPromoOffers] = useState(false);

  const items = [
    { label: "Transaction Alerts",  value: txnAlerts,   onChange: setTxnAlerts },
    { label: "Investment Updates",  value: invUpdates,  onChange: setInvUpdates },
    { label: "Promotional Offers",  value: promoOffers, onChange: setPromoOffers },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <p className="text-sm text-gray-700">{item.label}</p>
            <Toggle enabled={item.value} onChange={item.onChange} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsNotifications;
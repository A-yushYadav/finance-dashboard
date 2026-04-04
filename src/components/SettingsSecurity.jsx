import { useState } from "react";
import { Fingerprint, Lock, ChevronRight } from "lucide-react";

const Toggle = ({ enabled, onChange }) => (
  <button
    onClick={() => onChange(!enabled)}
    className={`relative w-10 h-6 rounded-full transition-all ${enabled ? "bg-blue-600" : "bg-gray-200"}`}
  >
    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${enabled ? "left-5" : "left-1"}`} />
  </button>
);

const SettingsSecurity = () => {
  const [biometric, setBiometric] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-gray-800">Security</h3>

      {/* Biometric */}
      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
        <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
          <Fingerprint size={18} className="text-blue-500" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800">Biometric Login</p>
          <p className="text-xs text-gray-400">Touch ID / Face ID</p>
        </div>
        <Toggle enabled={biometric} onChange={setBiometric} />
      </div>

      {/* Change PIN */}
      <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all w-full text-left">
        <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
          <Lock size={18} className="text-orange-500" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800">Change PIN / Password</p>
        </div>
        <ChevronRight size={16} className="text-gray-400" />
      </button>
    </div>
  );
};

export default SettingsSecurity;
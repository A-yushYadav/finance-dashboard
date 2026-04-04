import { useState } from "react";

const languages = ["English", "Hindi", "More"];

const SettingsPreferences = () => {
  const [activeLang, setActiveLang] = useState("English");

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-gray-800">Preferences</h3>

      {/* Default Payment Method */}
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          Default Payment Method
        </p>
        <div className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-gray-50 truncate">
          UPI (Unified Payments Inter...)
        </div>
      </div>

      {/* Language */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Language</p>
        <div className="flex items-center gap-2">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveLang(lang)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeLang === lang
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPreferences;
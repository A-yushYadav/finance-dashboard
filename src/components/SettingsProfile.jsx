const SettingsProfile = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center gap-3">
      {/* Avatar */}
      <div className="relative">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Profile"
          className="w-20 h-20 rounded-full object-cover"
        />
        <button className="absolute bottom-0 right-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
          <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
          </svg>
        </button>
      </div>

      {/* Name + email */}
      <div className="text-center">
        <p className="text-base font-bold text-gray-900">Alex Mercer</p>
        <p className="text-xs text-gray-400">alex.mercer@example.com</p>
      </div>

      {/* Details */}
      <div className="w-full flex flex-col gap-2 pt-2 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Phone</p>
          <p className="text-xs font-medium text-gray-700">+91 98765 43210</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">KYC Status</p>
          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            ● Verified
          </span>
        </div>
      </div>
    </div>
  );
};

export default SettingsProfile;
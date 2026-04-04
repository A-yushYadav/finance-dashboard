const SettingsDeactivate = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-red-100">
      <div>
        <p className="text-sm font-semibold text-red-500">Deactivate Account</p>
        <p className="text-xs text-red-400 mt-0.5">
          Temporarily disable your digital banking profile and pause all active cards.
        </p>
      </div>
      <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all self-start sm:self-auto shrink-0">
        Proceed to Deactivate
      </button>
    </div>
  );
};

export default SettingsDeactivate;

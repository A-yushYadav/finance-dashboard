import SettingsProfile       from "../components/SettingsProfile";
import SettingsSecurity      from "../components/SettingsSecurity";
import SettingsFinancial     from "../components/SettingsFinancial";
import SettingsNotifications from "../components/SettingsNotifications";
import SettingsPreferences   from "../components/SettingsPreferences";
import SettingsDeactivate    from "../components/SettingsDeactivate";

const Settings = () => {
  return (
    <div className="flex flex-col gap-4">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage your personal information, security preferences, and linked bank accounts.
        </p>
      </div>

      {/* Row 1: Profile + Financial */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SettingsProfile />
        <div className="xl:col-span-2">
          <SettingsFinancial />
        </div>
      </div>

      {/* Row 2: Security + Notifications + Preferences — all horizontal */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SettingsSecurity />
        <SettingsNotifications />
        <SettingsPreferences />
      </div>

      {/* Row 3: Deactivate */}
      <SettingsDeactivate />

    </div>
  );
};

export default Settings;
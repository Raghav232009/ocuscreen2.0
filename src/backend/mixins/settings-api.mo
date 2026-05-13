// Public API mixin for user preference settings
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import SettingsLib "../lib/settings";
import CommonTypes "../types/common";
import SettingsTypes "../types/settings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  settingsStore : Map.Map<CommonTypes.UserId, SettingsTypes.UserSettings>,
) {
  /// Get preference settings for the authenticated caller.
  public query ({ caller }) func getMySettings() : async SettingsTypes.UserSettings {
    if (caller.isAnonymous()) {
      return SettingsTypes.defaultSettings;
    };
    SettingsLib.getSettings(settingsStore, caller);
  };

  /// Save preference settings for the authenticated caller.
  public shared ({ caller }) func saveMySettings(
    settings : SettingsTypes.UserSettings,
  ) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to save settings");
    };
    SettingsLib.saveSettings(settingsStore, caller, settings);
  };
};

// Domain logic for user settings
import Map "mo:core/Map";
import CommonTypes "../types/common";
import SettingsTypes "../types/settings";

module {
  /// Get settings for a user, falling back to defaults.
  public func getSettings(
    store  : Map.Map<CommonTypes.UserId, SettingsTypes.UserSettings>,
    userId : CommonTypes.UserId,
  ) : SettingsTypes.UserSettings {
    switch (store.get(userId)) {
      case (?s) s;
      case null SettingsTypes.defaultSettings;
    };
  };

  /// Save (upsert) settings for a user.
  public func saveSettings(
    store    : Map.Map<CommonTypes.UserId, SettingsTypes.UserSettings>,
    userId   : CommonTypes.UserId,
    settings : SettingsTypes.UserSettings,
  ) : () {
    store.add(userId, settings);
  };
};

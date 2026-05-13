// User-preference types
module {
  public type UserSettings = {
    autoGenerateSummary : Bool; // auto-trigger LLM summary after each screening
  };

  public let defaultSettings : UserSettings = {
    autoGenerateSummary = false;
  };
};

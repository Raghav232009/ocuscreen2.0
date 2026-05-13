// OcuScreen+ composition root — wires stable state and includes all mixins.
// No public methods here; all endpoints are delegated to mixins.
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import AnalysisMixin "mixins/analysis-api";
import ScreeningMixin "mixins/screening-api";
import SummaryMixin "mixins/summary-api";
import SettingsMixin "mixins/settings-api";
import ScreeningTypes "types/screening";
import CommonTypes "types/common";
import SettingsTypes "types/settings";

actor {
  // ─── Authorization ───────────────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ─── Object storage (image uploads) ──────────────────────────────────────
  include MixinObjectStorage();

  // ─── Screening history (per-user) ─────────────────────────────────────────
  let screenings = Map.empty<CommonTypes.UserId, List.List<ScreeningTypes.ScreeningRecord>>();
  let screeningState = { var nextScreeningId : Nat = 0 };

  // ─── Per-user OpenAI keys (never leave the canister) ─────────────────────
  let openAIKeys = Map.empty<Principal, Text>();

  // ─── User settings ────────────────────────────────────────────────────────
  let settingsStore = Map.empty<CommonTypes.UserId, SettingsTypes.UserSettings>();

  // ─── Mixin includes ───────────────────────────────────────────────────────
  include AnalysisMixin(accessControlState);
  include ScreeningMixin(accessControlState, screenings, screeningState);
  include SummaryMixin(accessControlState, openAIKeys);
  include SettingsMixin(accessControlState, settingsStore);
};

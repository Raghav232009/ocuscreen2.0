// Public API mixin for screening history (authenticated users only)
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import AccessControl "mo:caffeineai-authorization/access-control";
import ScreeningLib "../lib/screening";
import CommonTypes "../types/common";
import ScreeningTypes "../types/screening";
import AnalysisTypes "../types/analysis";

mixin (
  accessControlState : AccessControl.AccessControlState,
  screenings : Map.Map<CommonTypes.UserId, List.List<ScreeningTypes.ScreeningRecord>>,
  state : { var nextScreeningId : Nat },
) {
  /// Save a completed screening record for the authenticated caller.
  public shared ({ caller }) func saveScreening(
    sessionId       : CommonTypes.SessionId,
    imageBlob       : Storage.ExternalBlob,
    calibrationBlob : ?Storage.ExternalBlob,
    result          : AnalysisTypes.AnalysisResult,
  ) : async CommonTypes.ScreeningId {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to save screening history");
    };
    let id = state.nextScreeningId;
    state.nextScreeningId += 1;
    let record = ScreeningLib.buildRecord(
      id,
      caller,
      sessionId,
      Time.now(),
      imageBlob,
      calibrationBlob,
      result,
    );
    let userList = switch (screenings.get(caller)) {
      case (?l) l;
      case null {
        let l = List.empty<ScreeningTypes.ScreeningRecord>();
        screenings.add(caller, l);
        l;
      };
    };
    userList.add(record);
    id;
  };

  /// Retrieve paginated screening history for the authenticated caller.
  public query ({ caller }) func getScreeningHistory(
    offset : Nat,
    limit  : Nat,
  ) : async ScreeningTypes.ScreeningPage {
    if (caller.isAnonymous()) {
      return { records = []; nextOffset = null; total = 0 };
    };
    ScreeningLib.getPage(screenings, caller, offset, limit);
  };

  /// Delete a screening record by id (caller must own the record).
  public shared ({ caller }) func deleteScreening(
    screeningId : CommonTypes.ScreeningId,
  ) : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to manage screening history");
    };
    ScreeningLib.deleteRecord(screenings, caller, screeningId);
  };

  /// Attach an LLM-generated summary to an existing screening record.
  public shared ({ caller }) func setScreeningSummary(
    screeningId : CommonTypes.ScreeningId,
    summary     : Text,
  ) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to update screening records");
    };
    let ?userList = screenings.get(caller) else {
      Runtime.trap("No screening records found for caller");
    };
    var found = false;
    userList.mapInPlace(func(r) {
      if (r.id == screeningId) {
        found := true;
        { r with llmSummary = ?summary };
      } else { r };
    });
    if (not found) {
      Runtime.trap("Screening record not found");
    };
  };
};

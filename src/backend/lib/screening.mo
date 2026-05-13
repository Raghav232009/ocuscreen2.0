// Domain logic for persisting and retrieving screening records
import Map "mo:core/Map";
import List "mo:core/List";
import CommonTypes "../types/common";
import ScreeningTypes "../types/screening";

module {
  /// Build a new screening record (pre-persist).
  public func buildRecord(
    id        : CommonTypes.ScreeningId,
    userId    : CommonTypes.UserId,
    sessionId : CommonTypes.SessionId,
    createdAt : CommonTypes.Timestamp,
    imageBlob : Blob,
    calibrationBlob : ?Blob,
    result    : { jaundice : { score : Nat; confidence : { #low; #medium; #high }; regionsAnalyzed : [Text]; measurements : [Text]; thresholdComparison : Text }; anemia : { score : Nat; confidence : { #low; #medium; #high }; regionsAnalyzed : [Text]; measurements : [Text]; thresholdComparison : Text }; cornealArcus : { score : Nat; confidence : { #low; #medium; #high }; regionsAnalyzed : [Text]; measurements : [Text]; thresholdComparison : Text }; calibrationApplied : Bool },
  ) : ScreeningTypes.ScreeningRecord {
    { id; userId; sessionId; createdAt; imageBlob; calibrationBlob; result; llmSummary = null };
  };

  /// Retrieve paginated records for a given user principal.
  public func getPage(
    records   : Map.Map<CommonTypes.UserId, List.List<ScreeningTypes.ScreeningRecord>>,
    userId    : CommonTypes.UserId,
    offset    : Nat,
    limit     : Nat,
  ) : ScreeningTypes.ScreeningPage {
    let userList = switch (records.get(userId)) {
      case null { return { records = []; nextOffset = null; total = 0 } };
      case (?l) l;
    };
    let total = userList.size();
    if (offset >= total) {
      return { records = []; nextOffset = null; total };
    };
    let rawEnd = offset + limit;
    let end = if (rawEnd > total) { total } else { rawEnd };
    let page = userList.sliceToArray(offset, end);
    let nextOffset : ?Nat = if (end < total) { ?end } else { null };
    { records = page; nextOffset; total };
  };

  /// Delete a record by id for a given user, returns false if not found.
  public func deleteRecord(
    records  : Map.Map<CommonTypes.UserId, List.List<ScreeningTypes.ScreeningRecord>>,
    userId   : CommonTypes.UserId,
    screeningId : CommonTypes.ScreeningId,
  ) : Bool {
    let ?userList = records.get(userId) else { return false };
    let before = userList.size();
    let kept = userList.filter(func(r) { r.id != screeningId });
    if (kept.size() == before) { return false };
    records.add(userId, kept);
    true;
  };
};

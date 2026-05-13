// Types for screening sessions and history
import Storage "mo:caffeineai-object-storage/Storage";
import CommonTypes "common";
import AnalysisTypes "analysis";
module {
  // A completed screening session record saved to a user account
  public type ScreeningRecord = {
    id          : CommonTypes.ScreeningId;
    userId      : CommonTypes.UserId;
    sessionId   : CommonTypes.SessionId;
    createdAt   : CommonTypes.Timestamp;
    imageBlob   : Storage.ExternalBlob;      // uploaded eye image
    calibrationBlob : ?Storage.ExternalBlob; // optional white-patch image
    result      : AnalysisTypes.AnalysisResult;
    llmSummary  : ?Text; // plain-language summary (null until generated)
  };

  // Public API representation (same shape — blobs are shared)
  public type ScreeningRecordPublic = ScreeningRecord;

  // Pagination cursor for listing screening history
  public type ScreeningPage = {
    records  : [ScreeningRecordPublic];
    nextOffset : ?Nat;
    total    : Nat;
  };
};

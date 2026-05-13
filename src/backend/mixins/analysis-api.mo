// Public API mixin for eye region analysis
import AccessControl "mo:caffeineai-authorization/access-control";
import AnalysisLib "../lib/analysis";
import AnalysisTypes "../types/analysis";

mixin (
  accessControlState : AccessControl.AccessControlState,
) {
  /// Analyze eye region pixel samples and return scores.
  /// Caller may be anonymous (guest mode is stateless).
  public shared ({ caller = _ }) func analyzeEyeRegions(
    req : AnalysisTypes.AnalysisRequest,
  ) : async AnalysisTypes.AnalysisResult {
    AnalysisLib.analyze(req);
  };
};

// Public API mixin for LLM-generated health alert summaries (per-user OpenAI key)
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import OpenAILib "../lib/openai";
import AnalysisTypes "../types/analysis";

mixin (
  accessControlState : AccessControl.AccessControlState,
  openAIKeys : Map.Map<Principal, Text>,
) {
  /// Check whether the caller has configured their OpenAI API key.
  public query ({ caller }) func isMyOpenAIConfigured() : async Bool {
    openAIKeys.containsKey(caller);
  };

  /// Store the caller's personal OpenAI API key (never returned).
  public shared ({ caller }) func setMyOpenAIApiKey(key : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to configure your OpenAI API key");
    };
    openAIKeys.add(caller, key);
  };

  /// Remove the caller's stored OpenAI API key.
  public shared ({ caller }) func clearMyOpenAIApiKey() : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to manage your OpenAI API key");
    };
    openAIKeys.remove(caller);
  };

  /// Generate a plain-language health alert summary from analysis scores.
  /// Uses the caller's own OpenAI API key.
  public shared ({ caller }) func generateScreeningSummary(
    result : AnalysisTypes.AnalysisResult,
  ) : async Text {
    if (caller.isAnonymous()) {
      Runtime.trap("Sign in to generate an AI summary");
    };
    let ?key = openAIKeys.get(caller) else {
      Runtime.trap("Set your OpenAI API key first");
    };
    let prompt = OpenAILib.buildSummaryPrompt(
      result.jaundice.score,
      result.anemia.score,
      result.cornealArcus.score,
      result.jaundice.thresholdComparison # "; " #
      result.anemia.thresholdComparison # "; " #
      result.cornealArcus.thresholdComparison,
    );
    await* OpenAILib.runChatCompletion(OpenAILib.configForKey(key), prompt);
  };
};

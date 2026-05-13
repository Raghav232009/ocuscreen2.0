// OpenAI SDK glue — Config builder and chat round-trip for LLM summaries
import { defaultConfig; type Config } "mo:openai-client/Config";
import ChatApi "mo:openai-client/Apis/ChatApi";
import CreateChatCompletionRequest "mo:openai-client/Models/CreateChatCompletionRequest";
import ChatCompletionRequestUserMessage "mo:openai-client/Models/ChatCompletionRequestUserMessage";
import Runtime "mo:core/Runtime";

module {
  /// Build a non-replicated Config bound to a single bearer key.
  /// `is_replicated = ?false` is REQUIRED — see extension-openai §3.
  public func configForKey(key : Text) : Config {
    {
      defaultConfig with
      auth = ?#bearer key;
      is_replicated = ?false;
    };
  };

  /// Send `prompt` to gpt-4o-mini and return the text response.
  public func runChatCompletion(config : Config, prompt : Text) : async* Text {
    let userMessage = ChatCompletionRequestUserMessage.JSON.init({
      content = #string(prompt);
      role = #user;
    });
    let req = CreateChatCompletionRequest.JSON.init({
      messages = [#user(userMessage)];
      model = "gpt-4o-mini";
    });
    let resp = await* ChatApi.createChatCompletion(config, req);
    if (resp.choices.size() == 0) {
      Runtime.trap("OpenAI returned no choices");
    };
    switch (resp.choices[0].message.content) {
      case (?text) text;
      case null Runtime.trap("OpenAI returned no text content");
    };
  };

  /// Build the prompt for a health-alert summary from analysis scores.
  public func buildSummaryPrompt(
    jaundiceScore : Nat,
    anemiaScore   : Nat,
    cornealScore  : Nat,
    reasoning     : Text,
  ) : Text {
    "You are a research assistant for an eye health screening tool. " #
    "Based on the following image-analysis scores, write a plain-language " #
    "health-awareness summary (2-4 sentences). " #
    "IMPORTANT DISCLAIMER: This is not a medical diagnosis. " #
    "Always recommend consulting a qualified healthcare professional.\n\n" #
    "Scores (0-100 risk scale):\n" #
    "- Jaundice (scleral yellowing): " # debug_show(jaundiceScore) # "\n" #
    "- Anemia (conjunctival pallor): " # debug_show(anemiaScore) # "\n" #
    "- Corneal arcus (lipid deposits): " # debug_show(cornealScore) # "\n\n" #
    "Explainability notes:\n" # reasoning # "\n\n" #
    "Reminder: include a brief medical disclaimer in your response.";
  };
};

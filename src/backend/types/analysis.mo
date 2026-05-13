// Types for eye region analysis, scoring, and calibration
module {
  // ─── Input ────────────────────────────────────────────────────────────────

  // RGB color sample from a pixel region [0-255]
  public type ColorSample = {
    r : Float;
    g : Float;
    b : Float;
  };

  // Optional white-patch calibration reference
  public type CalibrationData = {
    whitePatch : ColorSample; // reference white under the current lighting
  };

  // Pixel samples for each analyzed eye region sent from the frontend
  public type EyeRegionSamples = {
    scleral    : [ColorSample]; // sclera samples (jaundice / yellowing)
    conjunctival : [ColorSample]; // conjunctiva samples (anemia / pallor)
    corneal    : [ColorSample]; // cornea samples (corneal arcus)
  };

  // ─── Scores ───────────────────────────────────────────────────────────────

  public type ConfidenceLevel = { #low; #medium; #high };

  // Per-indicator numeric score 0-100 with explainability detail
  public type IndicatorScore = {
    score      : Nat;  // 0-100 risk score
    confidence : ConfidenceLevel;
    // Explainability
    regionsAnalyzed  : [Text];
    measurements     : [Text]; // human-readable measurement notes
    thresholdComparison : Text; // description of threshold used
  };

  // Complete analysis result for one screening
  public type AnalysisResult = {
    jaundice  : IndicatorScore; // scleral yellowing risk
    anemia    : IndicatorScore; // conjunctival pallor risk
    cornealArcus : IndicatorScore; // lipid-deposit ring risk
    calibrationApplied : Bool;
  };

  // ─── Analysis request ─────────────────────────────────────────────────────

  public type AnalysisRequest = {
    sessionId   : Text;
    samples     : EyeRegionSamples;
    calibration : ?CalibrationData;
  };
};

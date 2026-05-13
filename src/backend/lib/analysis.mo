// Domain logic for eye region analysis and scoring
import AnalysisTypes "../types/analysis";
import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Int "mo:core/Int";

module {
  /// Apply optional white-patch calibration to raw color samples.
  public func applyCalibration(
    samples : AnalysisTypes.EyeRegionSamples,
    calibration : ?AnalysisTypes.CalibrationData,
  ) : AnalysisTypes.EyeRegionSamples {
    switch calibration {
      case null samples;
      case (?cal) {
        let wp = cal.whitePatch;
        // Guard against divide-by-zero if any channel is 0
        let wr = if (wp.r == 0.0) { 1.0 } else { wp.r };
        let wg = if (wp.g == 0.0) { 1.0 } else { wp.g };
        let wb = if (wp.b == 0.0) { 1.0 } else { wp.b };
        let norm = func(s : AnalysisTypes.ColorSample) : AnalysisTypes.ColorSample = {
          r = Float.min(255.0, s.r / wr * 128.0);
          g = Float.min(255.0, s.g / wg * 128.0);
          b = Float.min(255.0, s.b / wb * 128.0);
        };
        {
          scleral      = samples.scleral.map<AnalysisTypes.ColorSample, AnalysisTypes.ColorSample>(norm);
          conjunctival = samples.conjunctival.map<AnalysisTypes.ColorSample, AnalysisTypes.ColorSample>(norm);
          corneal      = samples.corneal.map<AnalysisTypes.ColorSample, AnalysisTypes.ColorSample>(norm);
        };
      };
    };
  };

  /// Score jaundice risk (0-100) from scleral samples.
  public func scoreJaundice(samples : [AnalysisTypes.ColorSample]) : AnalysisTypes.IndicatorScore {
    if (samples.size() == 0) {
      return {
        score = 0;
        confidence = #low;
        regionsAnalyzed = ["scleral"];
        measurements = ["No scleral samples provided"];
        thresholdComparison = "N/A — no data";
      };
    };
    // Jaundice: elevated R/G ratio and suppressed B channel
    var sumRgRatio = 0.0;
    var sumB = 0.0;
    for (s in samples.values()) {
      let g = if (s.g == 0.0) { 0.01 } else { s.g };
      sumRgRatio += s.r / g;
      sumB += s.b;
    };
    let n = samples.size().toFloat();
    let avgRgRatio = sumRgRatio / n;
    let avgB = sumB / n;
    // Normal scleral R/G ≈ 1.0; jaundice pushes above 1.1
    // Low blue (< 100) also contributes
    let rgScore = Float.max(0.0, Float.min(1.0, (avgRgRatio - 1.0) / 0.5));
    let bScore  = Float.max(0.0, Float.min(1.0, (100.0 - avgB) / 100.0));
    let rawScore = (rgScore * 0.7 + bScore * 0.3) * 100.0;
    let score = Float.nearest(rawScore).toInt().toNat();
    let confidence : AnalysisTypes.ConfidenceLevel =
      if (samples.size() >= 20) { #high }
      else if (samples.size() >= 8)  { #medium }
      else { #low };
    {
      score;
      confidence;
      regionsAnalyzed = ["scleral"];
      measurements = [
        "avg R/G ratio: " # avgRgRatio.toText(),
        "avg Blue channel: " # avgB.toText(),
        "sample count: " # samples.size().toText(),
      ];
      thresholdComparison = "R/G threshold 1.0 (normal) to 1.5 (elevated); B threshold 100 (low)";
    };
  };

  /// Score anemia risk (0-100) from conjunctival samples.
  public func scoreAnemia(samples : [AnalysisTypes.ColorSample]) : AnalysisTypes.IndicatorScore {
    if (samples.size() == 0) {
      return {
        score = 0;
        confidence = #low;
        regionsAnalyzed = ["conjunctival"];
        measurements = ["No conjunctival samples provided"];
        thresholdComparison = "N/A — no data";
      };
    };
    // Anemia: low R channel and low overall saturation (pale / washed out)
    var sumR = 0.0;
    var sumSat = 0.0;
    for (s in samples.values()) {
      sumR += s.r;
      let maxC = Float.max(s.r, Float.max(s.g, s.b));
      let minC = Float.min(s.r, Float.min(s.g, s.b));
      let sat = if (maxC == 0.0) { 0.0 } else { (maxC - minC) / maxC };
      sumSat += sat;
    };
    let n = samples.size().toFloat();
    let avgR   = sumR / n;
    let avgSat = sumSat / n;
    // Healthy conjunctiva avgR ≈ 180-220; anemia pushes below 140
    let rScore   = Float.max(0.0, Float.min(1.0, (160.0 - avgR) / 100.0));
    let satScore = Float.max(0.0, Float.min(1.0, (0.25 - avgSat) / 0.25));
    let rawScore = (rScore * 0.6 + satScore * 0.4) * 100.0;
    let score = Float.nearest(rawScore).toInt().toNat();
    let confidence : AnalysisTypes.ConfidenceLevel =
      if (samples.size() >= 20) { #high }
      else if (samples.size() >= 8)  { #medium }
      else { #low };
    {
      score;
      confidence;
      regionsAnalyzed = ["conjunctival"];
      measurements = [
        "avg Red channel: " # avgR.toText(),
        "avg Saturation: " # avgSat.toText(),
        "sample count: " # samples.size().toText(),
      ];
      thresholdComparison = "R channel < 160 indicates pallor; saturation < 0.25 indicates low color";
    };
  };

  /// Score corneal arcus risk (0-100) from corneal samples.
  public func scoreCornealArcus(samples : [AnalysisTypes.ColorSample]) : AnalysisTypes.IndicatorScore {
    if (samples.size() < 2) {
      return {
        score = 0;
        confidence = #low;
        regionsAnalyzed = ["corneal"];
        measurements = ["Insufficient corneal samples for edge analysis"];
        thresholdComparison = "N/A — need ≥2 samples";
      };
    };
    // Corneal arcus: peripheral ring detected via brightness gradient between samples
    // Compute brightness per sample, then measure contrast range
    let brightnesses = samples.map(func(s) {
      (s.r + s.g + s.b) / 3.0
    });
    var minB = 999.0;
    var maxB = 0.0;
    var sumB = 0.0;
    for (b in brightnesses.values()) {
      if (b < minB) { minB := b };
      if (b > maxB) { maxB := b };
      sumB += b;
    };
    let n = samples.size().toFloat();
    let avgB = sumB / n;
    let contrastRange = maxB - minB;
    // Arcus presents as a bright peripheral ring against darker central cornea
    // High contrast range (>60) with a bright peak indicates lipid deposit ring
    let contrastScore = Float.max(0.0, Float.min(1.0, (contrastRange - 20.0) / 80.0));
    let rawScore = contrastScore * 100.0;
    let score = Float.nearest(rawScore).toInt().toNat();
    let confidence : AnalysisTypes.ConfidenceLevel =
      if (samples.size() >= 20) { #high }
      else if (samples.size() >= 8)  { #medium }
      else { #low };
    {
      score;
      confidence;
      regionsAnalyzed = ["corneal"];
      measurements = [
        "brightness range (max-min): " # contrastRange.toText(),
        "avg brightness: " # avgB.toText(),
        "sample count: " # samples.size().toText(),
      ];
      thresholdComparison = "Contrast range >20 suggests ring pattern; >100 strong indicator of arcus";
    };
  };

  /// Run a full analysis on the supplied region samples.
  public func analyze(req : AnalysisTypes.AnalysisRequest) : AnalysisTypes.AnalysisResult {
    let calibrationApplied = req.calibration != null;
    let calibrated = applyCalibration(req.samples, req.calibration);
    {
      jaundice     = scoreJaundice(calibrated.scleral);
      anemia       = scoreAnemia(calibrated.conjunctival);
      cornealArcus = scoreCornealArcus(calibrated.corneal);
      calibrationApplied;
    };
  };
};

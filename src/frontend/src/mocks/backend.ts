import type { backendInterface } from "../backend";
import { ConfidenceLevel, UserRole } from "../backend";

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async (_hashes) => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async (_blobs) => undefined,
  _immutableObjectStorageCreateCertificate: async (_blobHash) => ({ method: '', blob_hash: '' }),
  _immutableObjectStorageRefillCashier: async (_info) => ({}),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,

  analyzeEyeRegions: async (_req) => ({
    jaundice: {
      score: BigInt(22),
      confidence: ConfidenceLevel.high,
      thresholdComparison: "Score 22 is below the moderate threshold of 31",
      regionsAnalyzed: ["sclera", "conjunctiva"],
      measurements: ["avg_yellow_index: 0.18", "white_balance_ratio: 0.92"],
    },
    anemia: {
      score: BigInt(45),
      confidence: ConfidenceLevel.medium,
      thresholdComparison: "Score 45 is in the moderate range (31–60)",
      regionsAnalyzed: ["conjunctiva", "cornea"],
      measurements: ["avg_pallor_index: 0.41", "redness_ratio: 0.62"],
    },
    cornealArcus: {
      score: BigInt(78),
      confidence: ConfidenceLevel.high,
      thresholdComparison: "Score 78 exceeds the elevated threshold of 61",
      regionsAnalyzed: ["cornea"],
      measurements: ["arcus_ring_width: 0.8mm", "opacity_density: 0.74"],
    },
    calibrationApplied: true,
  }),

  assignCallerUserRole: async (_user, _role) => undefined,

  clearMyOpenAIApiKey: async () => undefined,

  deleteScreening: async (_id) => true,

  generateScreeningSummary: async (_result) =>
    "Based on the screening results, your eye indicators show low risk for jaundice, moderate indicators for anemia, and elevated signs of corneal arcus. This is a non-diagnostic screening — please consult a qualified medical professional for clinical evaluation.",

  getCallerUserRole: async () => UserRole.user,

  getMySettings: async () => ({
    autoGenerateSummary: true,
  }),

  getScreeningHistory: async (_offset, _limit) => ({
    total: BigInt(3),
    nextOffset: undefined,
    records: [
      {
        id: BigInt(1),
        userId: { toString: () => "user-principal-1", isAnonymous: () => false } as any,
        sessionId: "session-001",
        createdAt: BigInt(Date.now() - 3 * 24 * 60 * 60 * 1000) * BigInt(1000000),
        imageBlob: {
          getBytes: async () => new Uint8Array(),
          getDirectURL: () => "https://placehold.co/400x300/1a1a2e/ffffff?text=Eye+Image",
          withUploadProgress: function() { return this; },
        } as any,
        result: {
          jaundice: {
            score: BigInt(15),
            confidence: ConfidenceLevel.high,
            thresholdComparison: "Below threshold",
            regionsAnalyzed: ["sclera"],
            measurements: ["avg_yellow_index: 0.12"],
          },
          anemia: {
            score: BigInt(38),
            confidence: ConfidenceLevel.medium,
            thresholdComparison: "Moderate range",
            regionsAnalyzed: ["conjunctiva"],
            measurements: ["avg_pallor_index: 0.34"],
          },
          cornealArcus: {
            score: BigInt(5),
            confidence: ConfidenceLevel.low,
            thresholdComparison: "Below threshold",
            regionsAnalyzed: ["cornea"],
            measurements: ["arcus_ring_width: 0.0mm"],
          },
          calibrationApplied: false,
        },
        llmSummary: "Screening shows low overall risk with moderate anemia indicators. Recommend follow-up.",
      },
      {
        id: BigInt(2),
        userId: { toString: () => "user-principal-1", isAnonymous: () => false } as any,
        sessionId: "session-002",
        createdAt: BigInt(Date.now() - 7 * 24 * 60 * 60 * 1000) * BigInt(1000000),
        imageBlob: {
          getBytes: async () => new Uint8Array(),
          getDirectURL: () => "https://placehold.co/400x300/0f0f1a/ffffff?text=Eye+Image+2",
          withUploadProgress: function() { return this; },
        } as any,
        result: {
          jaundice: {
            score: BigInt(22),
            confidence: ConfidenceLevel.high,
            thresholdComparison: "Below threshold",
            regionsAnalyzed: ["sclera", "conjunctiva"],
            measurements: ["avg_yellow_index: 0.18"],
          },
          anemia: {
            score: BigInt(45),
            confidence: ConfidenceLevel.medium,
            thresholdComparison: "Moderate range",
            regionsAnalyzed: ["conjunctiva"],
            measurements: ["avg_pallor_index: 0.41"],
          },
          cornealArcus: {
            score: BigInt(78),
            confidence: ConfidenceLevel.high,
            thresholdComparison: "Above elevated threshold",
            regionsAnalyzed: ["cornea"],
            measurements: ["arcus_ring_width: 0.8mm"],
          },
          calibrationApplied: true,
        },
      },
      {
        id: BigInt(3),
        userId: { toString: () => "user-principal-1", isAnonymous: () => false } as any,
        sessionId: "session-003",
        createdAt: BigInt(Date.now() - 14 * 24 * 60 * 60 * 1000) * BigInt(1000000),
        imageBlob: {
          getBytes: async () => new Uint8Array(),
          getDirectURL: () => "https://placehold.co/400x300/0a0a1a/ffffff?text=Eye+Image+3",
          withUploadProgress: function() { return this; },
        } as any,
        result: {
          jaundice: {
            score: BigInt(65),
            confidence: ConfidenceLevel.medium,
            thresholdComparison: "Elevated range",
            regionsAnalyzed: ["sclera"],
            measurements: ["avg_yellow_index: 0.59"],
          },
          anemia: {
            score: BigInt(20),
            confidence: ConfidenceLevel.high,
            thresholdComparison: "Below threshold",
            regionsAnalyzed: ["conjunctiva"],
            measurements: ["avg_pallor_index: 0.19"],
          },
          cornealArcus: {
            score: BigInt(12),
            confidence: ConfidenceLevel.low,
            thresholdComparison: "Below threshold",
            regionsAnalyzed: ["cornea"],
            measurements: ["arcus_ring_width: 0.1mm"],
          },
          calibrationApplied: false,
        },
      },
    ],
  }),

  isCallerAdmin: async () => false,

  isMyOpenAIConfigured: async () => true,

  saveMySettings: async (_settings) => undefined,

  saveScreening: async (_sessionId, _imageBlob, _calibrationBlob, _result) => BigInt(4),

  setMyOpenAIApiKey: async (_key) => undefined,

  setScreeningSummary: async (_id, _summary) => undefined,
};

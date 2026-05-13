import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface ScreeningRecordPublic {
    id: ScreeningId;
    result: AnalysisResult;
    imageBlob: ExternalBlob;
    userId: UserId;
    createdAt: Timestamp;
    calibrationBlob?: ExternalBlob;
    sessionId: SessionId;
    llmSummary?: string;
}
export interface IndicatorScore {
    thresholdComparison: string;
    regionsAnalyzed: Array<string>;
    score: bigint;
    measurements: Array<string>;
    confidence: ConfidenceLevel;
}
export type SessionId = string;
export type ScreeningId = bigint;
export interface AnalysisRequest {
    samples: EyeRegionSamples;
    sessionId: string;
    calibration?: CalibrationData;
}
export type UserId = Principal;
export interface EyeRegionSamples {
    corneal: Array<ColorSample>;
    scleral: Array<ColorSample>;
    conjunctival: Array<ColorSample>;
}
export interface ScreeningPage {
    total: bigint;
    nextOffset?: bigint;
    records: Array<ScreeningRecordPublic>;
}
export interface UserSettings {
    autoGenerateSummary: boolean;
}
export interface ColorSample {
    b: number;
    g: number;
    r: number;
}
export interface CalibrationData {
    whitePatch: ColorSample;
}
export interface AnalysisResult {
    anemia: IndicatorScore;
    calibrationApplied: boolean;
    cornealArcus: IndicatorScore;
    jaundice: IndicatorScore;
}
export enum ConfidenceLevel {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    analyzeEyeRegions(req: AnalysisRequest): Promise<AnalysisResult>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearMyOpenAIApiKey(): Promise<void>;
    deleteScreening(screeningId: ScreeningId): Promise<boolean>;
    generateScreeningSummary(result: AnalysisResult): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    getMySettings(): Promise<UserSettings>;
    getScreeningHistory(offset: bigint, limit: bigint): Promise<ScreeningPage>;
    isCallerAdmin(): Promise<boolean>;
    isMyOpenAIConfigured(): Promise<boolean>;
    saveMySettings(settings: UserSettings): Promise<void>;
    saveScreening(sessionId: SessionId, imageBlob: ExternalBlob, calibrationBlob: ExternalBlob | null, result: AnalysisResult): Promise<ScreeningId>;
    setMyOpenAIApiKey(key: string): Promise<void>;
    setScreeningSummary(screeningId: ScreeningId, summary: string): Promise<void>;
}

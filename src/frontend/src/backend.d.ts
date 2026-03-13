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
export type Time = bigint;
export interface VoiceStyle {
    accent: Accent;
    gender?: Gender;
    characteristics: VoiceCharacteristic;
}
export interface VideoMetadata {
    id: string;
    status: ProcessingStatus;
    voiceStyle: VoiceStyle;
    originalLanguage: string;
    fileName: string;
    fileSize: bigint;
    resultVideo?: ExternalBlob;
    uploadTime: Time;
}
export enum Accent {
    british = "british",
    american = "american",
    neutral = "neutral"
}
export enum Gender {
    female = "female",
    male = "male"
}
export enum ProcessingStatus {
    pending = "pending",
    completed = "completed",
    processing = "processing",
    failed = "failed"
}
export enum VoiceCharacteristic {
    deep = "deep",
    soft = "soft",
    neutral = "neutral"
}
export interface backendInterface {
    deleteVideo(videoId: string): Promise<void>;
    getProcessingStatus(videoId: string): Promise<ProcessingStatus>;
    getResultVideo(videoId: string): Promise<ExternalBlob | null>;
    getVideoMetadata(videoId: string): Promise<VideoMetadata>;
    listVideos(): Promise<Array<VideoMetadata>>;
    listVideosByStatus(status: ProcessingStatus): Promise<Array<VideoMetadata>>;
    updateProcessingStatus(videoId: string, status: ProcessingStatus, language: string | null, resultBlob: ExternalBlob | null): Promise<void>;
    uploadVideo(fileName: string, fileSize: bigint, blob: ExternalBlob, voiceStyle: VoiceStyle): Promise<string>;
}

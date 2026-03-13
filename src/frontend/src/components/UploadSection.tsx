import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Accent, ExternalBlob, Gender, VoiceCharacteristic } from "../backend";
import type { VoiceStyle } from "../backend";
import { useUploadVideo } from "../hooks/useQueries";
import VoiceStyleSelector from "./VoiceStyleSelector";

export default function UploadSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [voiceStyle, setVoiceStyle] = useState<VoiceStyle>({
    gender: Gender.female,
    characteristics: VoiceCharacteristic.neutral,
    accent: Accent.neutral,
  });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const uploadMutation = useUploadVideo();

  const handleFileSelect = (file: File) => {
    const validTypes = [
      "video/mp4",
      "video/quicktime",
      "video/x-msvideo",
      "video/webm",
    ];
    if (!validTypes.includes(file.type)) {
      toast.error(
        "Invalid file type. Please upload MP4, MOV, AVI, or WebM files.",
      );
      return;
    }

    const maxSize = 500 * 1024 * 1024; // 500MB
    if (file.size > maxSize) {
      toast.error("File too large. Maximum size is 500MB.");
      return;
    }

    setSelectedFile(file);
    toast.success(`Selected: ${file.name}`);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a video file first");
      return;
    }

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress(
        (percentage) => {
          setUploadProgress(percentage);
        },
      );

      await uploadMutation.mutateAsync({
        fileName: selectedFile.name,
        fileSize: BigInt(selectedFile.size),
        blob,
        voiceStyle,
      });

      toast.success(
        "Video uploaded successfully! Processing will begin shortly.",
      );
      setSelectedFile(null);
      setUploadProgress(0);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload video. Please try again.");
      setUploadProgress(0);
    }
  };

  const isUploading = uploadMutation.isPending;

  return (
    <section className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <Card className="border-2 border-dashed border-anime-primary/30 bg-gradient-to-br from-anime-primary/5 to-transparent">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Upload Your Anime Clip</CardTitle>
            <CardDescription>
              Select a video file and choose your preferred voice style for
              dubbing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              className={`relative flex min-h-[240px] flex-col items-center justify-center rounded-lg border-2 border-dashed transition-all ${
                isDragging
                  ? "border-anime-primary bg-anime-primary/10"
                  : "border-border bg-muted/30 hover:border-anime-primary/50 hover:bg-anime-primary/5"
              }`}
            >
              <div
                className="absolute inset-0 rounded-lg bg-cover bg-center opacity-5"
                style={{
                  backgroundImage:
                    "url('/assets/generated/upload-bg.dim_800x400.png')",
                }}
              />
              <div className="relative flex flex-col items-center gap-4 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-anime-primary/10">
                  <Upload className="h-8 w-8 text-anime-primary" />
                </div>
                <div>
                  <p className="mb-2 text-lg font-semibold">
                    {selectedFile ? selectedFile.name : "Drop your video here"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    or click to browse (MP4, MOV, AVI, WebM • Max 500MB)
                  </p>
                </div>
                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelect(file);
                  }}
                  className="absolute inset-0 cursor-pointer opacity-0"
                  disabled={isUploading}
                />
              </div>
            </div>

            {isUploading && uploadProgress > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Uploading...</span>
                  <span className="font-medium text-anime-primary">
                    {uploadProgress}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-gradient-to-r from-anime-primary to-anime-secondary transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <VoiceStyleSelector
              voiceStyle={voiceStyle}
              onChange={setVoiceStyle}
            />

            <Button
              onClick={handleUpload}
              disabled={!selectedFile || isUploading}
              className="w-full bg-gradient-to-r from-anime-primary to-anime-secondary text-white hover:opacity-90"
              size="lg"
            >
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-5 w-5" />
                  Upload & Start Dubbing
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ProcessingStatus, VideoMetadata, VoiceStyle } from "../backend";
import type { ExternalBlob } from "../backend";
import { useActor } from "./useActor";

export function useListVideos() {
  const { actor, isFetching } = useActor();

  return useQuery<VideoMetadata[]>({
    queryKey: ["videos"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listVideos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVideoMetadata(videoId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoMetadata | null>({
    queryKey: ["video", videoId],
    queryFn: async () => {
      if (!actor || !videoId) return null;
      return actor.getVideoMetadata(videoId);
    },
    enabled: !!actor && !isFetching && !!videoId,
  });
}

export function useUploadVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      fileName,
      fileSize,
      blob,
      voiceStyle,
    }: {
      fileName: string;
      fileSize: bigint;
      blob: ExternalBlob;
      voiceStyle: VoiceStyle;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.uploadVideo(fileName, fileSize, blob, voiceStyle);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["videos"] });
    },
  });
}

export function useDeleteVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (videoId: string) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.deleteVideo(videoId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["videos"] });
    },
  });
}

export function useUpdateProcessingStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      videoId,
      status,
      language,
      resultBlob,
    }: {
      videoId: string;
      status: ProcessingStatus;
      language: string | null;
      resultBlob: ExternalBlob | null;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.updateProcessingStatus(
        videoId,
        status,
        language,
        resultBlob,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["videos"] });
      queryClient.invalidateQueries({ queryKey: ["video", variables.videoId] });
    },
  });
}

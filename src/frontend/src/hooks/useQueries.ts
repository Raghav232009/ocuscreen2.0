import { createActor } from "@/backend";
import type {
  AnalysisRequest,
  AnalysisResult,
  ExternalBlob,
  ScreeningId,
  ScreeningPage,
  SessionId,
  UserSettings,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useAct() {
  return useActor(createActor);
}

export function useAnalyzeEyeRegions() {
  const { actor, isFetching } = useAct();
  return useMutation<AnalysisResult, Error, AnalysisRequest>({
    mutationFn: async (req) => {
      if (!actor || isFetching)
        throw new Error(
          "Backend actor not ready — please wait a moment and try again",
        );
      const result = await actor.analyzeEyeRegions(req);
      return result;
    },
  });
}

export function useSaveScreening() {
  const { actor } = useAct();
  const queryClient = useQueryClient();
  return useMutation<
    ScreeningId,
    Error,
    {
      sessionId: SessionId;
      imageBlob: ExternalBlob;
      calibrationBlob: ExternalBlob | null;
      result: AnalysisResult;
    }
  >({
    mutationFn: async ({ sessionId, imageBlob, calibrationBlob, result }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.saveScreening(sessionId, imageBlob, calibrationBlob, result);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["screeningHistory"] });
    },
  });
}

export function useScreeningHistory(offset = 0n, limit = 20n) {
  const { actor, isFetching } = useAct();
  return useQuery<ScreeningPage>({
    queryKey: ["screeningHistory", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor) return { total: 0n, records: [] };
      return actor.getScreeningHistory(offset, limit);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDeleteScreening() {
  const { actor } = useAct();
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, ScreeningId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteScreening(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["screeningHistory"] });
    },
  });
}

export function useSetScreeningSummary() {
  const { actor } = useAct();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { screeningId: ScreeningId; summary: string }
  >({
    mutationFn: async ({ screeningId, summary }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setScreeningSummary(screeningId, summary);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["screeningHistory"] });
    },
  });
}

export function useGenerateScreeningSummary() {
  const { actor } = useAct();
  return useMutation<string, Error, AnalysisResult>({
    mutationFn: async (result) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.generateScreeningSummary(result);
    },
  });
}

export function useIsOpenAIConfigured() {
  const { actor, isFetching } = useAct();
  return useQuery<boolean>({
    queryKey: ["isOpenAIConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isMyOpenAIConfigured();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetOpenAIApiKey() {
  const { actor } = useAct();
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (key) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setMyOpenAIApiKey(key);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isOpenAIConfigured"] });
    },
  });
}

export function useClearOpenAIApiKey() {
  const { actor } = useAct();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.clearMyOpenAIApiKey();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isOpenAIConfigured"] });
    },
  });
}

export function useMySettings() {
  const { actor, isFetching } = useAct();
  return useQuery<UserSettings>({
    queryKey: ["mySettings"],
    queryFn: async () => {
      if (!actor) return { autoGenerateSummary: false };
      return actor.getMySettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveMySettings() {
  const { actor } = useAct();
  const queryClient = useQueryClient();
  return useMutation<void, Error, UserSettings>({
    mutationFn: async (settings) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.saveMySettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySettings"] });
    },
  });
}

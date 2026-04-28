import type { AnalysisViewModel, CollectionViewModel } from "@/entities/analysis/types";

export const fetchAnalysis = async (): Promise<AnalysisViewModel> => {
  const response = await fetch("/api/analysis", {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить аналитику районов");
  }

  return response.json() as Promise<AnalysisViewModel>;
};

export const runCollection = async (): Promise<CollectionViewModel> => {
  const response = await fetch("/api/collection/run", {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Не удалось запустить сбор данных");
  }

  return response.json() as Promise<CollectionViewModel>;
};

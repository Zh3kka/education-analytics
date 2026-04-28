"use client";

import { useTransition } from "react";
import type { CollectionViewModel } from "@/entities/analysis/types";
import { runCollection } from "@/shared/api/analysis-api";
import { Button } from "@/shared/ui/button";

type RunAnalysisButtonProps = {
  readonly onCompleted: (result: CollectionViewModel) => void;
  readonly onError: (message: string) => void;
};

export function RunAnalysisButton({ onCompleted, onError }: RunAnalysisButtonProps): React.ReactNode {
  const [isPending, startTransition] = useTransition();

  const handleClick = (): void => {
    startTransition(async () => {
      try {
        const result = await runCollection();
        onCompleted(result);
      } catch (error) {
        onError(error instanceof Error ? error.message : "Неизвестная ошибка сбора данных");
      }
    });
  };

  return (
    <Button disabled={isPending} type="button" onClick={handleClick}>
      {isPending ? "Сбор данных..." : "Собрать и пересчитать"}
    </Button>
  );
}

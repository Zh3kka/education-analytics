"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { AnalysisWeights } from "@education/domain";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

const weightsSchema = z.object({
  demand: z.coerce.number().min(0).max(1),
  nicheGap: z.coerce.number().min(0).max(1),
  lowCompetition: z.coerce.number().min(0).max(1),
  formatGap: z.coerce.number().min(0).max(1)
});

export type WeightsFormValues = z.infer<typeof weightsSchema>;
type WeightsFormInput = z.input<typeof weightsSchema>;

type WeightsFormProps = {
  readonly weights: AnalysisWeights;
  readonly onSubmit: (weights: AnalysisWeights) => void;
};

export function WeightsForm({ weights, onSubmit }: WeightsFormProps): React.ReactNode {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<WeightsFormInput, unknown, WeightsFormValues>({
    resolver: zodResolver(weightsSchema),
    values: weights
  });

  const submit = (values: WeightsFormValues): void => {
    onSubmit(values);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Веса модели</CardTitle>
        <CardDescription>Прозрачная настройка формулы рейтинга для защиты методики.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={handleSubmit(submit)}>
          <WeightInput error={errors.demand?.message} label="Спрос" step="0.1" {...register("demand")} />
          <WeightInput error={errors.nicheGap?.message} label="Свободная ниша" step="0.1" {...register("nicheGap")} />
          <WeightInput
            error={errors.lowCompetition?.message}
            label="Низкая конкуренция"
            step="0.1"
            {...register("lowCompetition")}
          />
          <WeightInput error={errors.formatGap?.message} label="Дефицит форм" step="0.1" {...register("formatGap")} />
          <Button type="submit" variant="secondary">
            Применить веса
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

type WeightInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  readonly label: string;
  readonly error?: string;
};

function WeightInput({ label, error, ...props }: WeightInputProps): React.ReactNode {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <Input inputMode="decimal" max="1" min="0" type="number" {...props} />
      {error ? <span className="text-xs text-destructive">{error}</span> : null}
    </div>
  );
}

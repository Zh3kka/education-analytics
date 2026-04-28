"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { BarChart3, GraduationCap, MapPinned, Settings2 } from "lucide-react";
import {
  calculateDistrictAggregates,
  formatScore,
  getDefaultWeights,
  type AnalysisWeights
} from "@education/domain";
import { RunAnalysisButton } from "@/features/run-analysis/run-analysis-button";
import { WeightsForm } from "@/features/weights-form/weights-form";
import type { AnalysisViewModel, CollectionViewModel } from "@/entities/analysis/types";
import { fetchAnalysis } from "@/shared/api/analysis-api";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { DistrictCharts } from "./ui/district-charts";
import { DistrictRatingTable } from "./ui/district-rating-table";
import { SourceList } from "./ui/source-list";

export function Dashboard(): React.ReactNode {
  const [analysis, setAnalysis] = useState<AnalysisViewModel | null>(null);
  const [collection, setCollection] = useState<CollectionViewModel | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [weights, setWeights] = useState<AnalysisWeights>(getDefaultWeights());

  useEffect(() => {
    void fetchAnalysis()
      .then((result) => {
        setAnalysis(result);
        setWeights(result.weights);
      })
      .catch((currentError: unknown) => {
        setError(currentError instanceof Error ? currentError.message : "Не удалось загрузить данные");
      });
  }, []);

  const weightedDistricts = useMemo(() => {
    if (!analysis) {
      return [];
    }

    return calculateDistrictAggregates(analysis.dataset, weights);
  }, [analysis, weights]);

  const topDistrict = weightedDistricts.at(0) ?? null;

  const handleCollectionCompleted = (result: CollectionViewModel): void => {
    setCollection(result);
    setAnalysis({
      weights,
      districts: calculateDistrictAggregates(result.dataset, weights),
      dataset: result.dataset
    });
    toast.success("Сбор завершен", {
      description: `${result.run.sourcesProcessed}/${result.run.sourcesTotal} источников обработано`
    });
    void fetchAnalysis().then(setAnalysis);
  };

  const handleWeightsSubmit = (nextWeights: AnalysisWeights): void => {
    setWeights(nextWeights);
    toast.success("Веса модели обновлены");
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="grid gap-6 rounded-3xl border bg-card p-6 shadow-sm lg:grid-cols-[1fr_360px] lg:p-10">
        <div className="grid content-between gap-10">
          <div>
            <Badge variant="outline">магистерский диплом · quantitative-first</Badge>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">
              Платформа выбора района для нового корпуса
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              Система собирает публичные данные по вузам и колледжам Москвы, нормализует места,
              цены, направления и формы обучения, затем ранжирует районы только по количественным
              метрикам.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Badge>PostgreSQL + PostGIS</Badge>
            <Badge variant="secondary">Redis + BullMQ</Badge>
            <Badge variant="secondary">Prisma</Badge>
            <Badge variant="outline">Docker Compose</Badge>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Управление сбором</CardTitle>
            <CardDescription>Сбор и пересчет запускаются только вручную.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <RunAnalysisButton onCompleted={handleCollectionCompleted} onError={setError} />
            <p className="text-sm text-muted-foreground">
              {collection
                ? `${collection.run.message}: ${collection.run.sourcesProcessed}/${collection.run.sourcesTotal} источников`
                : "Ожидает команды пользователя."}
            </p>
          </CardContent>
        </Card>
      </section>

      {error ? <div className="rounded-lg border border-destructive/40 p-4 text-sm text-destructive">{error}</div> : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={<GraduationCap className="h-5 w-5" />} label="Организаций в пилоте" value={analysis?.dataset.institutions.length ?? 0} />
        <MetricCard icon={<Settings2 className="h-5 w-5" />} label="Программ" value={analysis?.dataset.programs.length ?? 0} />
        <MetricCard icon={<MapPinned className="h-5 w-5" />} label="Районов" value={weightedDistricts.length} />
        <MetricCard icon={<BarChart3 className="h-5 w-5" />} label="Лучший индекс" value={formatScore(topDistrict?.opportunityScore ?? null)} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle>Рейтинг районов</CardTitle>
                <CardDescription>
                  спрос {weights.demand * 100}% · ниша {weights.nicheGap * 100}% · конкуренция{" "}
                  {weights.lowCompetition * 100}% · формы {weights.formatGap * 100}%
                </CardDescription>
              </div>
              <Badge variant="outline">TanStack Table</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {analysis ? <DistrictRatingTable districts={weightedDistricts} /> : <div>Загрузка аналитики...</div>}
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>{topDistrict ? topDistrict.district : "Нет данных"}</CardTitle>
              <CardDescription>Краткое количественное обоснование рекомендации.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-muted-foreground">
            {topDistrict
              ? topDistrict.explanation
              : "Запустите сбор и анализ, чтобы получить район с максимальным индексом возможности."}
            </CardContent>
          </Card>
          <WeightsForm weights={weights} onSubmit={handleWeightsSubmit} />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        {analysis ? <SourceList institutions={analysis.dataset.institutions} /> : null}
        <DistrictCharts districts={weightedDistricts} />
      </section>
    </main>
  );
}

function MetricCard({
  icon,
  label,
  value
}: {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly value: number | string;
}): React.ReactNode {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <strong className="text-3xl">{value}</strong>
        </div>
        <div className="rounded-full bg-primary/10 p-3 text-primary">{icon}</div>
      </CardContent>
    </Card>
  );
}

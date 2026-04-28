"use client";

import dynamic from "next/dynamic";
import type { DistrictAggregate } from "@education/domain";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";

const DistrictChartRenderer = dynamic(
  () => import("./district-chart-renderer").then((module) => module.DistrictChartRenderer),
  {
    ssr: false
  }
);

type DistrictChartsProps = {
  readonly districts: readonly DistrictAggregate[];
};

export function DistrictCharts({ districts }: DistrictChartsProps): React.ReactNode {
  const chartData = districts.slice(0, 7).map((district) => ({
    district: district.district,
    places: district.totalPlaces,
    score: district.opportunityScore ?? 0
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Спрос и предложение</CardTitle>
        <CardDescription>Сравнение топ районов по индексу возможности и количеству мест.</CardDescription>
      </CardHeader>
      <CardContent className="h-80">
        <DistrictChartRenderer chartData={chartData} />
      </CardContent>
    </Card>
  );
}

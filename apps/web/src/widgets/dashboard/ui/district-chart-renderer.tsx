"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

type ChartDataItem = {
  readonly district: string;
  readonly places: number;
  readonly score: number;
};

type DistrictChartRendererProps = {
  readonly chartData: readonly ChartDataItem[];
};

export function DistrictChartRenderer({ chartData }: DistrictChartRendererProps): React.ReactNode {
  return (
    <ResponsiveContainer height="100%" minHeight={280} minWidth={280} width="100%">
      <BarChart data={[...chartData]}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="district" fontSize={12} tickLine={false} />
        <YAxis fontSize={12} tickLine={false} />
        <Tooltip />
        <Bar dataKey="score" fill="hsl(var(--primary))" name="Индекс" radius={[6, 6, 0, 0]} />
        <Bar dataKey="places" fill="hsl(var(--chart-2))" name="Места" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

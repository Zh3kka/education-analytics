"use client";

import { Database, LinkIcon } from "lucide-react";
import type { Institution } from "@education/domain";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";

type SourceListProps = {
  readonly institutions: readonly Institution[];
};

export function SourceList({ institutions }: SourceListProps): React.ReactNode {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Источники данных</CardTitle>
        <CardDescription>Каждая запись хранит тип источника, URL и статус последнего сбора.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {institutions.map((institution) => (
          <div className="rounded-lg border p-4" key={institution.id}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong>{institution.shortName}</strong>
                <p className="text-sm text-muted-foreground">
                  {institution.district} · {institution.campuses.length} корп.
                </p>
              </div>
              <Badge variant={institution.type === "university" ? "default" : "secondary"}>
                {institution.type === "university" ? "вуз" : "колледж"} · #{institution.ranking.rank}
              </Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Источник ТОП: {institution.ranking.sourceName}
            </p>
            <div className="mt-3 grid gap-2">
              {institution.sources.map((source) => (
                <div className="flex items-center gap-2 text-sm text-muted-foreground" key={source.id}>
                  <Database className="h-4 w-4" />
                  <span>{source.type}</span>
                  <LinkIcon className="h-4 w-4" />
                  <span className="truncate">{source.url}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

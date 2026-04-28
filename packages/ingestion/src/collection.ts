import type { AnalysisDataset, CollectionRun } from "@education/domain";
import { seedDataset } from "./seed";
import { sourceParsers, type ParserResult } from "./parsers";

export type CollectionResult = {
  readonly run: CollectionRun;
  readonly dataset: AnalysisDataset;
  readonly parserResults: readonly ParserResult[];
};

export class CollectionQueue {
  private latestRun: CollectionRun = {
    id: "initial",
    status: "idle",
    progress: 0,
    startedAt: null,
    finishedAt: null,
    message: "Сбор еще не запускался",
    sourcesProcessed: 0,
    sourcesTotal: countSources(seedDataset)
  };

  getLatestRun(): CollectionRun {
    return this.latestRun;
  }

  runCollection(): CollectionResult {
    const startedAt = new Date().toISOString();
    const sources = seedDataset.institutions.flatMap((institution) => institution.sources);
    const parserResults = sources.map((source) => {
      const parser = sourceParsers.find((candidate) => candidate.canParse(source));

      if (!parser) {
        return {
          sourceId: source.id,
          parserKind: "custom-page",
          extractedRows: 0,
          normalizedRows: 0
        } satisfies ParserResult;
      }

      return parser.parse(source);
    });

    this.latestRun = {
      id: `run-${Date.now()}`,
      status: "completed",
      progress: 100,
      startedAt,
      finishedAt: new Date().toISOString(),
      message: "Сбор завершен, данные нормализованы и готовы к анализу",
      sourcesProcessed: sources.length,
      sourcesTotal: sources.length
    };

    return {
      run: this.latestRun,
      dataset: seedDataset,
      parserResults
    };
  }
}

export const collectionQueue = new CollectionQueue();

function countSources(dataset: AnalysisDataset): number {
  return dataset.institutions.reduce((sum, institution) => sum + institution.sources.length, 0);
}

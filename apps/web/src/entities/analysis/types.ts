import type {
  AnalysisDataset,
  AnalysisWeights,
  CollectionRun,
  DistrictAggregate
} from "@education/domain";
import type { ParserResult } from "@education/ingestion";

export type AnalysisViewModel = {
  readonly weights: AnalysisWeights;
  readonly districts: readonly DistrictAggregate[];
  readonly dataset: AnalysisDataset;
};

export type CollectionViewModel = {
  readonly run: CollectionRun;
  readonly dataset: AnalysisDataset;
  readonly parserResults: readonly ParserResult[];
};

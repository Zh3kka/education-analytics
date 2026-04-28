import { Injectable } from "@nestjs/common";
import { collectionQueue, type CollectionResult, seedDataset } from "@education/ingestion";
import type { AnalysisDataset, CollectionRun } from "@education/domain";

@Injectable()
export class CollectionService {
  getDataset(): AnalysisDataset {
    return seedDataset;
  }

  getLatestRun(): CollectionRun {
    return collectionQueue.getLatestRun();
  }

  runCollection(): CollectionResult {
    return collectionQueue.runCollection();
  }
}

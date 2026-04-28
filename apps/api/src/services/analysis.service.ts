import { Injectable } from "@nestjs/common";
import { calculateDistrictAggregates, getDefaultWeights, type DistrictAggregate } from "@education/domain";
import { CollectionService } from "./collection.service";

@Injectable()
export class AnalysisService {
  constructor(private readonly collectionService: CollectionService) {}

  getDistrictAggregates(): readonly DistrictAggregate[] {
    return calculateDistrictAggregates(this.collectionService.getDataset(), getDefaultWeights());
  }
}

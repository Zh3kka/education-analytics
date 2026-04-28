import { calculateDistrictAggregates, getDefaultWeights } from "@education/domain";
import { seedDataset } from "@education/ingestion";

export const GET = (): Response => {
  const weights = getDefaultWeights();

  return Response.json({
    weights,
    districts: calculateDistrictAggregates(seedDataset, weights),
    dataset: seedDataset
  });
};

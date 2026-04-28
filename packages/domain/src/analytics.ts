import type {
  AnalysisDataset,
  AnalysisWeights,
  DemandSignal,
  DistrictAggregate,
  EducationProgram,
  ProgramOffer,
  StudyForm
} from "./types";

const studyForms: readonly StudyForm[] = ["full_time", "part_time", "distance"];

const defaultWeights: AnalysisWeights = {
  demand: 0.4,
  nicheGap: 0.3,
  lowCompetition: 0.2,
  formatGap: 0.1
};

type DistrictBucket = {
  readonly district: string;
  readonly institutionIds: Set<string>;
  readonly campusIds: Set<string>;
  readonly programs: EducationProgram[];
  readonly offers: ProgramOffer[];
  readonly demandSignals: DemandSignal[];
};

export const getDefaultWeights = (): AnalysisWeights => defaultWeights;

export const calculateDistrictAggregates = (
  dataset: AnalysisDataset,
  weights: AnalysisWeights = defaultWeights
): readonly DistrictAggregate[] => {
  const offersByProgramId = groupBy(dataset.offers, (offer) => offer.programId);
  const buckets = new Map<string, DistrictBucket>();

  for (const institution of dataset.institutions) {
    const campuses =
      institution.campuses.length > 0
        ? institution.campuses
        : [
            {
              id: `${institution.id}-main`,
              institutionId: institution.id,
              name: "Основной корпус",
              district: institution.district,
              address: institution.address,
              coordinates: institution.coordinates
            }
          ];

    for (const campus of campuses) {
      const bucket = getOrCreateBucket(buckets, campus.district);
      bucket.institutionIds.add(institution.id);
      bucket.campusIds.add(campus.id);
    }
  }

  for (const program of dataset.programs) {
    const institution = dataset.institutions.find((item) => item.id === program.institutionId);

    if (!institution) {
      continue;
    }

    const campusIds = program.campusIds.length > 0 ? program.campusIds : [institution.campuses[0]?.id ?? `${institution.id}-main`];
    const programCampuses = institution.campuses.filter((campus) => campusIds.includes(campus.id));
    const districts = unique(
      (programCampuses.length > 0 ? programCampuses : [{ district: institution.district }]).map(
        (campus) => campus.district
      )
    );

    for (const district of districts) {
      const bucket = getOrCreateBucket(buckets, district);
      bucket.programs.push(program);
      bucket.offers.push(...(offersByProgramId.get(program.id) ?? []));
    }
  }

  for (const signal of dataset.demandSignals) {
    buckets.get(signal.district)?.demandSignals.push(signal);
  }

  const totalPlacesValues = Array.from(buckets.values()).map((bucket) => sumPlaces(bucket.offers));
  const maxPlaces = Math.max(...totalPlacesValues, 1);
  const allDirectionGroups = new Set(dataset.programs.map((program) => program.directionGroup));

  return Array.from(buckets.values())
    .map((bucket) => {
      const totalPlaces = sumPlaces(bucket.offers);
      const contractPrices = bucket.offers
        .map((offer) => offer.pricePerYear)
        .filter((price): price is number => price !== null);
      const averagePrice = contractPrices.length > 0 ? average(contractPrices) : null;
      const forms = unique(bucket.programs.map((program) => program.studyForm));
      const districtDirections = unique(bucket.programs.map((program) => program.directionGroup));
      const demandScore = calculateDemandScore(bucket.demandSignals);
      const nicheGapScore = calculateNicheGapScore(districtDirections.length, allDirectionGroups.size);
      const lowCompetitionScore = calculateLowCompetitionScore(totalPlaces, maxPlaces);
      const formatGapScore = calculateFormatGapScore(forms);
      const opportunityScore =
        demandScore === null
          ? null
          : normalizeScore(
              demandScore * weights.demand +
                nicheGapScore * weights.nicheGap +
                lowCompetitionScore * weights.lowCompetition +
                formatGapScore * weights.formatGap
            );

      return {
        district: bucket.district,
        institutionsCount: bucket.institutionIds.size,
        campusesCount: bucket.campusIds.size,
        totalPlaces,
        averagePrice,
        demandScore,
        nicheGapScore,
        lowCompetitionScore,
        formatGapScore,
        opportunityScore,
        popularDirections: getPopularDirections(bucket.programs),
        studyForms: forms,
        explanation: buildExplanation({
          district: bucket.district,
          totalPlaces,
          institutionsCount: bucket.institutionIds.size,
          campusesCount: bucket.campusIds.size,
          demandScore,
          nicheGapScore,
          lowCompetitionScore,
          formatGapScore,
          opportunityScore
        })
      } satisfies DistrictAggregate;
    })
    .sort((left, right) => (right.opportunityScore ?? -1) - (left.opportunityScore ?? -1));
};

const groupBy = <TItem, TKey>(
  items: readonly TItem[],
  getKey: (item: TItem) => TKey
): Map<TKey, TItem[]> => {
  const grouped = new Map<TKey, TItem[]>();

  for (const item of items) {
    const key = getKey(item);
    const group = grouped.get(key) ?? [];
    group.push(item);
    grouped.set(key, group);
  }

  return grouped;
};

const getOrCreateBucket = (buckets: Map<string, DistrictBucket>, district: string): DistrictBucket => {
  const existing = buckets.get(district);

  if (existing) {
    return existing;
  }

  const bucket: DistrictBucket = {
    district,
    institutionIds: new Set<string>(),
    campusIds: new Set<string>(),
    programs: [],
    offers: [],
    demandSignals: []
  };

  buckets.set(district, bucket);

  return bucket;
};

const unique = <TItem>(items: readonly TItem[]): readonly TItem[] => Array.from(new Set(items));

const average = (values: readonly number[]): number =>
  Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);

const sumPlaces = (offers: readonly ProgramOffer[]): number =>
  offers.reduce((sum, offer) => sum + offer.places, 0);

const calculateDemandScore = (signals: readonly DemandSignal[]): number | null => {
  if (signals.length === 0) {
    return null;
  }

  return normalizeScore(average(signals.map((signal) => signal.value)));
};

const calculateNicheGapScore = (districtDirectionsCount: number, totalDirectionsCount: number): number => {
  if (totalDirectionsCount === 0) {
    return 0;
  }

  return normalizeScore((1 - districtDirectionsCount / totalDirectionsCount) * 100);
};

const calculateLowCompetitionScore = (districtPlaces: number, maxPlaces: number): number =>
  normalizeScore((1 - districtPlaces / maxPlaces) * 100);

const calculateFormatGapScore = (forms: readonly StudyForm[]): number =>
  normalizeScore((1 - forms.length / studyForms.length) * 100);

const normalizeScore = (value: number): number => Math.max(0, Math.min(100, Math.round(value * 10) / 10));

const getPopularDirections = (programs: readonly EducationProgram[]): readonly string[] => {
  const counts = new Map<string, number>();

  for (const program of programs) {
    counts.set(program.directionGroup, (counts.get(program.directionGroup) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)
    .map(([direction]) => direction);
};

const buildExplanation = (input: {
  readonly district: string;
  readonly totalPlaces: number;
  readonly institutionsCount: number;
  readonly campusesCount: number;
  readonly demandScore: number | null;
  readonly nicheGapScore: number;
  readonly lowCompetitionScore: number;
  readonly formatGapScore: number;
  readonly opportunityScore: number | null;
}): string => {
  if (input.opportunityScore === null) {
    return `${input.district}: рекомендация не рассчитана, потому что нет количественного сигнала спроса.`;
  }

  return `${input.district}: ${input.institutionsCount} организаций, ${input.campusesCount} корпусов, ${input.totalPlaces} мест, спрос ${input.demandScore}, дефицит направлений ${input.nicheGapScore}, низкая конкуренция ${input.lowCompetitionScore}, дефицит форм ${input.formatGapScore}.`;
};

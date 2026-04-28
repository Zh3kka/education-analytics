export type InstitutionType = "university" | "college";

export type EducationLevel = "bachelor" | "specialist" | "master" | "secondary";

export type StudyForm = "full_time" | "part_time" | "distance";

export type FundingType = "budget" | "contract";

export type SourceType = "places" | "prices" | "vacancies" | "programs" | "license" | "registry" | "ranking";

export type SourceStatus = "pending" | "success" | "failed";

export type DemandSignalType = "applications_per_place" | "competition_score" | "search_interest";

export type Coordinates = {
  readonly lat: number;
  readonly lng: number;
};

export type DataSource = {
  readonly id: string;
  readonly institutionId: string;
  readonly type: SourceType;
  readonly url: string;
  readonly status: SourceStatus;
  readonly collectedAt: string | null;
  readonly errorMessage?: string;
};

export type Campus = {
  readonly id: string;
  readonly institutionId: string;
  readonly name: string;
  readonly district: string;
  readonly address: string;
  readonly coordinates: Coordinates;
};

export type RankingReference = {
  readonly rank: number;
  readonly sourceName: string;
  readonly sourceUrl: string;
  readonly year: number;
};

export type Institution = {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly type: InstitutionType;
  readonly district: string;
  readonly address: string;
  readonly coordinates: Coordinates;
  readonly inn?: string;
  readonly ogrn?: string;
  readonly website: string;
  readonly ranking: RankingReference;
  readonly campuses: readonly Campus[];
  readonly sources: readonly DataSource[];
};

export type EducationProgram = {
  readonly id: string;
  readonly institutionId: string;
  readonly code: string;
  readonly name: string;
  readonly directionGroup: string;
  readonly level: EducationLevel;
  readonly studyForm: StudyForm;
  readonly campusIds: readonly string[];
};

export type ProgramOffer = {
  readonly id: string;
  readonly programId: string;
  readonly year: number;
  readonly fundingType: FundingType;
  readonly places: number;
  readonly pricePerYear: number | null;
};

export type Vacancy = {
  readonly id: string;
  readonly programId: string;
  readonly year: number;
  readonly course: number;
  readonly freePlaces: number;
};

export type DemandSignal = {
  readonly id: string;
  readonly programCode: string;
  readonly district: string;
  readonly type: DemandSignalType;
  readonly value: number;
  readonly sourceUrl: string;
};

export type AnalysisWeights = {
  readonly demand: number;
  readonly nicheGap: number;
  readonly lowCompetition: number;
  readonly formatGap: number;
};

export type DistrictAggregate = {
  readonly district: string;
  readonly institutionsCount: number;
  readonly campusesCount: number;
  readonly totalPlaces: number;
  readonly averagePrice: number | null;
  readonly demandScore: number | null;
  readonly nicheGapScore: number;
  readonly lowCompetitionScore: number;
  readonly formatGapScore: number;
  readonly opportunityScore: number | null;
  readonly popularDirections: readonly string[];
  readonly studyForms: readonly StudyForm[];
  readonly explanation: string;
};

export type AnalysisDataset = {
  readonly institutions: readonly Institution[];
  readonly programs: readonly EducationProgram[];
  readonly offers: readonly ProgramOffer[];
  readonly vacancies: readonly Vacancy[];
  readonly demandSignals: readonly DemandSignal[];
};

export type CollectionRunStatus = "idle" | "queued" | "running" | "completed" | "failed";

export type CollectionRun = {
  readonly id: string;
  readonly status: CollectionRunStatus;
  readonly progress: number;
  readonly startedAt: string | null;
  readonly finishedAt: string | null;
  readonly message: string;
  readonly sourcesProcessed: number;
  readonly sourcesTotal: number;
};

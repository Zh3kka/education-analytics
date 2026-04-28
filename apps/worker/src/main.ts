import { Worker } from "bullmq";
import { calculateDistrictAggregates, getDefaultWeights } from "@education/domain";
import { collectionQueue } from "@education/ingestion";

type CollectionJobPayload = {
  readonly recalculate: boolean;
};

const connection = {
  host: process.env.REDIS_HOST ?? "localhost",
  port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379
};

const worker = new Worker<CollectionJobPayload>(
  "collection",
  async (job) => {
    const result = collectionQueue.runCollection();

    if (!job.data.recalculate) {
      return {
        run: result.run,
        parserResults: result.parserResults,
        districtsCalculated: 0
      };
    }

    const districts = calculateDistrictAggregates(result.dataset, getDefaultWeights());

    return {
      run: result.run,
      parserResults: result.parserResults,
      districtsCalculated: districts.length
    };
  },
  { connection }
);

worker.on("completed", (job) => {
  console.info(`Collection job ${job.id} completed`);
});

worker.on("failed", (job, error) => {
  console.error(`Collection job ${job?.id ?? "unknown"} failed`, error);
});

const shutdown = async (): Promise<void> => {
  await worker.close();
  process.exit(0);
};

process.on("SIGINT", () => void shutdown());
process.on("SIGTERM", () => void shutdown());

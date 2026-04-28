import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { Queue } from "bullmq";

export type CollectionJobPayload = {
  readonly recalculate: boolean;
};

@Injectable()
export class CollectionQueueService implements OnModuleDestroy {
  private readonly queue = new Queue<CollectionJobPayload>("collection", {
    connection: {
      host: process.env.REDIS_HOST ?? "localhost",
      port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379
    }
  });

  async enqueue(payload: CollectionJobPayload): Promise<string> {
    const job = await this.queue.add("run-collection", payload, {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000
      },
      removeOnComplete: 50,
      removeOnFail: 100
    });

    return job.id ?? "unknown";
  }

  async onModuleDestroy(): Promise<void> {
    await this.queue.close();
  }
}

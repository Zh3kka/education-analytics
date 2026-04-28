import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import type { CollectionRun } from "@education/domain";
import type { CollectionResult } from "@education/ingestion";
import { RunCollectionDto } from "../dto/run-collection.dto";
import { CollectionQueueService } from "../queue/collection-queue.service";
import { CollectionService } from "../services/collection.service";

@ApiTags("collection")
@Controller("collection")
export class CollectionController {
  constructor(
    private readonly collectionService: CollectionService,
    private readonly collectionQueueService: CollectionQueueService
  ) {}

  @ApiOperation({ summary: "Получить статус последнего сбора данных" })
  @Get("latest")
  getLatestRun(): CollectionRun {
    return this.collectionService.getLatestRun();
  }

  @ApiOperation({ summary: "Запустить сбор синхронно для MVP-демонстрации" })
  @Post("run")
  runCollection(@Body() _dto: RunCollectionDto): CollectionResult {
    return this.collectionService.runCollection();
  }

  @ApiOperation({ summary: "Поставить сбор данных в Redis/BullMQ очередь" })
  @Post("enqueue")
  async enqueueCollection(@Body() dto: RunCollectionDto): Promise<{ readonly jobId: string }> {
    const jobId = await this.collectionQueueService.enqueue({
      recalculate: dto.recalculate ?? true
    });

    return { jobId };
  }
}

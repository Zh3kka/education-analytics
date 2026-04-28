import { Module } from "@nestjs/common";
import { AnalysisController } from "./controllers/analysis.controller";
import { CollectionController } from "./controllers/collection.controller";
import { AnalysisService } from "./services/analysis.service";
import { CollectionService } from "./services/collection.service";
import { CollectionQueueService } from "./queue/collection-queue.service";
import { PrismaService } from "./prisma/prisma.service";

@Module({
  controllers: [AnalysisController, CollectionController],
  providers: [AnalysisService, CollectionService, CollectionQueueService, PrismaService]
})
export class AppModule {}

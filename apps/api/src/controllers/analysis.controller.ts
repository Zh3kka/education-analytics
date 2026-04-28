import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import type { DistrictAggregate } from "@education/domain";
import { AnalysisService } from "../services/analysis.service";

@ApiTags("analysis")
@Controller("analysis")
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @ApiOperation({ summary: "Получить количественный рейтинг районов" })
  @Get("districts")
  getDistrictAggregates(): readonly DistrictAggregate[] {
    return this.analysisService.getDistrictAggregates();
  }
}

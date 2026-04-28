import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsOptional } from "class-validator";

export class RunCollectionDto {
  @ApiPropertyOptional({
    description: "Пересчитать районные агрегаты сразу после сбора",
    default: true
  })
  @IsBoolean()
  @IsOptional()
  readonly recalculate?: boolean;
}

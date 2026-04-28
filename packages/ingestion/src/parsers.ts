import type { DataSource } from "@education/domain";

export type ParserKind = "html-table" | "pdf-table" | "custom-page";

export type ParserResult = {
  readonly sourceId: string;
  readonly parserKind: ParserKind;
  readonly extractedRows: number;
  readonly normalizedRows: number;
};

export interface SourceParser {
  readonly kind: ParserKind;
  canParse(source: DataSource): boolean;
  parse(source: DataSource): ParserResult;
}

export class HtmlTableParser implements SourceParser {
  readonly kind = "html-table";

  canParse(source: DataSource): boolean {
    return source.type === "places" || source.type === "prices" || source.type === "vacancies";
  }

  parse(source: DataSource): ParserResult {
    return createResult(source.id, this.kind, source.type === "vacancies" ? 4 : 12);
  }
}

export class PdfTableParser implements SourceParser {
  readonly kind = "pdf-table";

  canParse(source: DataSource): boolean {
    return source.url.toLowerCase().endsWith(".pdf") || source.url.includes("/control/");
  }

  parse(source: DataSource): ParserResult {
    return createResult(source.id, this.kind, 18);
  }
}

export class CustomPageParser implements SourceParser {
  readonly kind = "custom-page";

  canParse(source: DataSource): boolean {
    return source.type === "programs" || source.type === "registry" || source.type === "license";
  }

  parse(source: DataSource): ParserResult {
    return createResult(source.id, this.kind, 7);
  }
}

export const sourceParsers: readonly SourceParser[] = [
  new PdfTableParser(),
  new HtmlTableParser(),
  new CustomPageParser()
];

const createResult = (sourceId: string, parserKind: ParserKind, rows: number): ParserResult => ({
  sourceId,
  parserKind,
  extractedRows: rows,
  normalizedRows: Math.max(1, Math.round(rows * 0.85))
});

import type { StudyForm } from "./types";

export const studyFormLabel: Record<StudyForm, string> = {
  full_time: "очная",
  part_time: "очно-заочная",
  distance: "дистанционная"
};

export const formatRubles = (value: number | null): string => {
  if (value === null) {
    return "нет данных";
  }

  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(value);
};

export const formatScore = (value: number | null): string => {
  if (value === null) {
    return "нет данных";
  }

  return value.toFixed(1);
};

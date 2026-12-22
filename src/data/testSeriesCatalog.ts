import type { NeetCbtQuestion, NeetCbtTestMeta } from "@/data/neetTestTypes";
import { NEET_BIOLOGY_QUESTIONS, NEET_BIOLOGY_TEST_META } from "@/data/neetBiologyUnits1to5";
import { NEET_PHYSICS_QUESTIONS, NEET_PHYSICS_TEST_META } from "@/data/neetPhysicsUnits1to3";

export type TestSeriesSlug = "physics" | "biology";

export interface TestSeriesCatalogEntry {
  slug: TestSeriesSlug;
  meta: NeetCbtTestMeta;
  questions: NeetCbtQuestion[];
  summaryText: string;
  unitsPreviewLine: string;
}

export const TEST_SERIES_CATALOG: TestSeriesCatalogEntry[] = [
  {
    slug: "biology",
    meta: NEET_BIOLOGY_TEST_META,
    questions: NEET_BIOLOGY_QUESTIONS,
    summaryText:
      "100 NCERT-line PYQ practice questions across all 5 Class 11 Biology units (20 questions per unit). Answer keys and short solutions unlock right after you submit.",
    unitsPreviewLine:
      "Diversity in Living World (20) · Structural Organisation (20) · Cell Structure (20) · Plant Physiology (20) · Human Physiology (20) — By Dr. Dheeraj Tiwari",
  },
  {
    slug: "physics",
    meta: NEET_PHYSICS_TEST_META,
    questions: NEET_PHYSICS_QUESTIONS,
    summaryText:
      "A complete 60-question PYQ-pattern practice test (20 questions per unit). Take g = 10 m/s² unless stated otherwise. Answer keys and hints appear after submitting your attempt.",
    unitsPreviewLine:
      "Unit 1: Physics & Measurement (20 Qs) · Unit 2: Kinematics (20 Qs) · Unit 3: Laws of Motion (20 Qs) — By Dr. Dheeraj Tiwari",
  },
];

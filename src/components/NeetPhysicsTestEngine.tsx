"use client";

import { NeetCbtTestEngine } from "@/components/NeetCbtTestEngine";
import { NEET_PHYSICS_QUESTIONS, NEET_PHYSICS_TEST_META } from "@/data/neetPhysicsUnits1to3";

interface NeetPhysicsTestEngineProps {
  showFullscreenLink?: boolean;
}

export function NeetPhysicsTestEngine({
  showFullscreenLink = false,
}: NeetPhysicsTestEngineProps) {
  return (
    <NeetCbtTestEngine
      meta={NEET_PHYSICS_TEST_META}
      questions={NEET_PHYSICS_QUESTIONS}
      showFullscreenLink={showFullscreenLink}
    />
  );
}

// Define the canonical order of all business investment stages.

import { BusinessInvestmentStage } from '@/types';

// This is used to determine the "distance" between stages.
const ALL_STAGES_ORDERED: BusinessInvestmentStage[] = [
  BusinessInvestmentStage.PRE_SEED,
  BusinessInvestmentStage.SEED,
  BusinessInvestmentStage.SERIES_A,
  BusinessInvestmentStage.SERIES_B,
  BusinessInvestmentStage.SERIES_C,
  BusinessInvestmentStage.SERIES_D,
  BusinessInvestmentStage.LATE_STAGE,
];

// Helper function to get the numerical index of a stage in its canonical order.
function getStageIndex(stage: BusinessInvestmentStage): number {
  const index = ALL_STAGES_ORDERED.indexOf(stage);
  if (index === -1) {
    throw new Error(
      `Internal error: Stage "${stage}" is not defined in the canonical order.`
    );
  }
  return index;
}

/**
 * Maps a given investment stage value to its nearest available stage from a list.
 *
 * "Nearest" is determined by the proximity in the canonical order of investment stages.
 * If two available stages are equidistant, the stage that appears earlier in the
 * canonical order (e.g., PRE_SEED is earlier than SEED) is preferred.
 *
 * @param value The target investment stage.
 * @param availableValues An array of available investment stages to choose from. Must not be empty.
 * @returns The stage from availableValues that is closest to the target value.
 * @throws Error if availableValues is empty.
 */
export function mapToClosestAvailableInvestmentStage(
  value: BusinessInvestmentStage,
  availableValues: BusinessInvestmentStage[]
): BusinessInvestmentStage {
  if (availableValues.length === 0) {
    throw new Error('The list of availableValues cannot be empty.');
  }

  // If the target value itself is present in the available set, it's the closest.
  if (availableValues.includes(value)) {
    return value;
  }

  const targetIndex = getStageIndex(value);

  let minDistance = Infinity;
  // Initialize closestStage with the first available value as a default.
  // This ensures closestStage is always assigned a valid BusinessInvestmentStage.
  let closestStage: BusinessInvestmentStage = availableValues[0];

  for (const candidateStage of availableValues) {
    const candidateIndex = getStageIndex(candidateStage);
    const distance = Math.abs(targetIndex - candidateIndex);

    if (distance < minDistance) {
      minDistance = distance;
      closestStage = candidateStage;
    } else if (distance === minDistance) {
      // Tie-breaking rule: if distances are equal,
      // prefer the stage that is earlier in the canonical order.
      const currentClosestStageIndex = getStageIndex(closestStage);
      if (candidateIndex < currentClosestStageIndex) {
        closestStage = candidateStage;
      }
    }
  }

  return closestStage;
}

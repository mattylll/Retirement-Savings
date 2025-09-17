
import { useMemo } from 'react';
import type { CalculatorInputs, CalculatorResults, ProjectionDataPoint } from '../types';

export const useRetirementCalculator = (inputs: CalculatorInputs): CalculatorResults => {
  return useMemo(() => {
    const {
      currentAge,
      retirementAge,
      currentSavings,
      monthlyContribution,
      annualGrowthRate,
      targetRetirementPot
    } = inputs;

    const projectionData: ProjectionDataPoint[] = [];
    let runningTotal = currentSavings;
    const yearsToRetirement = Math.max(0, retirementAge - currentAge);
    const annualContribution = monthlyContribution * 12;
    const growthRateDecimal = annualGrowthRate / 100;

    // Initial state at current age
    projectionData.push({ age: currentAge, value: Math.round(runningTotal) });
    let totalContributionsMade = 0;

    for (let i = 1; i <= yearsToRetirement; i++) {
      const growth = runningTotal * growthRateDecimal;
      runningTotal += growth + annualContribution;
      totalContributionsMade += annualContribution;
      projectionData.push({ age: currentAge + i, value: Math.round(runningTotal) });
    }

    const projectedValue = yearsToRetirement > 0 ? Math.round(runningTotal) : currentSavings;
    const totalGrowth = projectedValue - currentSavings - totalContributionsMade;

    return {
      projectedValue,
      totalContributions: totalContributionsMade,
      totalGrowth,
      shortfallOrSurplus: projectedValue - targetRetirementPot,
      projectionData,
    };
  }, [inputs]);
};

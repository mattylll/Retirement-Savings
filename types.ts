
export interface CalculatorInputs {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualGrowthRate: number;
  targetRetirementPot: number;
}

export interface ProjectionDataPoint {
  age: number;
  value: number;
}

export interface CalculatorResults {
  projectedValue: number;
  totalContributions: number;
  totalGrowth: number;
  shortfallOrSurplus: number;
  projectionData: ProjectionDataPoint[];
}

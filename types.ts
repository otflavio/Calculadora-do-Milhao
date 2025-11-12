
export enum RateType {
  Anual = 'anual',
  Mensal = 'mensal',
}

export interface CalculationInput {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  rateType: RateType;
}

export interface ChartDataPoint {
  period: number;
  totalAcumulado: number;
  valorInvestido: number;
  totalJuros: number;
}

export interface AnnualData {
  ano: number;
  investimentoAnual: number;
  jurosDoAno: number;
  totalInvestido: number;
  totalJuros: number;
  totalAcumulado: number;
}

export interface CalculationResult {
  timeToTargetMonths: number;
  finalAmount: number;
  totalInvested: number;
  totalInterest: number;
  compositionData: { name: string; value: number }[];
  evolutionData: ChartDataPoint[];
  annualBreakdown: AnnualData[];
}


import { RateType, CalculationInput, CalculationResult, ChartDataPoint, AnnualData } from '../types';

const TARGET_AMOUNT = 1000000;

export const calculateCompoundInterest = (input: CalculationInput): CalculationResult => {
  const { initialValue, monthlyValue, interestRate, rateType } = input;

  const monthlyRate =
    rateType === RateType.Anual
      ? Math.pow(1 + interestRate / 100, 1 / 12) - 1
      : interestRate / 100;

  let balance = initialValue;
  let totalInvested = initialValue;
  let totalInterest = 0;
  let months = 0;
  
  const monthlyData: {
    month: number;
    balance: number;
    invested: number;
    interest: number;
  }[] = [{ month: 0, balance: initialValue, invested: initialValue, interest: 0 }];

  if (initialValue >= TARGET_AMOUNT) {
    return {
      timeToTargetMonths: 0,
      finalAmount: initialValue,
      totalInvested: initialValue,
      totalInterest: 0,
      compositionData: [
        { name: 'Valor Investido', value: initialValue },
        { name: 'Total em Juros', value: 0 },
      ],
      evolutionData: [{ period: 0, totalAcumulado: initialValue, valorInvestido: initialValue, totalJuros: 0}],
      annualBreakdown: [{ ano: 0, investimentoAnual: 0, jurosDoAno: 0, totalInvestido: initialValue, totalJuros: 0, totalAcumulado: initialValue }],
    };
  }


  while (balance < TARGET_AMOUNT) {
    months++;
    const interestThisMonth = balance * monthlyRate;
    totalInterest += interestThisMonth;
    
    balance += interestThisMonth;

    if(monthlyValue > 0) {
        balance += monthlyValue;
        totalInvested += monthlyValue;
    }

    monthlyData.push({
        month: months,
        balance: balance,
        invested: totalInvested,
        interest: totalInterest
    });

    if (months > 12 * 100) { // Safety break after 100 years
        break;
    }
  }

  const annualBreakdown: AnnualData[] = [];
  let lastYearEndBalance = initialValue;
  let lastYearEndInterest = 0;
  let lastYearEndInvested = initialValue;

  const totalYears = Math.ceil(months / 12);

  for (let year = 1; year <= totalYears; year++) {
    const endMonth = Math.min(year * 12, months);
    const yearData = monthlyData[endMonth];
    
    const startMonth = (year - 1) * 12;
    let investimentoAnual = 0;
    for(let i = startMonth + 1; i <= endMonth; i++) {
        investimentoAnual += monthlyValue;
    }

    const jurosDoAno = yearData.interest - lastYearEndInterest;
    
    annualBreakdown.push({
      ano: year,
      investimentoAnual: investimentoAnual,
      jurosDoAno: jurosDoAno,
      totalInvestido: yearData.invested,
      totalJuros: yearData.interest,
      totalAcumulado: yearData.balance,
    });
    
    lastYearEndBalance = yearData.balance;
    lastYearEndInterest = yearData.interest;
    lastYearEndInvested = yearData.invested;
  }
  
  const evolutionData: ChartDataPoint[] = annualBreakdown.map(yearData => ({
      period: yearData.ano,
      totalAcumulado: yearData.totalAcumulado,
      valorInvestido: yearData.totalInvestido,
      totalJuros: yearData.totalJuros,
  }));
  evolutionData.unshift({
      period: 0,
      totalAcumulado: initialValue,
      valorInvestido: initialValue,
      totalJuros: 0,
  });


  return {
    timeToTargetMonths: months,
    finalAmount: balance,
    totalInvested: totalInvested,
    totalInterest: totalInterest,
    compositionData: [
      { name: 'Valor Investido', value: totalInvested },
      { name: 'Total em Juros', value: totalInterest },
    ],
    evolutionData,
    annualBreakdown,
  };
};


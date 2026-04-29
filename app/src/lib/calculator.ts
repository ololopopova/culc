export interface CalcInputs {
  people: number;
  salary: number;
  hours: number;
  fotPercent: number;
  turnover: number;
  burnout: number;
  replacement: number;
}

export const defaultInputs: CalcInputs = {
  people: 100,
  salary: 150_000,
  hours: 11,
  fotPercent: 15,
  turnover: 25,
  burnout: 30,
  replacement: 1.0,
};

export interface CalcResult {
  hourlyRate: number;
  totalMonthly: number;
  totalYearly: number;
  wasteMonthly: number;
  wasteYearly: number;
  fotPercentOfPayroll: number;
  multiplier: number;
  opportunityMonthly: number;
  opportunityYearly: number;
  burnoutFirings: number;
  turnoverCost: number;
  grandTotalYearly: number;
  extendedTotalYearly: number;
}

export function calculate(input: CalcInputs): CalcResult {
  const { people, salary, hours, fotPercent, turnover, burnout, replacement } =
    input;

  const hourlyRate = (salary * 1.302) / 168;
  const totalMonthly = people * hourlyRate * hours * 4.33;
  const totalYearly = totalMonthly * 12;

  const wasteMonthly = totalMonthly * 0.5;
  const wasteYearly = wasteMonthly * 12;
  const payroll = people * salary;
  const fotPercentOfPayroll = payroll > 0 ? (totalMonthly / payroll) * 100 : 0;

  const multiplier = fotPercent > 0 ? 1 / (fotPercent / 100) : 0;
  const opportunityMonthly = wasteMonthly * multiplier;
  const opportunityYearly = opportunityMonthly * 12;

  const annualSalary = salary * 12;
  const burnoutFirings = people * (turnover / 100) * (burnout / 100);
  const turnoverCost = burnoutFirings * annualSalary * replacement;

  const grandTotalYearly = wasteYearly + opportunityYearly + turnoverCost;
  const extendedTotalYearly = wasteMonthly * 1.5 * 12 * multiplier + turnoverCost;

  return {
    hourlyRate,
    totalMonthly,
    totalYearly,
    wasteMonthly,
    wasteYearly,
    fotPercentOfPayroll,
    multiplier,
    opportunityMonthly,
    opportunityYearly,
    burnoutFirings,
    turnoverCost,
    grandTotalYearly,
    extendedTotalYearly,
  };
}

export function fmt(n: number): string {
  if (!isFinite(n) || isNaN(n)) return '—';
  return Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ');
}

// Short compact format for card headlines: "5.5 млн", "510 млн", "1.2 млрд".
// Decimal separator is a dot to match Figma typography.
export function fmtShort(n: number): string {
  if (!isFinite(n) || isNaN(n) || n === 0) return '0';
  const abs = Math.abs(n);
  const fmtNum = (v: number): string => {
    if (Math.abs(v) >= 100) return Math.round(v).toString();
    const rounded = Math.round(v * 10) / 10;
    return rounded.toFixed(1).replace(/\.0$/, '');
  };
  if (abs >= 1e9) return `${fmtNum(n / 1e9)} млрд`;
  if (abs >= 1e6) return `${fmtNum(n / 1e6)} млн`;
  if (abs >= 1e3) return `${Math.round(n / 1e3)} тыс`;
  return fmt(n);
}

export interface Debt {
  id: string;
  name: string;
  originalBalance: number;
  currentBalance: number;
  rate: number;
  weeklyPayment: number;
}

export interface PayoffResult {
  weeks: number;
  years: number;
  months: number;
  totalPaid: number;
  totalInterest: number;
}

export function calculatePayoff(
  debt: number,
  annualRate: number,
  weeklyPayment: number
): PayoffResult | null {
  const safeDebt = Number(debt || 0);
  const safeRate = Number(annualRate || 0);
  const safePayment = Number(weeklyPayment || 0);

  if (safeDebt <= 0 || safePayment <= 0) return null;

  const weeklyRate = safeRate / 100 / 52;
  const firstWeekInterest = safeDebt * weeklyRate;

  if (safePayment <= firstWeekInterest) return null;

  let balance = safeDebt;
  let totalPaid = 0;
  let weeks = 0;
  const maxWeeks = 52 * 100;

  while (balance > 0 && weeks < maxWeeks) {
    const interest = balance * weeklyRate;
    const scheduledPrincipal = safePayment - interest;

    if (scheduledPrincipal <= 0) return null;

    const principalPaid = Math.min(balance, scheduledPrincipal);
    const actualPayment = principalPaid + interest;

    balance -= principalPaid;
    totalPaid += actualPayment;
    weeks++;

    if (balance < 0.01) balance = 0;
  }

  if (weeks >= maxWeeks) return null;

  let years = Math.floor(weeks / 52);
  let months = Math.round((weeks % 52) / 4.33);

  if (months === 12) {
    years += 1;
    months = 0;
  }

  const totalInterest = Math.max(totalPaid - safeDebt, 0);

  return {
    weeks,
    years,
    months,
    totalPaid,
    totalInterest,
  };
}

export function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));
}

export function formatTime(years: number, months: number) {
  const parts: string[] = [];
  if (years > 0) parts.push(`${years}y`);
  if (months > 0) parts.push(`${months}m`);
  return parts.join(" ") || "<1m";
}

export function formatTimeLong(years: number, months: number) {
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} year${years !== 1 ? "s" : ""}`);
  if (months > 0) parts.push(`${months} month${months !== 1 ? "s" : ""}`);
  return parts.join(", ") || "Less than a month";
}
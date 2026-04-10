import { Card } from "@/components/ui/card";
import { Lightbulb, TrendingUp, AlertCircle } from "lucide-react";
import { formatCurrency } from "@/lib/debt";

interface Result {
  weeks: number; years: number; months: number; totalPaid: number; totalInterest: number;
}

interface Props {
  result: Result;
  boosted: Result | null | undefined;
  debt: number;
  rate: number;
  payment: number;
}

const InsightsSection = ({ result, boosted, debt, rate, payment }: Props) => {
  const interestRatio = Math.round((result.totalInterest / result.totalPaid) * 100);
  const firstWeekInterest = debt * (rate / 100 / 52);
  const firstWeekPrincipal = payment - firstWeekInterest;
  const firstWeekInterestPct = Math.round((firstWeekInterest / payment) * 100);

  const insights: { icon: React.ReactNode; text: string }[] = [];

  if (boosted) {
    const saved = result.totalInterest - boosted.totalInterest;
    insights.push({
      icon: <TrendingUp className="h-4 w-4 text-primary shrink-0" />,
      text: `You could save ${formatCurrency(saved)} in interest by adding just $20 to your weekly payment.`,
    });
  }

  if (firstWeekInterestPct > 40) {
    insights.push({
      icon: <AlertCircle className="h-4 w-4 text-warning shrink-0" />,
      text: `Right now, ${firstWeekInterestPct}% of each payment (${formatCurrency(firstWeekInterest)}) goes straight to interest. Only ${formatCurrency(firstWeekPrincipal)} reduces your debt.`,
    });
  }

  if (interestRatio > 30) {
    insights.push({
      icon: <Lightbulb className="h-4 w-4 text-highlight shrink-0" />,
      text: `Over the life of this debt, ${interestRatio}% of your total payments will be interest — that's ${formatCurrency(result.totalInterest)} you'll never see again.`,
    });
  }

  if (result.totalPaid > debt * 1.5) {
    insights.push({
      icon: <Lightbulb className="h-4 w-4 text-highlight shrink-0" />,
      text: `You'll pay back ${formatCurrency(result.totalPaid)} on a ${formatCurrency(debt)} debt. Every extra dollar you pay now saves you money in the long run.`,
    });
  }

  if (insights.length === 0) return null;

  return (
    <Card className="card-shine border-border/50 p-5 space-y-3 animate-slide-up" style={{ animationDelay: "0.25s" }}>
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Insights</h2>
      <div className="space-y-3">
        {insights.map((insight, i) => (
          <div key={i} className="flex gap-3 items-start">
            {insight.icon}
            <p className="text-sm text-secondary-foreground leading-relaxed">{insight.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default InsightsSection;

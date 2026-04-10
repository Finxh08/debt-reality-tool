import { Card } from "@/components/ui/card";
import { Wallet, Clock, TrendingDown } from "lucide-react";
import { formatCurrency, formatTimeLong } from "@/lib/debt";

interface Props {
  result: { years: number; months: number; totalPaid: number; totalInterest: number };
  debt: number;
}

const SummaryCard = ({ result, debt }: Props) => {
  const interestRatio = Math.round((result.totalInterest / result.totalPaid) * 100);

  return (
    <Card className="card-shine border-border/50 p-5 space-y-4 animate-slide-up" style={{ animationDelay: "0.15s" }}>
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Payoff Summary</h2>

      <div className="grid grid-cols-3 gap-3">
        <StatBlock
          icon={<Wallet className="h-4 w-4 text-primary" />}
          label="Current Debt"
          value={formatCurrency(debt)}
        />
        <StatBlock
          icon={<Clock className="h-4 w-4 text-highlight" />}
          label="Debt-Free In"
          value={formatTimeLong(result.years, result.months)}
        />
        <StatBlock
          icon={<TrendingDown className="h-4 w-4 text-destructive" />}
          label="Interest Cost"
          value={formatCurrency(result.totalInterest)}
          sub={`${interestRatio}% of payments`}
        />
      </div>

      {/* Interest ratio bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] text-muted-foreground">
          <span>Principal</span>
          <span>Interest</span>
        </div>
        <div className="h-2 rounded-full bg-secondary overflow-hidden flex">
          <div className="h-full bg-primary rounded-l-full" style={{ width: `${100 - interestRatio}%` }} />
          <div className="h-full bg-destructive/70 rounded-r-full" style={{ width: `${interestRatio}%` }} />
        </div>
      </div>
    </Card>
  );
};

function StatBlock({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1.5">{icon}<span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">{label}</span></div>
      <p className="text-sm font-bold text-foreground font-mono leading-tight">{value}</p>
      {sub && <p className="text-[10px] text-muted-foreground">{sub}</p>}
    </div>
  );
}

export default SummaryCard;

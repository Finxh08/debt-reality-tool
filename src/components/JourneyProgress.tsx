import { Card } from "@/components/ui/card";
import { Flag, MapPin, TrendingUp } from "lucide-react";
import { formatCurrency, formatTime } from "@/lib/debt";

interface Props {
  result: {
    weeks: number;
    years: number;
    months: number;
    totalPaid: number;
    totalInterest: number;
  };
  currentBalance: number;
  originalBalance: number;
}

const JourneyProgress = ({ result, currentBalance, originalBalance }: Props) => {
  const safeCurrent = Number(currentBalance || 0);
  const safeOriginal = Math.max(Number(originalBalance || 0), safeCurrent);

  const paidOff = Math.max(0, safeOriginal - safeCurrent);
  const progress = safeOriginal > 0 ? Math.min((paidOff / safeOriginal) * 100, 100) : 0;

  const milestones = [
    { pct: 25, label: "25%" },
    { pct: 50, label: "50%" },
    { pct: 75, label: "75%" },
  ];

  return (
    <Card
      className="card-shine border-border/50 p-5 space-y-4 animate-slide-up"
      style={{ animationDelay: "0.1s" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Your Journey
          </h2>
          <p className="text-sm text-foreground font-semibold mt-1">
            {formatCurrency(paidOff)} paid off
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs font-mono text-primary font-semibold">
            {progress.toFixed(0)}% complete
          </span>
          <p className="text-[11px] text-muted-foreground mt-1">
            Debt-free in {formatTime(result.years, result.months)}
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-highlight transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="relative mt-2 h-8">
          {milestones.map((m) => (
            <div
              key={m.pct}
              className="absolute top-0 flex flex-col items-center"
              style={{ left: `${m.pct}%`, transform: "translateX(-50%)" }}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full mb-1 ${progress >= m.pct ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
              />
              <span
                className={`text-[10px] whitespace-nowrap ${progress >= m.pct ? "text-primary" : "text-muted-foreground"
                  }`}
              >
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-">
        <div className="rounded-xl bg-secondary/40 border border-border/40 p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground uppercase tracking-wider">
            <MapPin className="h-3 w-3 text-destructive" />
            Remaining
          </div>
          <p className="text-sm font-mono font-semibold text-foreground mt-1">
            {formatCurrency(safeCurrent)}
          </p>
        </div>

        <div className="rounded-xl bg-secondary/40 border border-border/40 p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground uppercase tracking-wider">
            <TrendingUp className="h-3 w-3 text-primary" />
            Started At
          </div>
          <p className="text-sm font-mono font-semibold text-foreground mt-1">
            {formatCurrency(safeOriginal)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end text-xs text-primary font-medium">
        <Flag className="h-3 w-3 mr-1" />
        Debt Free
      </div>
    </Card>
  );
};

export default JourneyProgress;
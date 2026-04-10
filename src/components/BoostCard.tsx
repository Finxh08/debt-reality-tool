import { useMemo, useState } from "react";
import { Zap, Clock3, PiggyBank } from "lucide-react";
import { Card } from "@/components/ui/card";
import { calculatePayoff, formatCurrency, formatTimeLong } from "@/lib/debt";

interface Props {
  result: {
    years: number;
    months: number;
    totalInterest: number;
  };
  payment: number;
  debt?: number;
  rate?: number;
}

const BoostCard = ({ result, payment, debt = 0, rate = 0 }: Props) => {
  const [boost, setBoost] = useState(20);

  const scenario = useMemo(() => {
    const safeDebt = Number(debt ?? 0);
    const safeRate = Number(rate ?? 0);
    const safePayment = Number(payment ?? 0);

    if (!safeDebt || !safeRate || !safePayment) return null;

    return calculatePayoff(safeDebt, safeRate, safePayment + boost);
  }, [debt, rate, payment, boost]);

  const currentYears = Number(result.years ?? 0);
  const currentMonthsOnly = Number(result.months ?? 0);
  const currentTotalInterest = Number(result.totalInterest ?? 0);

  const currentMonthsTotal = currentYears * 12 + currentMonthsOnly;

  const scenarioYears = Number(scenario?.years ?? 0);
  const scenarioMonthsOnly = Number(scenario?.months ?? 0);
  const scenarioTotalInterest = Number(scenario?.totalInterest ?? 0);

  const scenarioMonthsTotal = scenarioYears * 12 + scenarioMonthsOnly;

  const fasterByMonths = scenario
    ? Math.max(currentMonthsTotal - scenarioMonthsTotal, 0)
    : 0;

  const interestSaved = scenario
    ? Math.max(currentTotalInterest - scenarioTotalInterest, 0)
    : 0;

  return (
    <Card className="card-shine border border-primary/20 p-5 glow-primary animate-slide-up">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Zap className="h-5 w-5 text-primary" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground">
            Get out faster
          </h3>
          <p className="text-sm text-muted-foreground">
            See how a small weekly increase changes your payoff
          </p>

          <p className="text-xs text-muted-foreground uppercase tracking-wider mt-4 mb-2">
            Choose an extra amount
          </p>

          <div className="flex gap-2">
            {[10, 20, 50].map((value) => (
              <button
                key={value}
                onClick={() => setBoost(value)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${boost === value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-foreground border border-border/50"
                  }`}
              >
                +${value}
              </button>
            ))}
          </div>

          {scenario && (
            <>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-xl bg-secondary/40 border border-border/40 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground uppercase tracking-wider">
                    <Clock3 className="h-3 w-3 text-primary" />
                    Faster By
                  </div>
                  <p className="text-lg font-semibold text-primary mt-1">
                    {fasterByMonths > 0
                      ? formatTimeLong(
                        Math.floor(fasterByMonths / 12),
                        fasterByMonths % 12
                      )
                      : "Minimal change"}
                  </p>
                </div>

                <div className="rounded-xl bg-secondary/40 border border-border/40 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground uppercase tracking-wider">
                    <PiggyBank className="h-3 w-3 text-primary" />
                    Interest Saved
                  </div>
                  <p className="text-lg font-semibold text-primary mt-1">
                    {formatCurrency(interestSaved)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-center text-muted-foreground mt-4">
                Pay{" "}
                <span className="text-foreground font-medium">
                  {formatCurrency(Number(payment ?? 0) + boost)}
                </span>{" "}
                instead of{" "}
                <span className="text-foreground font-medium">
                  {formatCurrency(Number(payment ?? 0))}
                </span>
              </p>

              <p className="text-sm text-center text-primary font-medium mt-2">
                Debt-free in {formatTimeLong(scenarioYears, scenarioMonthsOnly)}
              </p>
            </>
          )}
        </div>
      </div>
    </Card>
  );
};

export default BoostCard;
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Debt, calculatePayoff, formatCurrency, formatTime } from "@/lib/debt";

interface Props {
  debt: Debt;
}

const DebtCard = ({ debt }: Props) => {
  const result = calculatePayoff(
    Number(debt.currentBalance || 0),
    Number(debt.rate || 0),
    Number(debt.weeklyPayment || 0)
  );

  const safeOriginal = Math.max(
    Number(debt.originalBalance || 0),
    Number(debt.currentBalance || 0)
  );

  const paidOff = Math.max(0, safeOriginal - Number(debt.currentBalance || 0));
  const progress = safeOriginal > 0 ? Math.min((paidOff / safeOriginal) * 100, 100) : 0;

  return (
    <Link to={`/debt/${debt.id}`}>
      <Card className="card-shine border-border/50 p-4 hover:border-primary/30 transition-all duration-200">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{debt.name}</h3>
            <p className="text-sm text-muted-foreground">
              {Number(debt.rate || 0)}% APR · {formatCurrency(Number(debt.weeklyPayment || 0))}/wk
            </p>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground mt-1" />
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-3xl font-bold text-foreground font-mono">
              {formatCurrency(Number(debt.currentBalance || 0))}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatCurrency(paidOff)} paid off • {progress.toFixed(0)}% complete
            </p>
          </div>

          {result && (
            <span className="text-sm font-semibold text-primary whitespace-nowrap">
              {formatTime(result.years, result.months)}
            </span>
          )}
        </div>

        <div className="mt-3 h-2 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-highlight"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Card>
    </Link>
  );
};

export default DebtCard;
import { useMemo, useState } from "react";
import { Sparkles, Wallet, Clock, TrendingDown, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Debt, calculatePayoff, formatCurrency, formatTimeLong } from "@/lib/debt";
import DebtCard from "@/components/DebtCard";
import AddDebtDialog from "@/components/AddDebtDialog";
import StrategySection from "@/components/StrategySection";
import RecommendedActionCard from "@/components/RecommendedActionCard";

interface Props {
  debts: Debt[];
  addDebt: (d: Omit<Debt, "id">) => void;
}

type StrategyMode = "avalanche" | "snowball";

const Dashboard = ({ debts, addDebt }: Props) => {
  const [strategyMode, setStrategyMode] = useState<StrategyMode>("avalanche");

  const sortedDebts = useMemo(() => {
    const copy = [...debts];

    if (strategyMode === "avalanche") {
      return copy.sort((a, b) => Number(b.rate || 0) - Number(a.rate || 0));
    }

    return copy.sort(
      (a, b) => Number(a.currentBalance || 0) - Number(b.currentBalance || 0)
    );
  }, [debts, strategyMode]);

  const stats = useMemo(() => {
    const results = sortedDebts.map((d) => ({
      debt: d,
      result: calculatePayoff(
        Number(d.currentBalance || 0),
        Number(d.rate || 0),
        Number(d.weeklyPayment || 0)
      ),
    }));

    const totalDebt = sortedDebts.reduce(
      (s, d) => s + Number(d.currentBalance || 0),
      0
    );
    const totalInterest = results.reduce(
      (s, r) => s + Number(r.result?.totalInterest ?? 0),
      0
    );
    const totalWeeklyPayments = sortedDebts.reduce(
      (s, d) => s + Number(d.weeklyPayment || 0),
      0
    );
    const longestWeeks = Math.max(0, ...results.map((r) => r.result?.weeks ?? 0));
    const years = Math.floor(longestWeeks / 52);
    const months = Math.round((longestWeeks % 52) / 4.33);

    return { totalDebt, totalInterest, totalWeeklyPayments, years, months };
  }, [sortedDebts]);

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-6 sm:pt-10">
      <div className="mx-auto max-w-lg space-y-5">
        <div className="text-center space-y-2 animate-slide-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" />
            Debt Reality Tool
          </div>

          {sortedDebts.length > 0 ? (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Debt-free in{" "}
                <span className="text-gradient-primary">
                  {formatTimeLong(stats.years, stats.months)}
                </span>
              </h1>
              <p className="text-sm text-muted-foreground">
                {sortedDebts.length} debt{sortedDebts.length !== 1 ? "s" : ""} ·{" "}
                {formatCurrency(stats.totalDebt)} total
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                See your path out of debt
              </h1>
              <p className="text-sm text-muted-foreground">
                Add your debts to see your real timeline
              </p>
            </>
          )}
        </div>

        {sortedDebts.length > 0 && (
          <Card
            className="card-shine border-border/50 p-5 animate-slide-up"
            style={{ animationDelay: "0.05s" }}
          >
            <div className="grid grid-cols-2 gap-3">
              <StatBlock
                icon={<Wallet className="h-4 w-4 text-primary" />}
                label="Current Debt"
                value={formatCurrency(stats.totalDebt)}
              />
              <StatBlock
                icon={<Clock className="h-4 w-4 text-highlight" />}
                label="Debt-Free In"
                value={formatTimeLong(stats.years, stats.months)}
              />
              <StatBlock
                icon={<DollarSign className="h-4 w-4 text-primary" />}
                label="Weekly Payments"
                value={formatCurrency(stats.totalWeeklyPayments)}
              />
              <StatBlock
                icon={<TrendingDown className="h-4 w-4 text-destructive" />}
                label="Interest You'll Pay"
                value={formatCurrency(stats.totalInterest)}
              />
            </div>
          </Card>
        )}

        {sortedDebts.length > 0 && (
          <div className="flex gap-2 animate-slide-up" style={{ animationDelay: "0.07s" }}>
            <button
              onClick={() => setStrategyMode("avalanche")}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${strategyMode === "avalanche"
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border/50 bg-secondary/30 text-muted-foreground"
                }`}
            >
              Avalanche
            </button>
            <button
              onClick={() => setStrategyMode("snowball")}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${strategyMode === "snowball"
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border/50 bg-secondary/30 text-muted-foreground"
                }`}
            >
              Snowball
            </button>
          </div>
        )}

        <StrategySection debts={sortedDebts} mode={strategyMode} />
        <RecommendedActionCard debts={sortedDebts} mode={strategyMode} />

        {sortedDebts.length > 0 && (
          <div className="space-y-3 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Your Debts
            </h2>
            {sortedDebts.map((d) => (
              <DebtCard key={d.id} debt={d} />
            ))}
          </div>
        )}

        <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <AddDebtDialog onAdd={addDebt} />
        </div>
      </div>
    </div>
  );
};

function StatBlock({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
          {label}
        </span>
      </div>
      <p className="text-sm font-bold text-foreground font-mono leading-tight">{value}</p>
    </div>
  );
}

export default Dashboard;
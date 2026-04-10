import { Target, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Debt } from "@/lib/debt";

interface Props {
  debts: Debt[];
  mode: "avalanche" | "snowball";
}

const StrategySection = ({ debts, mode }: Props) => {
  if (!debts.length) return null;

  const target = debts[0];

  return (
    <Card
      className="card-shine border-border/50 p-5 animate-slide-up"
      style={{ animationDelay: "0.08s" }}
    >
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Strategy
      </h2>

      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="mt-0.5 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Target className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">
              Best next target: {target.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {mode === "avalanche"
                ? `Highest rate at ${target.rate}% — saves the most interest overall`
                : `Smallest balance at $${Number(target.currentBalance).toLocaleString()} — fastest win for momentum`}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="mt-0.5 h-10 w-10 rounded-full bg-secondary/50 flex items-center justify-center">
            <Zap className="h-5 w-5 text-highlight" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              Focus extra payments here first
            </p>
            <p className="text-sm text-muted-foreground">
              Keep minimum payments on the rest, then direct anything extra to this debt.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StrategySection;
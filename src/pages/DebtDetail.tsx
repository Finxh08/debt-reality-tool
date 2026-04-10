import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
import { Debt, calculatePayoff, formatCurrency } from "@/lib/debt";
import JourneyProgress from "@/components/JourneyProgress";
import SummaryCard from "@/components/SummaryCard";
import BoostCard from "@/components/BoostCard";
import InsightsSection from "@/components/InsightsSection";
import WarningCard from "@/components/WarningCard";
import AddDebtDialog from "@/components/AddDebtDialog";

interface Props {
  debts: Debt[];
  removeDebt: (id: string) => void;
  updateDebt: (id: string, updates: Partial<Omit<Debt, "id">>) => void;
}

const DebtDetail = ({ debts, removeDebt, updateDebt }: Props) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const debt = debts.find((d) => d.id === id);

  const result = useMemo(
    () =>
      debt
        ? calculatePayoff(
          Number(debt.currentBalance || 0),
          Number(debt.rate || 0),
          Number(debt.weeklyPayment || 0)
        )
        : undefined,
    [debt]
  );

  const boosted = useMemo(
    () =>
      debt
        ? calculatePayoff(
          Number(debt.currentBalance || 0),
          Number(debt.rate || 0),
          Number(debt.weeklyPayment || 0) + 20
        )
        : undefined,
    [debt]
  );

  if (!debt) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <p className="text-muted-foreground">Debt not found</p>
          <button
            onClick={() => navigate("/")}
            className="text-primary text-sm font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    removeDebt(debt.id);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-6 sm:pt-10">
      <div className="mx-auto max-w-lg space-y-5">
        <div className="flex items-center justify-between animate-slide-up">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </button>

          <div className="flex items-center gap-2">
            <AddDebtDialog
              mode="edit"
              initialDebt={{
                name: debt.name,
                originalBalance: Number(debt.originalBalance || 0),
                currentBalance: Number(debt.currentBalance || 0),
                rate: Number(debt.rate || 0),
                weeklyPayment: Number(debt.weeklyPayment || 0),
              }}
              onAdd={(updatedDebt) => updateDebt(debt.id, updatedDebt)}
            />

            <button
              onClick={() => setConfirmOpen(true)}
              className="flex items-center gap-1.5 text-xs text-destructive/70 hover:text-destructive transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: "0.05s" }}>
          <h1 className="text-xl font-bold text-foreground">{debt.name}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {formatCurrency(Number(debt.currentBalance || 0))} current ·{" "}
            {formatCurrency(Number(debt.originalBalance || 0))} original ·{" "}
            {Number(debt.rate || 0)}% APR ·{" "}
            {formatCurrency(Number(debt.weeklyPayment || 0))}/wk
          </p>
        </div>

        {!result && (
          <WarningCard
            debt={Number(debt.currentBalance || 0)}
            rate={Number(debt.rate || 0)}
          />
        )}

        {result && (
          <>
            <JourneyProgress
              result={result}
              currentBalance={Number(debt.currentBalance || 0)}
              originalBalance={Number(debt.originalBalance || 0)}
            />
            <SummaryCard
              result={result}
              debt={Number(debt.currentBalance || 0)}
            />
            <BoostCard
              result={result}
              payment={Number(debt.weeklyPayment || 0)}
              debt={Number(debt.currentBalance || 0)}
              rate={Number(debt.rate || 0)}
            />
            <InsightsSection
              result={result}
              boosted={boosted}
              debt={Number(debt.currentBalance || 0)}
              rate={Number(debt.rate || 0)}
              payment={Number(debt.weeklyPayment || 0)}
            />
          </>
        )}
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-xl border border-border bg-background p-5 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Delete this debt?
            </h3>
            <p className="text-sm text-muted-foreground">
              This action cannot be undone.
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setConfirmOpen(false)}
                className="flex-1 h-10 rounded-lg bg-secondary text-foreground"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 h-10 rounded-lg bg-destructive text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebtDetail;
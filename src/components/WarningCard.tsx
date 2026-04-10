import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { formatCurrency } from "@/lib/debt";

interface Props {
  debt: number;
  rate: number;
}

const WarningCard = ({ debt, rate }: Props) => {
  const minPayment = debt * (rate / 100 / 52);

  return (
    <Card className="border-destructive/30 bg-destructive/5 p-5 animate-slide-up">
      <div className="flex gap-3 items-start">
        <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-destructive text-sm">Payment Too Low</p>
          <p className="text-sm text-secondary-foreground mt-1 leading-relaxed">
            Your payment doesn't cover the weekly interest. Your debt will grow over time. You need at least{" "}
            <span className="font-mono font-semibold text-foreground">{formatCurrency(minPayment)}</span>/week just to break even.
          </p>
        </div>
      </div>
    </Card>
  );
};

export default WarningCard;

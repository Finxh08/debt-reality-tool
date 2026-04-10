import { ArrowRight, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Debt } from "@/lib/debt";
import { calculatePayoff, formatCurrency, formatTimeLong } from "@/lib/debt";

interface Props {
    debts: Debt[];
    mode: "avalanche" | "snowball";
}

const RecommendedActionCard = ({ debts, mode }: Props) => {
    if (!debts.length) return null;

    const target = debts[0];
    const current = calculatePayoff(
        Number(target.currentBalance || 0),
        Number(target.rate || 0),
        Number(target.weeklyPayment || 0)
    );

    const boosted = calculatePayoff(
        Number(target.currentBalance || 0),
        Number(target.rate || 0),
        Number(target.weeklyPayment || 0) + 20
    );

    const currentMonths = current ? current.years * 12 + current.months : 0;
    const boostedMonths = boosted ? boosted.years * 12 + boosted.months : 0;
    const savedMonths = current && boosted ? Math.max(currentMonths - boostedMonths, 0) : 0;

    return (
        <Card
            className="card-shine border border-primary/20 p-5 animate-slide-up glow-primary"
            style={{ animationDelay: "0.09s" }}
        >
            <div className="flex items-start gap-3">
                <div className="mt-0.5 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Recommended Action
                    </p>
                    <h3 className="text-lg font-semibold text-foreground mt-1">
                        Put your next extra payment on {target.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                        {mode === "avalanche"
                            ? "This reduces your interest fastest."
                            : "This gives you the quickest visible win."}
                    </p>

                    {savedMonths > 0 && (
                        <div className="mt-3 flex items-center gap-2 text-sm text-primary font-medium">
                            <ArrowRight className="h-4 w-4" />
                            Adding $20/week cuts this to{" "}
                            {formatTimeLong(boosted?.years ?? 0, boosted?.months ?? 0)}
                        </div>
                    )}

                    {boosted && current && (
                        <p className="text-xs text-muted-foreground mt-2">
                            Interest saved:{" "}
                            <span className="text-foreground font-medium">
                                {formatCurrency(
                                    Math.max((current.totalInterest ?? 0) - (boosted.totalInterest ?? 0), 0)
                                )}
                            </span>
                        </p>
                    )}
                </div>
            </div>
        </Card>
    );
};

export default RecommendedActionCard;
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Pencil } from "lucide-react";
import { Debt } from "@/lib/debt";

interface Props {
  onAdd: (debt: Omit<Debt, "id">) => void;
  initialDebt?: Omit<Debt, "id">;
  mode?: "add" | "edit";
  trigger?: React.ReactNode;
}

const AddDebtDialog = ({
  onAdd,
  initialDebt,
  mode = "add",
  trigger,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [originalBalance, setOriginalBalance] = useState("");
  const [currentBalance, setCurrentBalance] = useState("");
  const [rate, setRate] = useState("");
  const [payment, setPayment] = useState("");

  useEffect(() => {
    if (!open) return;

    console.log("Dialog opened. initialDebt:", initialDebt);

    if (initialDebt) {
      setName(initialDebt.name ?? "");
      setOriginalBalance(String(initialDebt.originalBalance ?? ""));
      setCurrentBalance(String(initialDebt.currentBalance ?? ""));
      setRate(String(initialDebt.rate ?? ""));
      setPayment(String(initialDebt.weeklyPayment ?? ""));
    } else {
      setName("");
      setOriginalBalance("");
      setCurrentBalance("");
      setRate("");
      setPayment("");
    }
  }, [open, initialDebt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ob = parseFloat(originalBalance);
    const cb = parseFloat(currentBalance);
    const r = parseFloat(rate);
    const p = parseFloat(payment);

    console.log("SUBMIT CLICKED");
    console.log({
      name,
      originalBalance,
      currentBalance,
      rate,
      payment,
      parsed: { ob, cb, r, p },
    });

    if (!name.trim()) {
      console.log("FAILED: name");
      return;
    }

    if (Number.isNaN(cb)) {
      console.log("FAILED: currentBalance");
      return;
    }

    if (Number.isNaN(r)) {
      console.log("FAILED: rate");
      return;
    }

    if (Number.isNaN(p)) {
      console.log("FAILED: payment");
      return;
    }

    const payload = {
      name: name.trim(),
      originalBalance: Number.isNaN(ob) ? cb : ob,
      currentBalance: cb,
      rate: r,
      weeklyPayment: p,
    };

    console.log("CALLING onAdd WITH:", payload);

    onAdd(payload);

    console.log("CLOSING DIALOG");
    setOpen(false);

    if (mode === "add") {
      setName("");
      setOriginalBalance("");
      setCurrentBalance("");
      setRate("");
      setPayment("");
    }
  };

  const defaultTrigger =
    mode === "edit" ? (
      <Button
        type="button"
        variant="outline"
        className="flex items-center gap-1.5 text-xs border-border/50 bg-secondary/30 hover:bg-secondary/50"
      >
        <Pencil className="h-3.5 w-3.5" />
        Edit
      </Button>
    ) : (
      <Button
        type="button"
        className="w-full h-12 bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 font-semibold gap-2"
      >
        <Plus className="h-4 w-4" />
        Add Debt
      </Button>
    );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger ?? defaultTrigger}</DialogTrigger>

      <DialogContent className="card-shine border-border/50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {mode === "edit" ? "Edit Debt" : "Add a Debt"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground uppercase tracking-wider">
              Debt Name
            </Label>
            <Input
              placeholder="e.g. Credit Card"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-secondary/50 border-border/50 h-11"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Original Balance ($)
              </Label>
              <Input
                type="number"
                placeholder="15000"
                value={originalBalance}
                onChange={(e) => setOriginalBalance(e.target.value)}
                min={0}
                className="font-mono bg-secondary/50 border-border/50 h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Current Balance ($)
              </Label>
              <Input
                type="number"
                placeholder="12000"
                value={currentBalance}
                onChange={(e) => setCurrentBalance(e.target.value)}
                min={0}
                className="font-mono bg-secondary/50 border-border/50 h-11"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Interest Rate (%)
              </Label>
              <Input
                type="number"
                placeholder="19.99"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                min={0}
                step={0.01}
                className="font-mono bg-secondary/50 border-border/50 h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Weekly Payment ($)
              </Label>
              <Input
                type="number"
                placeholder="100"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                min={0}
                className="font-mono bg-secondary/50 border-border/50 h-11"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-11 bg-primary text-primary-foreground font-semibold hover:bg-primary/90"
          >
            {mode === "edit" ? "Save Changes" : "Add Debt"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddDebtDialog;
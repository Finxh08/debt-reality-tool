import { useState, useCallback, useEffect } from "react";
import { Debt } from "@/lib/debt";

const STORAGE_KEY = "debt-reality-debts";

function loadDebts(): Debt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveDebts(debts: Debt[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(debts));
}

export function useDebts() {
  const [debts, setDebts] = useState<Debt[]>(loadDebts);

  useEffect(() => { saveDebts(debts); }, [debts]);

  const addDebt = useCallback((debt: Omit<Debt, "id">) => {
    setDebts(prev => [...prev, { ...debt, id: crypto.randomUUID() }]);
  }, []);

  const updateDebt = useCallback((id: string, updates: Partial<Omit<Debt, "id">>) => {
    setDebts(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  }, []);

  const removeDebt = useCallback((id: string) => {
    setDebts(prev => prev.filter(d => d.id !== id));
  }, []);

  return { debts, addDebt, updateDebt, removeDebt };
}
"use client";

import { useState, useCallback } from "react";
import {
  calculate,
  validateInputs,
  type CalculationResult,
  type ValidationError,
} from "@/lib/calculate";

interface FormState {
  upstreamLevel: string;
  downstreamLevel: string;
  gateOpening: string;
}

interface UseCalculatorReturn {
  form: FormState;
  result: CalculationResult | null;
  errors: ValidationError[];
  hasCalculated: boolean;
  handleChange: (field: keyof FormState, value: string) => void;
  handleReset: () => void;
}

const initialForm: FormState = {
  upstreamLevel: "",
  downstreamLevel: "",
  gateOpening: "",
};

export function useCalculator(): UseCalculatorReturn {
  const [form, setForm] = useState<FormState>(initialForm);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [hasCalculated, setHasCalculated] = useState(false);

  const handleChange = useCallback(
    (field: keyof FormState, value: string) => {
      const updated = { ...form, [field]: value };
      setForm(updated);

      // Real-time calculation
      const validationErrors = validateInputs(
        updated.upstreamLevel,
        updated.downstreamLevel,
        updated.gateOpening
      );

      setErrors(validationErrors);

      if (validationErrors.length === 0) {
        const calcResult = calculate({
          upstreamLevel: parseFloat(updated.upstreamLevel),
          downstreamLevel: parseFloat(updated.downstreamLevel),
          gateOpening: parseFloat(updated.gateOpening),
        });
        setResult(calcResult);
        setHasCalculated(true);
      } else {
        // Only clear result if any field was cleared
        const anyEmpty =
          updated.upstreamLevel.trim() === "" ||
          updated.downstreamLevel.trim() === "" ||
          updated.gateOpening.trim() === "";
        if (anyEmpty) {
          setResult(null);
          setHasCalculated(false);
        }
      }
    },
    [form]
  );

  const handleReset = useCallback(() => {
    setForm(initialForm);
    setResult(null);
    setErrors([]);
    setHasCalculated(false);
  }, []);

  return { form, result, errors, hasCalculated, handleChange, handleReset };
}

"use client";

import React, { useState, useCallback } from "react";
import { calculate, validateInputs, type CalculationResult, type ValidationError } from "@/lib/calculate";
import InputField from "./InputField";

interface FormState {
  upstreamLevel: string;
  downstreamLevel: string;
  gateOpening: string;
}

interface MainHeadCalculatorProps {
  onBack: () => void;
}

const initialForm: FormState = {
  upstreamLevel: "",
  downstreamLevel: "",
  gateOpening: "",
};

export default function MainHeadCalculator({ onBack }: MainHeadCalculatorProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const handleChange = useCallback((field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear result when inputs change
    setResult(null);
    setErrors([]);
  }, []);

  const handleCalculate = useCallback(() => {
    const validationErrors = validateInputs(form.upstreamLevel, form.downstreamLevel, form.gateOpening);
    setErrors(validationErrors);
    if (validationErrors.length === 0) {
      setResult(
        calculate({
          upstreamLevel: parseFloat(form.upstreamLevel),
          downstreamLevel: parseFloat(form.downstreamLevel),
          gateOpening: parseFloat(form.gateOpening),
        })
      );
    } else {
      setResult(null);
    }
  }, [form]);

  const handleReset = useCallback(() => {
    setForm(initialForm);
    setResult(null);
    setErrors([]);
  }, []);

  const getError = (f: "upstreamLevel" | "downstreamLevel" | "gateOpening") =>
    errors.find((e) => e.field === f);
  const generalError = errors.find((e) => e.field === "general");
  const hasData = form.upstreamLevel || form.downstreamLevel || form.gateOpening;

  return (
    <div className="page-wrapper">
      {/* Back header */}
      <div className="app-header">
        <button className="back-btn" onClick={onBack} aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className="app-header-title">Main Head Calculator</span>
      </div>

      <div className="card">
        {/* Upper Stream Level */}
        <InputField
          id="mh-upstream"
          label="Upper Stream Level"
          unit="ft"
          placeholder="e.g. 12.50"
          value={form.upstreamLevel}
          onChange={(val) => handleChange("upstreamLevel", val)}
          error={getError("upstreamLevel")?.message}
          step={0.05}
          theme="blue"
        />

        {/* Down Stream Level */}
        <InputField
          id="mh-downstream"
          label="Down Stream Level"
          unit="ft"
          placeholder="e.g. 10.25"
          value={form.downstreamLevel}
          onChange={(val) => handleChange("downstreamLevel", val)}
          error={getError("downstreamLevel")?.message}
          step={0.05}
          theme="blue"
        />

        {/* Gate Opening */}
        <InputField
          id="mh-gate"
          label="Gate Opening"
          unit="ft"
          placeholder="e.g. 2.00"
          value={form.gateOpening}
          onChange={(val) => handleChange("gateOpening", val)}
          error={getError("gateOpening")?.message}
          step={0.05}
          theme="blue"
        />

        {generalError && (
          <div className="general-error-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
            {generalError.message}
          </div>
        )}

        <button id="mh-calc-btn" className="calc-btn blue" onClick={handleCalculate}>
          Calculate Discharge
        </button>

        {hasData && (
          <button className="reset-btn" onClick={handleReset}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-4.95" />
            </svg>
            Reset
          </button>
        )}

        {result && (
          <div className="result-box" role="region" aria-label="Results">
            <div className="result-title blue-bg">Results</div>
            <div className="result-row">
              <span className="result-label">Water Head</span>
              <div className="result-value-group">
                <span className="result-value">{result.head.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
            <div className="result-row">
              <span className="result-label">Discharge</span>
              <div className="result-value-group">
                <span className="result-value">{result.discharge.toFixed(3)}</span>
                <span className="result-unit">Cusecs</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="page-footer">Main Head · Imperial units (ft / cusecs)</p>
    </div>
  );
}

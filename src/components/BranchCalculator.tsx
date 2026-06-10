"use client";

import React, { useState, useCallback } from "react";
import InputField from "./InputField";

const CRAFT_LEVEL = 10.11;

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
type CalcMode = "discharge" | "gate";

interface DischargeResult { h2: number; h1: number; discharge: number }
interface GateResult      { h2: number; h1: number; gateOpening: number }

interface BranchCalculatorProps {
  onBack: () => void;
}

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */
export default function BranchCalculator({ onBack }: BranchCalculatorProps) {
  const [mode, setMode] = useState<CalcMode>("discharge");

  /* Shared state */
  const [upstreamLevel, setUpstreamLevel] = useState("");

  /* Mode A — find discharge */
  const [gateOpening, setGateOpening]     = useState("");
  const [dischargeResult, setDischargeResult] = useState<DischargeResult | null>(null);

  /* Mode B — find gate opening */
  const [dischargeInput, setDischargeInput] = useState("");
  const [gateResult, setGateResult]         = useState<GateResult | null>(null);

  /* Errors */
  const [errors, setErrors] = useState<Record<string, string>>({});

  /* ── switch mode: clear everything ── */
  const switchMode = (m: CalcMode) => {
    setMode(m);
    setUpstreamLevel("");
    setGateOpening("");
    setDischargeInput("");
    setDischargeResult(null);
    setGateResult(null);
    setErrors({});
  };

  /* ── helpers ── */
  const clearResult = () => {
    setDischargeResult(null);
    setGateResult(null);
    setErrors({});
  };

  /* ── validate upstream ── */
  const validateUpstream = (val: string): string | null => {
    const v = parseFloat(val);
    if (val.trim() === "" || isNaN(v)) return "Please enter a valid upstream level.";
    if (v <= CRAFT_LEVEL) return `Must be greater than craft level (${CRAFT_LEVEL} ft).`;
    return null;
  };

  /* ══════════════════════════════════════════
     MODE A — Calculate Discharge
  ══════════════════════════════════════════ */
  const handleCalcDischarge = useCallback(() => {
    const errs: Record<string, string> = {};

    const upErr = validateUpstream(upstreamLevel);
    if (upErr) errs.upstreamLevel = upErr;

    const g = parseFloat(gateOpening);
    if (gateOpening.trim() === "" || isNaN(g)) {
      errs.gateOpening = "Please enter a valid gate opening.";
    } else if (g <= 0) {
      errs.gateOpening = "Gate opening must be greater than 0.";
    }

    if (!errs.upstreamLevel && !errs.gateOpening) {
      const h2 = parseFloat(upstreamLevel) - CRAFT_LEVEL;
      const h1 = h2 - g;
      if (h1 <= 0) {
        errs.gateOpening = `Gate opening (${g} ft) must be less than head h2 (${h2.toFixed(3)} ft).`;
      } else {
        const c = Math.sqrt(h2) * h2;
        const d = Math.sqrt(h1) * h1;
        const discharge = (c - d) * 25.67;
        setDischargeResult({
          h2: parseFloat(h2.toFixed(4)),
          h1: parseFloat(h1.toFixed(4)),
          discharge: parseFloat(discharge.toFixed(4)),
        });
        setErrors({});
        return;
      }
    }

    setErrors(errs);
    setDischargeResult(null);
  }, [upstreamLevel, gateOpening]);

  /* ══════════════════════════════════════════
     MODE B — Find Gate Opening
  ══════════════════════════════════════════ */
  const handleFindGate = useCallback(() => {
    const errs: Record<string, string> = {};

    const upErr = validateUpstream(upstreamLevel);
    if (upErr) errs.upstreamLevel = upErr;

    const D = parseFloat(dischargeInput);
    if (dischargeInput.trim() === "" || isNaN(D)) {
      errs.dischargeInput = "Please enter a valid discharge value.";
    } else if (D <= 0) {
      errs.dischargeInput = "Discharge must be greater than 0.";
    }

    if (!errs.upstreamLevel && !errs.dischargeInput) {
      const h2 = parseFloat(upstreamLevel) - CRAFT_LEVEL;
      const h2_15 = Math.sqrt(h2) * h2; // h2^1.5
      const h1_15 = h2_15 - D / 25.67;  // h1^1.5

      if (h1_15 <= 0) {
        errs.dischargeInput = `Discharge (${D} cusecs) exceeds maximum possible for this upstream level (max ≈ ${(h2_15 * 25.67).toFixed(2)} cusecs).`;
      } else {
        const h1 = Math.pow(h1_15, 2 / 3); // h1 = h1_15^(2/3)
        const gate = h2 - h1;

        if (gate <= 0) {
          errs.dischargeInput = "Calculated gate opening is zero or negative — check input values.";
        } else {
          setGateResult({
            h2: parseFloat(h2.toFixed(4)),
            h1: parseFloat(h1.toFixed(4)),
            gateOpening: parseFloat(gate.toFixed(4)),
          });
          setErrors({});
          return;
        }
      }
    }

    setErrors(errs);
    setGateResult(null);
  }, [upstreamLevel, dischargeInput]);

  /* ── reset ── */
  const handleReset = useCallback(() => {
    setUpstreamLevel("");
    setGateOpening("");
    setDischargeInput("");
    setDischargeResult(null);
    setGateResult(null);
    setErrors({});
  }, []);

  const hasData = upstreamLevel || gateOpening || dischargeInput;

  /* ─────────────────────────────────────────
     Render helpers
  ───────────────────────────────────────── */
  const errIcon = (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
    </svg>
  );

  return (
    <div className="page-wrapper">
      {/* Back header */}
      <div className="app-header">
        <button className="back-btn" onClick={onBack} aria-label="Go back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className="app-header-title">Branch Calculator</span>
      </div>

      <div className="card">
        {/* ── Mode Toggle ── */}
        <div className="mode-toggle">
          <button
            id="mode-discharge"
            className={`mode-btn${mode === "discharge" ? " mode-active-green" : ""}`}
            onClick={() => switchMode("discharge")}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
            Find Discharge
          </button>
          <button
            id="mode-gate"
            className={`mode-btn${mode === "gate" ? " mode-active-green" : ""}`}
            onClick={() => switchMode("gate")}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="2" rx="1"/>
              <line x1="12" y1="3" x2="12" y2="8"/>
              <line x1="12" y1="16" x2="12" y2="21"/>
            </svg>
            Find Gate Opening
          </button>
        </div>

        {/* Craft Level info */}
        <div className="info-row">
          <span className="info-row-label">Craft Level (fixed)</span>
          <span className="info-row-value">{CRAFT_LEVEL} ft</span>
        </div>

        {/* ── Upper Stream Level (shared) ── */}
        <InputField
          id="br-upstream"
          label="Upper Stream Level"
          unit="ft"
          placeholder={`Must be > ${CRAFT_LEVEL}`}
          value={upstreamLevel}
          onChange={(val) => { setUpstreamLevel(val); clearResult(); }}
          error={errors.upstreamLevel}
          step={0.05}
          theme="green"
        />

        {/* ══ MODE A — Gate Opening input ══ */}
        {mode === "discharge" && (
          <InputField
            id="br-gate"
            label="Gate Opening"
            unit="ft"
            placeholder="e.g. 1.50"
            value={gateOpening}
            onChange={(val) => { setGateOpening(val); clearResult(); }}
            error={errors.gateOpening}
            step={0.05}
            theme="green"
          />
        )}

        {/* ══ MODE B — Discharge input ══ */}
        {mode === "gate" && (
          <InputField
            id="br-discharge"
            label="Known Discharge"
            unit="Cusecs"
            placeholder="e.g. 45.00"
            value={dischargeInput}
            onChange={(val) => { setDischargeInput(val); clearResult(); }}
            error={errors.dischargeInput}
            step={1.0}
            theme="green"
          />
        )}

        {/* Calculate button */}
        <button
          id="br-calc-btn"
          className="calc-btn green"
          onClick={mode === "discharge" ? handleCalcDischarge : handleFindGate}
        >
          {mode === "discharge" ? "Calculate Discharge" : "Find Gate Opening"}
        </button>

        {/* Reset */}
        {hasData && (
          <button className="reset-btn" onClick={handleReset}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
            </svg>
            Reset
          </button>
        )}

        {/* ══ MODE A RESULTS ══ */}
        {mode === "discharge" && dischargeResult && (
          <div className="result-box green-border" role="region" aria-label="Results">
            <div className="result-title green-bg">Results</div>
            <div className="result-row green-row">
              <span className="result-label">Head h2</span>
              <div className="result-value-group">
                <span className="result-value green-val">{dischargeResult.h2.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
            <div className="result-row green-row">
              <span className="result-label">Head h1</span>
              <div className="result-value-group">
                <span className="result-value green-val">{dischargeResult.h1.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
            <div className="result-row green-row">
              <span className="result-label">Discharge</span>
              <div className="result-value-group">
                <span className="result-value green-val">{dischargeResult.discharge.toFixed(3)}</span>
                <span className="result-unit">Cusecs</span>
              </div>
            </div>
          </div>
        )}

        {/* ══ MODE B RESULTS ══ */}
        {mode === "gate" && gateResult && (
          <div className="result-box green-border" role="region" aria-label="Results">
            <div className="result-title green-bg">Results</div>
            <div className="result-row green-row">
              <span className="result-label">Head h2</span>
              <div className="result-value-group">
                <span className="result-value green-val">{gateResult.h2.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
            <div className="result-row green-row">
              <span className="result-label">Head h1</span>
              <div className="result-value-group">
                <span className="result-value green-val">{gateResult.h1.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
            <div className="result-row green-row">
              <span className="result-label">Gate Opening</span>
              <div className="result-value-group">
                <span className="result-value green-val">{gateResult.gateOpening.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="page-footer">
        Branch · Craft Level = {CRAFT_LEVEL} ft · Imperial units
      </p>
    </div>
  );
}

import React from "react";
import type { CalculationResult } from "@/lib/calculate";

interface ResultCardProps {
  result: CalculationResult | null;
  hasError: boolean;
  hasCalculated: boolean;
}

export default function ResultCard({ result, hasError, hasCalculated }: ResultCardProps) {
  const showResult = result !== null && !hasError;

  return (
    <div className={`results-card ${showResult ? "results-active" : ""}`}>
      <div className="results-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
        <span>Calculation Results</span>
      </div>

      {!hasCalculated && !hasError && (
        <div className="results-placeholder">
          <div className="placeholder-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
              <path d="M12 2C12 2 4 9.5 4 14.5C4 18.6421 7.58172 22 12 22C16.4183 22 20 18.6421 20 14.5C20 9.5 12 2 12 2Z" />
            </svg>
          </div>
          <p className="placeholder-text">Enter all three values above to see results</p>
        </div>
      )}

      {hasError && hasCalculated === false && !showResult && (
        <div className="results-placeholder">
          <p className="placeholder-text">Fix the errors above to calculate</p>
        </div>
      )}

      {showResult && result && (
        <div className="results-grid">
          <div className="result-item result-head">
            <div className="result-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="20" x2="12" y2="4" />
                <polyline points="6 10 12 4 18 10" />
              </svg>
            </div>
            <div className="result-content">
              <span className="result-label">Water Head</span>
              <div className="result-value-row">
                <span className="result-value">{result.head.toFixed(3)}</span>
                <span className="result-unit">ft</span>
              </div>
            </div>
          </div>

          <div className="result-item result-discharge">
            <div className="result-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h20" />
                <path d="M16 6l6 6-6 6" />
                <path d="M4.5 8c1.5-2 4-3 5.5-3s4 1 5.5 3" />
                <path d="M4.5 16c1.5 2 4 3 5.5 3s4-1 5.5-3" />
              </svg>
            </div>
            <div className="result-content">
              <span className="result-label">Discharge</span>
              <div className="result-value-row">
                <span className="result-value discharge-value">{result.discharge.toFixed(3)}</span>
                <span className="result-unit">Cusecs</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

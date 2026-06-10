"use client";

import React from "react";

interface InputFieldProps {
  id: string;
  label: string;
  unit: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  error?: string;
  step?: number;
  theme?: "blue" | "green";
}

export default function InputField({
  id,
  label,
  unit,
  value,
  placeholder,
  onChange,
  error,
  theme = "blue",
}: InputFieldProps) {
  const hasError = !!error;

  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="field-group">
      <div className="field-header-row">
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        <span className={`field-unit-badge ${theme}`}>{unit}</span>
      </div>

      <div className="input-inner-wrapper">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step="any"
          min="0"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`field-input custom-input ${theme}-focus${hasError ? " has-error" : value ? " has-value" : ""}`}
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="clear-input-btn"
            aria-label={`Clear ${label}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {hasError && (
        <p className="field-error">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

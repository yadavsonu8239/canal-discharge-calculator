"use client";

import React from "react";

interface HomeScreenProps {
  onSelect: (screen: "main" | "branch") => void;
}

export default function HomeScreen({ onSelect }: HomeScreenProps) {
  return (
    <div className="page-wrapper">
      <h1 className="page-title">Water Discharge Calculator</h1>
      <p className="page-subtitle">Select calculator type to continue</p>

      <div className="options-grid">
        {/* Main Head */}
        <button
          id="select-main-head"
          className="option-card main-head"
          onClick={() => onSelect("main")}
        >
          <div className="option-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C12 2 4 9.5 4 14.5C4 18.64 7.58 22 12 22s8-3.36 8-7.5C20 9.5 12 2 12 2z" />
              <path d="M8 15.5C8 13.5 10 11 12 9" />
            </svg>
          </div>
          <div className="option-text">
            <p className="option-title">Main Head</p>
            <p className="option-desc">Calculate discharge using upstream level, downstream level &amp; gate opening</p>
          </div>
          <div className="option-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </button>

        {/* Branch */}
        <button
          id="select-branch"
          className="option-card branch"
          onClick={() => onSelect("branch")}
        >
          <div className="option-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="6" y1="3" x2="6" y2="15" />
              <circle cx="18" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M18 9a9 9 0 0 1-9 9" />
            </svg>
          </div>
          <div className="option-text">
            <p className="option-title">Branch</p>
            <p className="option-desc">Calculate branch canal discharge using upstream level &amp; gate opening</p>
          </div>
          <div className="option-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </button>
      </div>

      <p className="page-footer">All values in imperial units (feet / cusecs)</p>
    </div>
  );
}

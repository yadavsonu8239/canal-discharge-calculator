import React from "react";

interface HeaderProps {
  onReset: () => void;
  hasData: boolean;
}

export default function Header({ onReset, hasData }: HeaderProps) {
  return (
    <header className="header-bar">
      <div className="header-inner">
        <div className="header-brand">
          {/* Droplet icon */}
          <div className="header-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C12 2 4 9.5 4 14.5C4 18.6421 7.58172 22 12 22C16.4183 22 20 18.6421 20 14.5C20 9.5 12 2 12 2Z"
                fill="currentColor"
                opacity="0.9"
              />
              <path
                d="M8 15.5C8 13.567 9.8 11 12 8.5"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </div>
          <div>
            <h1 className="header-title">Canal Discharge</h1>
            <p className="header-subtitle">Water Flow Calculator</p>
          </div>
        </div>

        <button
          onClick={onReset}
          disabled={!hasData}
          className="reset-btn"
          aria-label="Reset all fields"
          id="reset-button"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 1 0 .49-4.95" />
          </svg>
          Reset
        </button>
      </div>
    </header>
  );
}

import React, { useState, useRef } from "react";
import { Icon } from "@iconify/react";

const CODE_LENGTH = 6;

const AuthCodeInput: React.FC<{ onSubmit: (code: string) => void }> = ({ onSubmit }) => {

  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  // Focus next input on input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const val = e.target.value;
    if (!/^\d*$/.test(val)) return; // Only digits allowed

    const newCode = [...code];
    newCode[idx] = val.slice(-1);
    setCode(newCode);

    if (val && idx < CODE_LENGTH - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  // Handle backspace to move focus back
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === "Backspace" && !code[idx] && idx > 0) {
      const prevInput = inputsRef.current[idx - 1];
      prevInput?.focus();
      const newCode = [...code];
      newCode[idx - 1] = "";
      setCode(newCode);
      e.preventDefault();
    }
  };

  return (
    <div className="min-h-screen bg-bg-secondary px-4 pt-8">
      <div className="max-w-md mx-auto">
        <div className="flex flex-col items-center mb-6">
          <Icon icon="mdi:shield-key-outline" className="w-12 h-12 text-primary mb-2" />
          <h1 className="text-2xl font-bold text-text-primary mb-1 tracking-tight">Two-Step Verification</h1>
          <p className="text-text-secondary text-center text-base mb-2">
            To continue, enter the 6-digit code sent to your device.
          </p>
        </div>
        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(code.join(""));
          }}
        >
          <div className="flex justify-center gap-2 sm:gap-3">
            {code.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                ref={(el) => (inputsRef.current[idx] = el)}
                className="w-12 h-14 text-center text-2xl font-semibold rounded border border-gray-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all duration-150 shadow-sm"
                autoComplete="one-time-code"
                style={{
                  fontFamily: "monospace",
                  letterSpacing: "2px",
                }}
              />
            ))}
          </div>
          <button
            type="submit"
            disabled={code.some((d) => d === "")}
            className={`w-full py-3 rounded text-white font-semibold text-lg shadow-sm transition-all duration-150 ${
              code.some((d) => d === "")
                ? "bg-primary/40 cursor-not-allowed"
                : "bg-primary hover:bg-primary-light"
            }`}
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthCodeInput;

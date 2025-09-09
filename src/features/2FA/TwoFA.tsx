import React, { useState, useRef } from "react";

const CODE_LENGTH = 6;



const AuthCodeInput: React.FC = () => {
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
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-4">
      <h1 className="text-3xl font-semibold mb-6 text-purple-700">Enter Authentication Code</h1>
      <div className="flex space-x-4">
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
            className="w-14 h-14 text-center text-2xl font-medium rounded-lg border-2 border-purple-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-300 outline-none bg-white shadow-sm transition"
            autoComplete="one-time-code"
          />
        ))}
      </div>
      <button
        disabled={code.some((d) => d === "")}
        className={`mt-8 px-6 py-3 rounded-full text-white font-semibold transition ${
          code.some((d) => d === "")
            ? "bg-purple-300 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700"
        }`}
        onClick={() => alert(`Code entered: ${code.join("")}`)}
      >
        Verify
      </button>
    </div>
  );
};

export default AuthCodeInput;

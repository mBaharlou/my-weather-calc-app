"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Delete } from "lucide-react";
import { evaluateExpression, formatCalculatorResult } from "@/lib/calculator";

const buttons = [
  "C",
  "⌫",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  "(",
  "0",
  ".",
  ")",
  "="
];

export function Calculator() {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");
  const [error, setError] = useState("");

  const preview = useMemo(() => {
    if (!expression || error) return "";
    try {
      return formatCalculatorResult(evaluateExpression(expression));
    } catch {
      return "";
    }
  }, [expression, error]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key;

      if (/[\d.+\-*/()%]/.test(key)) {
        event.preventDefault();
        append(key === "*" ? "×" : key === "/" ? "÷" : key);
      } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
      } else if (key === "Backspace") {
        event.preventDefault();
        backspace();
      } else if (key === "Escape") {
        event.preventDefault();
        clear();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function append(value: string) {
    setError("");
    if (value === "=") {
      calculate();
      return;
    }
    if (value === "C") {
      clear();
      return;
    }
    if (value === "⌫") {
      backspace();
      return;
    }

    setExpression((current) => current + value);
    setDisplay((current) => (current === "0" ? value : current + value));
  }

  function clear() {
    setExpression("");
    setDisplay("0");
    setError("");
  }

  function backspace() {
    setError("");
    setExpression((current) => current.slice(0, -1));
    setDisplay((current) => {
      const next = current.slice(0, -1);
      return next || "0";
    });
  }

  function calculate() {
    try {
      const result = formatCalculatorResult(evaluateExpression(expression));
      setExpression(result);
      setDisplay(result);
      setError("");
    } catch (calcError) {
      setError(calcError instanceof Error ? calcError.message : "Error");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="w-full max-w-sm rounded-[2rem] border border-white/10 bg-[#120d0a]/85 p-5 shadow-metal backdrop-blur-xl"
    >
      <div className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5 text-right shadow-inner">
        <div className="min-h-5 text-sm text-stone-400">{error || preview}</div>
        <div className="mt-4 min-h-14 break-words text-5xl font-semibold tracking-normal text-white">
          {display}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-3">
        {buttons.map((button) => {
          const isAction = ["C", "⌫", "%", "÷", "×", "-", "+", "=", "(", ")"].includes(button);
          const isEquals = button === "=";

          return (
            <motion.button
              key={button}
              type="button"
              whileTap={{ scale: 0.94 }}
              whileHover={{ y: -2 }}
              onClick={() => append(button)}
              className={`grid h-14 place-items-center rounded-2xl border text-lg font-semibold transition ${
                isEquals
                  ? "col-span-4 border-amber-200/20 bg-gradient-to-br from-stone-100 to-amber-200 text-stone-950 shadow-lg shadow-amber-900/20"
                  : isAction
                    ? "border-white/10 bg-[#2a211b] text-amber-100 hover:bg-[#372b22]"
                    : "border-white/10 bg-[#1b1714] text-white hover:bg-[#25201c]"
              }`}
              aria-label={button === "⌫" ? "Delete" : button}
            >
              {button === "⌫" ? <Delete className="size-5" /> : button}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

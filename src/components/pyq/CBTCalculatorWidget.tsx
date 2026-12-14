"use client";

import React, { useState } from "react";
import { Calculator, Delete, X } from "lucide-react";

/**
 * Safe recursive-descent arithmetic evaluator (+, -, *, /, unary sign, parentheses).
 * Avoids eval/Function completely.
 */
function evaluateArithmetic(expr: string): number | null {
  const cleaned = expr.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/");
  if (!cleaned || !/^[0-9+\-*/().]+$/.test(cleaned)) return null;

  let pos = 0;

  const parseExpression = (): number => {
    let val = parseTerm();
    while (pos < cleaned.length && (cleaned[pos] === "+" || cleaned[pos] === "-")) {
      const op = cleaned[pos++];
      const rhs = parseTerm();
      val = op === "+" ? val + rhs : val - rhs;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parseFactor();
    while (pos < cleaned.length && (cleaned[pos] === "*" || cleaned[pos] === "/")) {
      const op = cleaned[pos++];
      const rhs = parseFactor();
      if (op === "/") {
        if (rhs === 0) throw new Error("DivZero");
        val /= rhs;
      } else {
        val *= rhs;
      }
    }
    return val;
  };

  const parseFactor = (): number => {
    if (cleaned[pos] === "+") {
      pos++;
      return parseFactor();
    }
    if (cleaned[pos] === "-") {
      pos++;
      return -parseFactor();
    }
    if (cleaned[pos] === "(") {
      pos++;
      const inner = parseExpression();
      if (cleaned[pos] !== ")") throw new Error("Paren");
      pos++;
      return inner;
    }
    const start = pos;
    while (pos < cleaned.length && /[0-9.]/.test(cleaned[pos])) pos++;
    if (start === pos) throw new Error("Syntax");
    const num = Number(cleaned.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error("NaN");
    return num;
  };

  try {
    const result = parseExpression();
    if (pos !== cleaned.length || !Number.isFinite(result)) return null;
    return Number(result.toPrecision(10));
  } catch {
    return null;
  }
}

export function CBTCalculatorWidget({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expr, setExpr] = useState("");
  const [output, setOutput] = useState<string>("0");
  const [roughNote, setRoughNote] = useState("");

  if (!open) return null;

  const appendToken = (tok: string) => {
    setExpr((prev) => prev + tok);
  };

  const handleCompute = () => {
    const res = evaluateArithmetic(expr || output);
    if (res === null) {
      setOutput("Error");
    } else {
      const formatted = String(res);
      setOutput(formatted);
      setExpr(formatted);
    }
  };

  const applyUnary = (fn: "sqrt" | "sq" | "inv" | "pct") => {
    const val = evaluateArithmetic(expr || output);
    if (val === null) {
      setOutput("Error");
      return;
    }
    let next: number | null = null;
    if (fn === "sqrt") next = val >= 0 ? Math.sqrt(val) : null;
    else if (fn === "sq") next = val * val;
    else if (fn === "inv") next = val !== 0 ? 1 / val : null;
    else if (fn === "pct") next = val / 100;

    if (next === null || !Number.isFinite(next)) {
      setOutput("Error");
      return;
    }
    const formatted = String(Number(next.toPrecision(10)));
    setOutput(formatted);
    setExpr(formatted);
  };

  return (
    <div
      className="fixed right-4 bottom-4 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-zinc-300 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      role="dialog"
      aria-label="CBT On-Screen Calculator and Rough Sheet"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-200">
          <Calculator className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          CBT Calculator &amp; Rough Pad
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close calculator"
          className="rounded-md p-1 text-slate-400 hover:bg-zinc-100 hover:text-slate-700 dark:hover:bg-slate-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Display */}
      <div className="mb-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-right dark:border-slate-700 dark:bg-slate-950">
        <input
          type="text"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleCompute();
            }
          }}
          placeholder="0"
          aria-label="Calculator expression"
          className="w-full bg-transparent text-right font-mono text-xs text-slate-500 focus:outline-none dark:text-slate-400"
        />
        <div className="truncate font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
          {output}
        </div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-1.5 font-mono text-xs font-semibold">
        <button
          type="button"
          onClick={() => {
            setExpr("");
            setOutput("0");
          }}
          className="rounded-lg bg-rose-50 py-2 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
        >
          AC
        </button>
        <button
          type="button"
          onClick={() => setExpr((e) => e.slice(0, -1))}
          aria-label="Backspace"
          className="flex items-center justify-center rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          <Delete className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => applyUnary("sqrt")}
          className="rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          √x
        </button>
        <button
          type="button"
          onClick={() => appendToken("/")}
          className="rounded-lg bg-indigo-50 py-2 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
        >
          ÷
        </button>

        {["7", "8", "9"].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => appendToken(n)}
            className="rounded-lg border border-zinc-200 bg-white py-2 text-slate-800 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken("*")}
          className="rounded-lg bg-indigo-50 py-2 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
        >
          ×
        </button>

        {["4", "5", "6"].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => appendToken(n)}
            className="rounded-lg border border-zinc-200 bg-white py-2 text-slate-800 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken("-")}
          className="rounded-lg bg-indigo-50 py-2 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
        >
          −
        </button>

        {["1", "2", "3"].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => appendToken(n)}
            className="rounded-lg border border-zinc-200 bg-white py-2 text-slate-800 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken("+")}
          className="rounded-lg bg-indigo-50 py-2 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
        >
          +
        </button>

        <button
          type="button"
          onClick={() => appendToken("(")}
          className="rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          (
        </button>
        <button
          type="button"
          onClick={() => appendToken("0")}
          className="rounded-lg border border-zinc-200 bg-white py-2 text-slate-800 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
        >
          0
        </button>
        <button
          type="button"
          onClick={() => appendToken(".")}
          className="rounded-lg border border-zinc-200 bg-white py-2 text-slate-800 hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
        >
          .
        </button>
        <button
          type="button"
          onClick={() => appendToken(")")}
          className="rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          )
        </button>

        <button
          type="button"
          onClick={() => applyUnary("sq")}
          className="rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          x²
        </button>
        <button
          type="button"
          onClick={() => applyUnary("inv")}
          className="rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          1/x
        </button>
        <button
          type="button"
          onClick={() => applyUnary("pct")}
          className="rounded-lg bg-zinc-100 py-2 text-slate-700 hover:bg-zinc-200 dark:bg-slate-800 dark:text-slate-200"
        >
          %
        </button>
        <button
          type="button"
          onClick={handleCompute}
          className="rounded-lg bg-emerald-600 py-2 text-white hover:bg-emerald-700"
        >
          =
        </button>
      </div>

      {/* Rough Calculation Notes */}
      <div className="mt-3 border-t border-zinc-100 pt-2.5 dark:border-slate-800">
        <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Rough Work Pad
        </label>
        <textarea
          value={roughNote}
          onChange={(e) => setRoughNote(e.target.value)}
          rows={2}
          placeholder="Scratch numerical steps here (session only)..."
          className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 p-2 font-mono text-[11px] text-slate-800 focus:border-indigo-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
        />
      </div>
    </div>
  );
}

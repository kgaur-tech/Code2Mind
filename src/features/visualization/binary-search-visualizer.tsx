"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { executeBinarySearch } from "@/engine/algorithms/binary-search";
import { getAdjacentStepIndex } from "@/engine/core/navigation";
import type { BinarySearchTrace } from "@/engine/types";

const speeds = [
  { label: "0.5×", delay: 1600 },
  { label: "1×", delay: 900 },
  { label: "1.5×", delay: 600 },
  { label: "2×", delay: 350 },
];

export function BinarySearchVisualizer() {
  const [arrayText, setArrayText] = useState(
    "3, 8, 12, 17, 23, 31, 42, 56, 71",
  );
  const [targetText, setTargetText] = useState("31");
  const [trace, setTrace] = useState<BinarySearchTrace | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const currentStep = trace?.steps[stepIndex];

  useEffect(() => {
    if (!playing || !trace) return;
    const timer = window.setTimeout(() => {
      if (stepIndex >= trace.steps.length - 1) setPlaying(false);
      else setStepIndex((index) => getAdjacentStepIndex(index, 1, trace.steps));
    }, speeds[speed].delay);
    return () => window.clearTimeout(timer);
  }, [playing, trace, stepIndex, speed]);

  const run = () => {
    setPlaying(false);
    setError("");
    const values = arrayText
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    const target = Number(targetText);
    if (
      values.some((value) => !Number.isFinite(value)) ||
      !Number.isFinite(target) ||
      !targetText.trim()
    ) {
      setError("Enter finite numbers, separated by commas or spaces.");
      return;
    }
    try {
      setTrace(executeBinarySearch(values, target));
      setStepIndex(0);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not run Binary Search.",
      );
      setTrace(null);
    }
  };

  const state = currentStep?.state;
  const rangeText = useMemo(
    () => (state ? `${state.left} ≤ index ≤ ${state.right}` : "—"),
    [state],
  );

  return (
    <div>
      <section className="panel" style={{ padding: 20, marginBottom: 16 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>
          INPUT
        </div>
        <div
          className="visualizer-inputs"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(220px,1fr) 180px auto",
            gap: 12,
            alignItems: "end",
          }}
        >
          <div>
            <label className="label" htmlFor="array">
              Sorted array
            </label>
            <input
              className="field mono"
              id="array"
              value={arrayText}
              onChange={(event) => setArrayText(event.target.value)}
              placeholder="1, 4, 8, 12"
            />
          </div>
          <div>
            <label className="label" htmlFor="target">
              Target
            </label>
            <input
              className="field mono"
              id="target"
              value={targetText}
              onChange={(event) => setTargetText(event.target.value)}
              inputMode="decimal"
            />
          </div>
          <button className="btn btn-primary" onClick={run}>
            Run search
          </button>
        </div>
        <div className="muted" style={{ fontSize: 11, marginTop: 9 }}>
          Values must be sorted in ascending order. The input is validated and
          never sorted for you.
        </div>
        {error && (
          <p
            role="alert"
            style={{ color: "var(--error)", fontSize: 12, margin: "10px 0 0" }}
          >
            {error}
          </p>
        )}
      </section>
      <section
        className="panel"
        style={{ padding: "22px 20px 18px", minHeight: 280 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: 20,
          }}
        >
          <div>
            <div className="eyebrow">EXECUTION TRACE</div>
            <div style={{ fontWeight: 800, marginTop: 5 }}>Binary Search</div>
          </div>
          <div className="mono muted" style={{ fontSize: 11 }}>
            {trace ? `STEP ${stepIndex + 1} / ${trace.steps.length}` : "READY"}
          </div>
        </div>
        {state ? (
          <>
            <div style={{ overflowX: "auto", padding: "44px 6px 7px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 8,
                  minWidth: "max-content",
                }}
              >
                {state.array.map((value, index) => {
                  const isMid = index === state.mid;
                  const isFound =
                    state.status === "found" && index === state.resultIndex;
                  const inRange = index >= state.left && index <= state.right;
                  return (
                    <div
                      key={`${index}-${value}`}
                      style={{
                        width: 58,
                        position: "relative",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          bottom: 65,
                          left: 0,
                          right: 0,
                          height: 29,
                          color: isMid ? "var(--accent)" : "var(--muted)",
                          font: "10px 'JetBrains Mono'",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "end",
                        }}
                      >
                        {index === state.left && (
                          <span style={{ color: "var(--cyan)" }}>L</span>
                        )}
                        {index === state.right && (
                          <span style={{ color: "var(--warning)" }}>R</span>
                        )}
                        {isMid && (
                          <span style={{ color: "var(--accent)" }}>M</span>
                        )}
                      </div>
                      <div
                        aria-label={`Index ${index}, value ${value}${isMid ? ", midpoint" : ""}${isFound ? ", target found" : ""}`}
                        style={{
                          height: 54,
                          border: `1px solid ${isFound ? "var(--success)" : isMid ? "var(--accent)" : "var(--border)"}`,
                          borderRadius: 10,
                          display: "grid",
                          placeItems: "center",
                          background: isFound
                            ? "#35c98a22"
                            : isMid
                              ? "#8b7cff22"
                              : inRange
                                ? "#1c2431"
                                : "#10131a",
                          color: isFound
                            ? "var(--success)"
                            : inRange
                              ? "var(--text)"
                              : "#5b6473",
                          font: "14px 'JetBrains Mono'",
                          boxShadow: isMid ? "0 0 20px #8b7cff20" : "none",
                        }}
                      >
                        {value}
                      </div>
                      <div
                        className="muted mono"
                        style={{ marginTop: 7, fontSize: 9 }}
                      >
                        {index}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div
              className="panel"
              style={{
                padding: "13px 15px",
                marginTop: 15,
                background: "#0e121a",
                display: "flex",
                justifyContent: "space-between",
                gap: 15,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", gap: 18, fontSize: 11 }}>
                <span className="mono" style={{ color: "var(--cyan)" }}>
                  LEFT {state.left}
                </span>
                <span className="mono" style={{ color: "var(--warning)" }}>
                  RIGHT {state.right}
                </span>
                <span className="mono" style={{ color: "var(--accent)" }}>
                  MID {state.mid ?? "—"}
                </span>
                <span className="mono muted">RANGE {rangeText}</span>
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  color:
                    state.status === "found"
                      ? "var(--success)"
                      : state.status === "not_found"
                        ? "var(--warning)"
                        : "var(--muted)",
                }}
              >
                {state.status === "found"
                  ? `FOUND AT INDEX ${state.resultIndex}`
                  : state.status === "not_found"
                    ? "TARGET NOT FOUND"
                    : "SEARCHING"}
              </div>
            </div>
            <p
              aria-live="polite"
              style={{
                fontSize: 13,
                lineHeight: 1.6,
                margin: "15px 2px 0",
                color: "#d1d5de",
                minHeight: 42,
              }}
            >
              {currentStep?.explanation}
            </p>
          </>
        ) : (
          <div
            style={{
              minHeight: 190,
              display: "grid",
              placeItems: "center",
              textAlign: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>
                Ready to trace a search
              </div>
              <div className="muted" style={{ fontSize: 12, marginTop: 5 }}>
                Set your input and run the algorithm to see each comparison.
              </div>
            </div>
          </div>
        )}
      </section>
      <section
        className="panel"
        style={{
          padding: "12px 14px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 10,
        }}
      >
        <button
          className="btn"
          aria-label="Previous step"
          disabled={!trace || stepIndex === 0}
          onClick={() => {
            setPlaying(false);
            if (trace)
              setStepIndex((index) =>
                getAdjacentStepIndex(index, -1, trace.steps),
              );
          }}
        >
          <SkipBack size={15} /> Previous
        </button>
        <button
          className="btn"
          aria-label={playing ? "Pause" : "Play"}
          disabled={!trace}
          onClick={() => {
            if (stepIndex >= (trace?.steps.length ?? 0) - 1) setStepIndex(0);
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}{" "}
          {playing ? "Pause" : "Play"}
        </button>
        <button
          className="btn"
          aria-label="Next step"
          disabled={!trace || stepIndex >= trace.steps.length - 1}
          onClick={() => {
            setPlaying(false);
            if (trace)
              setStepIndex((index) =>
                getAdjacentStepIndex(index, 1, trace.steps),
              );
          }}
        >
          <SkipForward size={15} /> Next
        </button>
        <button
          className="btn"
          aria-label="Replay"
          disabled={!trace}
          onClick={() => {
            setPlaying(false);
            setStepIndex(0);
          }}
        >
          <RotateCcw size={14} /> Replay
        </button>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <label className="muted" htmlFor="speed" style={{ fontSize: 11 }}>
            Speed
          </label>
          <select
            id="speed"
            className="field mono"
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
            style={{ width: 90, padding: "7px 8px", fontSize: 11 }}
          >
            {speeds.map((item, index) => (
              <option key={item.label} value={index}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </section>
      <p
        className="muted"
        style={{ fontSize: 10, textAlign: "right", marginTop: 9 }}
      >
        Duplicates: returns the first matching midpoint encountered, not
        necessarily the leftmost duplicate.
      </p>
    </div>
  );
}

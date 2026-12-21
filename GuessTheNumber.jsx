import React, { useState, useRef } from "react";

const MIN = 1;
const MAX = 100;
const MAX_ATTEMPTS = 7;

const generateSecretNumber = () =>
  Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

const GuessTheNumber = () => {
  const [target, setTarget] = useState(generateSecretNumber);
  const [guessInput, setGuessInput] = useState("");
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("Pick a number between 1 and 100.");
  const [status, setStatus] = useState("playing"); // "playing" | "won" | "lost"
  const inputRef = useRef(null);

  const attemptsLeft = MAX_ATTEMPTS - history.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status !== "playing") return;

    const num = Number(guessInput.trim());

    if (
      !guessInput.trim() ||
      !Number.isInteger(num) ||
      num < MIN ||
      num > MAX
    ) {
      setMessage(
        `Please enter a valid whole number between ${MIN} and ${MAX}.`,
      );
      return;
    }

    if (history.some((entry) => entry.value === num)) {
      setMessage(`You already guessed ${num}! Try a different number.`);
      setGuessInput("");
      return;
    }

    let hint = "correct";
    if (num < target) hint = "low";
    else if (num > target) hint = "high";

    const updatedHistory = [{ value: num, hint }, ...history];
    setHistory(updatedHistory);
    setGuessInput("");

    if (num === target) {
      setStatus("won");
      setMessage(
        `🎉 Spot on! You guessed ${target} in ${updatedHistory.length} ${
          updatedHistory.length === 1 ? "attempt" : "attempts"
        }.`,
      );
    } else if (updatedHistory.length >= MAX_ATTEMPTS) {
      setStatus("lost");
      setMessage(`Game over! The secret number was ${target}.`);
    } else if (num < target) {
      setMessage(`Too low! Try a number higher than ${num}.`);
    } else {
      setMessage(`Too high! Try a number lower than ${num}.`);
    }

    inputRef.current?.focus();
  };

  const handleReset = () => {
    setTarget(generateSecretNumber());
    setGuessInput("");
    setHistory([]);
    setStatus("playing");
    setMessage(`Pick a number between ${MIN} and ${MAX}.`);
    inputRef.current?.focus();
  };

  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "sans-serif",
        maxWidth: "420px",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        background: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
      }}
    >
      <h3 style={{ margin: "0 0 6px 0" }}>Guess the Number</h3>
      <p style={{ margin: "0 0 16px 0", fontSize: "0.85rem", color: "#666" }}>
        Attempts remaining: <strong>{attemptsLeft}</strong> / {MAX_ATTEMPTS}
      </p>

      {/* Feedback Banner */}
      <div
        role="status"
        style={{
          padding: "10px 12px",
          borderRadius: "6px",
          marginBottom: "16px",
          fontSize: "0.9rem",
          fontWeight: "500",
          background:
            status === "won"
              ? "#e8f5e9"
              : status === "lost"
                ? "#ffebee"
                : "#f4f6f8",
          color:
            status === "won"
              ? "#2e7d32"
              : status === "lost"
                ? "#c62828"
                : "#333",
          border: `1px solid ${
            status === "won"
              ? "#a5d6a7"
              : status === "lost"
                ? "#ef9a9a"
                : "#e0e0e0"
          }`,
        }}
      >
        {message}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
        <input
          ref={inputRef}
          type="number"
          min={MIN}
          max={MAX}
          value={guessInput}
          disabled={status !== "playing"}
          onChange={(e) => setGuessInput(e.target.value)}
          placeholder={`Enter ${MIN}–${MAX}`}
          style={{
            flex: 1,
            padding: "8px 12px",
            fontSize: "0.95rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
        {status === "playing" ? (
          <button
            type="submit"
            style={{
              padding: "8px 16px",
              background: "#0066cc",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Guess
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: "8px 16px",
              background: "#2e7d32",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Play Again
          </button>
        )}
      </form>

      {/* Guess History */}
      {history.length > 0 && (
        <div style={{ marginTop: "18px" }}>
          <div
            style={{ fontSize: "0.8rem", color: "#666", marginBottom: "8px" }}
          >
            Previous Guesses
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {history.map(({ value, hint }) => {
              const badgeStyles =
                hint === "correct"
                  ? { bg: "#e8f5e9", color: "#2e7d32", symbol: "✓" }
                  : hint === "low"
                    ? { bg: "#e3f2fd", color: "#1565c0", symbol: "↑" }
                    : { bg: "#fff3e0", color: "#ef6c00", symbol: "↓" };

              return (
                <span
                  key={value}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    fontWeight: "600",
                    background: badgeStyles.bg,
                    color: badgeStyles.color,
                  }}
                >
                  {value} {badgeStyles.symbol}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default GuessTheNumber;

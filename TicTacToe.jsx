import React, { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const calculateWinner = (board) => {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return null;
};

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const result = calculateWinner(board);
  const winner = result?.winner ?? null;
  const winningLine = result?.line ?? [];
  const isDraw = !winner && board.every(Boolean);
  const isGameOver = Boolean(winner) || isDraw;

  const handleCellClick = (index) => {
    if (board[index] || isGameOver) return;

    const nextBoard = [...board];
    const currentPlayer = isXNext ? "X" : "O";
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);

    const nextResult = calculateWinner(nextBoard);
    if (nextResult) {
      setScores((prev) => ({
        ...prev,
        [nextResult.winner]: prev[nextResult.winner] + 1,
      }));
    } else if (nextBoard.every(Boolean)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setIsXNext((prev) => !prev);
    }
  };

  const handleNextRound = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const handleResetAll = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setScores({ X: 0, O: 0, draws: 0 });
  };

  const statusText = winner
    ? `Winner: Player ${winner}`
    : isDraw
      ? "It's a Draw!"
      : `Next Turn: Player ${isXNext ? "X" : "O"}`;

  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "sans-serif",
        maxWidth: "340px",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        background: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: "0 0 12px 0" }}>Tic-Tac-Toe</h3>

      {/* Scoreboard */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "16px",
          padding: "8px 12px",
          background: "#f8f9fa",
          borderRadius: "6px",
          fontSize: "0.85rem",
        }}
      >
        <span style={{ color: "#0066cc", fontWeight: "600" }}>
          X: {scores.X}
        </span>
        <span style={{ color: "#666", fontWeight: "600" }}>
          Draws: {scores.draws}
        </span>
        <span style={{ color: "#d32f2f", fontWeight: "600" }}>
          O: {scores.O}
        </span>
      </div>

      {/* Live Status Banner */}
      <div
        role="status"
        style={{
          marginBottom: "16px",
          padding: "8px 12px",
          borderRadius: "6px",
          fontSize: "0.9rem",
          fontWeight: "600",
          background: winner ? "#e8f5e9" : isDraw ? "#fff3e0" : "#f4f6f8",
          color: winner ? "#2e7d32" : isDraw ? "#e65100" : "#333",
        }}
      >
        {statusText}
      </div>

      {/* 3x3 Board Grid */}
      <div
        role="grid"
        aria-label="Tic-Tac-Toe board"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "8px",
          marginBottom: "18px",
        }}
      >
        {board.map((cell, index) => {
          const isWinningCell = winningLine.includes(index);

          return (
            <button
              key={index}
              type="button"
              role="gridcell"
              aria-label={`Cell ${index + 1}${cell ? `, occupied by ${cell}` : ", empty"}`}
              onClick={() => handleCellClick(index)}
              disabled={Boolean(cell) || isGameOver}
              style={{
                height: "84px",
                fontSize: "2rem",
                fontWeight: "700",
                borderRadius: "8px",
                border: isWinningCell
                  ? "2px solid #2e7d32"
                  : "1px solid #d0d0d0",
                background: isWinningCell
                  ? "#e8f5e9"
                  : cell
                    ? "#fafafa"
                    : "#fff",
                color: cell === "X" ? "#0066cc" : "#d32f2f",
                cursor: cell || isGameOver ? "default" : "pointer",
                transition: "background 0.15s ease, border-color 0.15s ease",
              }}
            >
              {cell}
            </button>
          );
        })}
      </div>

      {/* Action Controls */}
      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        <button
          type="button"
          onClick={handleNextRound}
          style={{
            padding: "8px 14px",
            background: "#0066cc",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          {isGameOver ? "Play Again" : "Restart Round"}
        </button>
        <button
          type="button"
          onClick={handleResetAll}
          style={{
            padding: "8px 14px",
            background: "#fff",
            color: "#333",
            border: "1px solid #ccc",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Reset Scores
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;

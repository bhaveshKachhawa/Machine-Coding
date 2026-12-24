import React, { useState } from "react";

const LABELS = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

const StarRating = ({
  maxStars = 5,
  initialRating = 0,
  readOnly = false,
  onChange,
}) => {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);

  const activeValue = hover || rating;

  const handleSelect = (value) => {
    if (readOnly) return;
    // Clicking the already selected star resets the rating to 0
    const nextRating = value === rating ? 0 : value;
    setRating(nextRating);
    onChange?.(nextRating);
  };

  const handleKeyDown = (e, value) => {
    if (readOnly) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSelect(value);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(maxStars, rating + 1);
      setRating(next);
      onChange?.(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const next = Math.max(0, rating - 1);
      setRating(next);
      onChange?.(next);
    }
  };

  return (
    <div
      style={{ fontFamily: "sans-serif", padding: "20px", maxWidth: "360px" }}
    >
      <h3 style={{ margin: "0 0 12px 0" }}>Rate Your Experience</h3>

      <div
        role="radiogroup"
        aria-label="Star rating"
        onMouseLeave={() => setHover(0)}
        style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
      >
        {Array.from({ length: maxStars }, (_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= activeValue;

          return (
            <button
              key={starValue}
              type="button"
              role="radio"
              aria-checked={rating === starValue}
              aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
              disabled={readOnly}
              onClick={() => handleSelect(starValue)}
              onMouseEnter={() => !readOnly && setHover(starValue)}
              onKeyDown={(e) => handleKeyDown(e, starValue)}
              style={{
                background: "none",
                border: "none",
                padding: "2px",
                cursor: readOnly ? "default" : "pointer",
                fontSize: "2rem",
                lineHeight: 1,
                color: isFilled ? "#f5a623" : "#d0d0d0",
                transform: hover === starValue ? "scale(1.15)" : "scale(1)",
                transition: "color 0.15s ease, transform 0.15s ease",
              }}
            >
              ★
            </button>
          );
        })}
      </div>

      {/* Live Feedback Text */}
      <div
        style={{
          marginTop: "10px",
          fontSize: "0.9rem",
          color: "#555",
          minHeight: "22px",
        }}
      >
        {activeValue > 0 ? (
          <>
            <strong>
              {activeValue} / {maxStars}
            </strong>{" "}
            {LABELS[activeValue] && `— ${LABELS[activeValue]}`}
          </>
        ) : (
          "Click a star to rate"
        )}
      </div>

      {!readOnly && rating > 0 && (
        <button
          type="button"
          onClick={() => {
            setRating(0);
            onChange?.(0);
          }}
          style={{
            marginTop: "10px",
            padding: "4px 10px",
            fontSize: "0.8rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Clear Rating
        </button>
      )}
    </div>
  );
};

export default StarRating;

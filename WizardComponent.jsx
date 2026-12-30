import React, { useState } from "react";

const STEPS = [
  {
    id: "account",
    label: "Account",
    description: "Create your login details",
  },
  {
    id: "profile",
    label: "Profile",
    description: "Add personal information",
  },
  {
    id: "preferences",
    label: "Preferences",
    description: "Choose notification settings",
  },
  {
    id: "review",
    label: "Review",
    description: "Confirm and submit",
  },
];

const Stepper = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    role: "Developer",
    newsletter: true,
  });
  const [error, setError] = useState("");

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === STEPS.length - 1;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const validateCurrentStep = () => {
    if (currentStep === 0 && !formData.email.includes("@")) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (currentStep === 1 && formData.fullName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return false;
    }
    setError("");
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;

    setCompletedSteps((prev) => new Set(prev).add(currentStep));

    if (isLastStep) {
      setIsSubmitted(true);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (isFirstStep) return;
    setError("");
    setCurrentStep((prev) => prev - 1);
  };

  const handleStepClick = (index) => {
    // Allow jumping back to any previous or already-completed step
    if (index < currentStep || completedSteps.has(index)) {
      setError("");
      setCurrentStep(index);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompletedSteps(new Set());
    setIsSubmitted(false);
    setError("");
    setFormData({
      email: "",
      fullName: "",
      role: "Developer",
      newsletter: true,
    });
  };

  if (isSubmitted) {
    return (
      <div
        style={{
          padding: "24px",
          fontFamily: "sans-serif",
          maxWidth: "560px",
          border: "1px solid #a5d6a7",
          borderRadius: "10px",
          background: "#e8f5e9",
          textAlign: "center",
        }}
      >
        <h3 style={{ margin: "0 0 8px 0", color: "#2e7d32" }}>
          Setup Complete!
        </h3>
        <p style={{ fontSize: "0.9rem", color: "#333", margin: "0 0 16px 0" }}>
          Submitted for <strong>{formData.fullName}</strong> ({formData.email}).
        </p>
        <button
          type="button"
          onClick={handleReset}
          style={{
            padding: "8px 16px",
            background: "#2e7d32",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Start Over
        </button>
      </div>
    );
  }

  const progressPercent = (currentStep / (STEPS.length - 1)) * 100;

  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "sans-serif",
        maxWidth: "600px",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        background: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
      }}
    >
      <h3 style={{ margin: "0 0 20px 0" }}>Account Setup Stepper</h3>

      {/* Stepper Header Bar */}
      <div style={{ position: "relative", marginBottom: "28px" }}>
        {/* Background Connector Line */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "24px",
            right: "24px",
            height: "3px",
            background: "#e0e0e0",
            zIndex: 0,
          }}
        />
        {/* Active Progress Connector Line */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "24px",
            width: `calc(${progressPercent}% - ${progressPercent === 100 ? 48 : 0}px)`,
            maxWidth: "calc(100% - 48px)",
            height: "3px",
            background: "#0066cc",
            transition: "width 0.3s ease",
            zIndex: 1,
          }}
        />

        {/* Step Nodes */}
        <ol
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 2,
          }}
        >
          {STEPS.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = completedSteps.has(index) && !isActive;
            const isClickable =
              index < currentStep || completedSteps.has(index);

            return (
              <li key={step.id} style={{ textAlign: "center", flex: 1 }}>
                <button
                  type="button"
                  onClick={() => handleStepClick(index)}
                  disabled={!isClickable}
                  aria-current={isActive ? "step" : undefined}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    border: `2px solid ${
                      isActive || isCompleted ? "#0066cc" : "#ccc"
                    }`,
                    background: isCompleted
                      ? "#0066cc"
                      : isActive
                        ? "#e3f2fd"
                        : "#fff",
                    color: isCompleted ? "#fff" : isActive ? "#0066cc" : "#888",
                    fontWeight: "bold",
                    cursor: isClickable ? "pointer" : "default",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {isCompleted ? "✓" : index + 1}
                </button>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "0.8rem",
                    fontWeight: isActive ? "700" : "500",
                    color: isActive ? "#0066cc" : "#555",
                  }}
                >
                  {step.label}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Step Content Area */}
      <div
        style={{
          minHeight: "120px",
          padding: "16px",
          background: "#f8f9fa",
          borderRadius: "8px",
          marginBottom: "16px",
        }}
      >
        <div
          style={{ fontSize: "0.8rem", color: "#666", marginBottom: "12px" }}
        >
          Step {currentStep + 1} of {STEPS.length}:{" "}
          {STEPS[currentStep].description}
        </div>

        {currentStep === 0 && (
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                marginBottom: "6px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="alex@example.com"
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}

        {currentStep === 1 && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  marginBottom: "6px",
                }}
              >
                Full Name
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                placeholder="Alex Rivera"
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  marginBottom: "6px",
                }}
              >
                Role
              </label>
              <select
                value={formData.role}
                onChange={(e) => handleChange("role", e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              >
                <option value="Developer">Developer</option>
                <option value="Designer">Designer</option>
                <option value="Product Manager">Product Manager</option>
              </select>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={formData.newsletter}
              onChange={(e) => handleChange("newsletter", e.target.checked)}
            />
            Receive product updates and release notes
          </label>
        )}

        {currentStep === 3 && (
          <div style={{ fontSize: "0.9rem", lineHeight: "1.7" }}>
            <div>
              <strong>Email:</strong> {formData.email}
            </div>
            <div>
              <strong>Name:</strong> {formData.fullName}
            </div>
            <div>
              <strong>Role:</strong> {formData.role}
            </div>
            <div>
              <strong>Updates:</strong>{" "}
              {formData.newsletter ? "Subscribed" : "Not subscribed"}
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            style={{ color: "#c62828", fontSize: "0.8rem", marginTop: "8px" }}
          >
            {error}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button
          type="button"
          onClick={handleBack}
          disabled={isFirstStep}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            background: isFirstStep ? "#f5f5f5" : "#fff",
            color: isFirstStep ? "#aaa" : "#333",
            cursor: isFirstStep ? "not-allowed" : "pointer",
            fontWeight: "600",
          }}
        >
          Back
        </button>

        <button
          type="button"
          onClick={handleNext}
          style={{
            padding: "8px 18px",
            borderRadius: "6px",
            border: "none",
            background: isLastStep ? "#2e7d32" : "#0066cc",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          {isLastStep ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default Stepper;

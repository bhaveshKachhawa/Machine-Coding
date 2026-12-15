import React, { useState } from "react";

const ACCORDION_ITEMS = [
  {
    id: "item-1",
    title:
      "1. What is the difference between controlled and uncontrolled components?",
    content:
      "A controlled component delegates its state to a parent via props and callbacks, ensuring a single source of truth. An uncontrolled component manages its own internal state via React hooks or DOM refs.",
  },
  {
    id: "item-2",
    title:
      "2. How do you animate accordion height smoothly without hardcoded pixel values?",
    content:
      "Using CSS Grid with grid-template-rows transitioning between 0fr and 1fr allows smooth, hardware-accelerated height transitions for dynamic content without measuring scrollHeight in JavaScript.",
  },
  {
    id: "item-3",
    title:
      "3. What WAI-ARIA attributes are required for an accessible accordion?",
    content:
      "Each header button needs aria-expanded (true/false) and aria-controls pointing to the panel ID. Each panel container needs role='region' and aria-labelledby referencing its header button.",
  },
];

const Accordion = ({ items = ACCORDION_ITEMS, allowMultiple = false }) => {
  // Store active item IDs in a Set for O(1) lookup and clean add/delete operations
  const [openIds, setOpenIds] = useState(new Set([items[0]?.id]));

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) {
          next.clear();
        }
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => setOpenIds(new Set(items.map((item) => item.id)));
  const collapseAll = () => setOpenIds(new Set());

  return (
    <div style={{ maxWidth: "600px", fontFamily: "sans-serif" }}>
      {allowMultiple && (
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "12px",
            justifyContent: "flex-end",
          }}
        >
          <button
            type="button"
            onClick={expandAll}
            style={{
              padding: "4px 10px",
              fontSize: "0.8rem",
              cursor: "pointer",
              borderRadius: "4px",
              border: "1px solid #ccc",
              background: "#fff",
            }}
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            style={{
              padding: "4px 10px",
              fontSize: "0.8rem",
              cursor: "pointer",
              borderRadius: "4px",
              border: "1px solid #ccc",
              background: "#fff",
            }}
          >
            Collapse All
          </button>
        </div>
      )}

      <div
        style={{
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        {items.map((item, index) => {
          const isOpen = openIds.has(item.id);
          const headerId = `accordion-header-${item.id}`;
          const panelId = `accordion-panel-${item.id}`;

          return (
            <div
              key={item.id}
              style={{
                borderBottom:
                  index < items.length - 1 ? "1px solid #e0e0e0" : "none",
                background: "#fff",
              }}
            >
              {/* Accordion Header */}
              <h3 style={{ margin: 0 }}>
                <button
                  id={headerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: isOpen ? "#f8f9fa" : "#fff",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    color: "#222",
                    transition: "background 0.15s ease",
                  }}
                >
                  <span>{item.title}</span>
                  <span
                    aria-hidden="true"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.25s ease",
                      fontSize: "0.8rem",
                      marginLeft: "12px",
                      color: "#666",
                    }}
                  >
                    ▼
                  </span>
                </button>
              </h3>

              {/* Smooth Height Transition Wrapper via CSS Grid */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                style={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 0.25s ease",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <div
                    style={{
                      padding: "12px 16px 16px",
                      fontSize: "0.9rem",
                      lineHeight: "1.5",
                      color: "#555",
                      borderTop: "1px solid #f0f0f0",
                    }}
                  >
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Demo Wrapper showcasing Mode Toggling
export default function AccordionDemo() {
  const [allowMultiple, setAllowMultiple] = useState(false);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h3>Accessible Accordion Component</h3>

      <label
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "16px",
          fontSize: "0.85rem",
          cursor: "pointer",
        }}
      >
        <input
          type="checkbox"
          checked={allowMultiple}
          onChange={(e) => setAllowMultiple(e.target.checked)}
        />
        Allow multiple panels open simultaneously
      </label>

      <Accordion allowMultiple={allowMultiple} />
    </div>
  );
}

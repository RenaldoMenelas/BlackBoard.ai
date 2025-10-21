import { useState } from "react";

function AssignmentChooser({ candidates, onSelect, studentWork }) {
  if (!candidates?.length) return null;

  return (
    <div style={{
      position: "fixed", top: "0", left: "0", width: "100%", height: "100%",
      backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center"
    }}>
      <div style={{
        background: "#fff", padding: "20px", borderRadius: "8px", maxWidth: "600px", width: "100%"
      }}>
        <h2>Please choose the correct assignment</h2>
        {candidates.map(a => (
          <button
            key={a.id}
            onClick={() => onSelect(a, studentWork)}
            style={{ display: "block", margin: "10px 0", padding: "10px" }}
          >
            {a.title} – {a.description}
          </button>
        ))}
      </div>
    </div>
  );
}


export default AssignmentChooser
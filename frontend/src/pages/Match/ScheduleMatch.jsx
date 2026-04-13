import React, { useState } from "react";

function ScheduleMatch() {
  const [showAddRoundOptions, setShowAddRoundOptions] = useState(false);
  const [roundType, setRoundType] = useState("");
  const [matchType, setMatchType] = useState("");

  const matchOptions = [
    "League Matches",
    "Pre-Quarter Final",
    "Quarter Final",
    "Semi-Final",
    "Final",
    "Super League",
    "Qualifier 1",
    "Qualifier 2",
    "Eliminator",
    "Warm-up Match",
    "First Test Match",
    "Second Test Match",
    "Third Test Match",
    "Fourth Test Match",
    "Fifth Test Match",
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Schedule a Match</h2>

      <div
        style={{ border: "1px solid #aaa", padding: "10px", cursor: "pointer" }}
        onClick={() => setShowAddRoundOptions(!showAddRoundOptions)}
      >
        Add New Round
      </div>

      {showAddRoundOptions && (
        <div style={{ marginTop: "10px" }}>
          <label>
            <input
              type="radio"
              name="roundType"
              value="league"
              onChange={(e) => {
                setRoundType(e.target.value);
                setMatchType("");
              }}
            />{" "}
            League Matches
          </label>
          <label style={{ marginLeft: "20px" }}>
            <input
              type="radio"
              name="roundType"
              value="knockout"
              onChange={(e) => {
                setRoundType(e.target.value);
                setMatchType("");
              }}
            />{" "}
            Knockout Matches
          </label>

          {roundType && (
            <div style={{ marginTop: "10px" }}>
              <label>Select Match Type:</label>
              <select
                value={matchType}
                onChange={(e) => setMatchType(e.target.value)}
              >
                <option value="" disabled>
                  -- Select Match Type --
                </option>
                {matchOptions.map((option, idx) => (
                  <option key={idx} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          )}

          {matchType && (
            <div style={{ marginTop: "20px" }}>
              <strong>Selected:</strong> {roundType} - {matchType}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ScheduleMatch;
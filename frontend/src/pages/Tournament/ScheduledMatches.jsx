import React, { useState, useEffect } from "react";

function ScheduledMatches() {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null); // ✅ NEW

  const fetchMatches = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/get_matches");
      const data = await res.json();
      setMatches(data.matches || []);
    } catch (err) {
      console.error("Error fetching matches:", err);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Scheduled Matches</h2>

      {/* ✅ MATCH BUTTONS */}
      {matches.length === 0 ? (
        <p>No matches scheduled</p>
      ) : (
        matches.map((m, index) => (
          <button
            key={index}
            onClick={() => setSelectedMatch(m)} // ✅ CLICK
            style={{
              display: "block",
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              cursor: "pointer"
            }}
          >
            {m.teamA} vs {m.teamB}
          </button>
        ))
      )}

      {/* ✅ FULL DETAILS */}
      {selectedMatch && (
        <div style={{ marginTop: "20px", borderTop: "2px solid #000", paddingTop: "10px" }}>
          <h3>Match Details</h3>

          <p><strong>Teams:</strong> {selectedMatch.teamA} vs {selectedMatch.teamB}</p>
          <p><strong>Match Type:</strong> {selectedMatch.matchType}</p>
          <p><strong>City:</strong> {selectedMatch.city}</p>
          <p><strong>Ground:</strong> {selectedMatch.ground}</p>
          <p><strong>Date & Time:</strong> {selectedMatch.dateTime}</p>

          {/* Optional: Add more if backend sends */}
          <p><strong>Format:</strong> {selectedMatch.matchFormat}</p>
          <p><strong>Overs:</strong> {selectedMatch.numOvers}</p>
          <p><strong>Ball Type:</strong> {selectedMatch.ballType}</p>
          <p><strong>Pitch Type:</strong> {selectedMatch.pitchType}</p>
        </div>
      )}
    </div>
  );
}

export default ScheduledMatches;
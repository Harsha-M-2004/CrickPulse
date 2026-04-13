import React, { useEffect, useState } from "react";

function Toss() {

  const [match, setMatch] = useState(null);
  const [tossWinner, setTossWinner] = useState("");
  const [decision, setDecision] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("selectedMatch"));
    setMatch(data);
  }, []);

  if (!match) return <p>Loading...</p>;

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🏏 Toss</h2>
      </div>

      <div style={styles.container}>

        {/* MATCH DETAILS */}
        <div style={styles.card}>
          <h3>{match.teamA} vs {match.teamB}</h3>
          <p>📍 {match.ground}</p>
          <p>📅 {match.dateTime}</p>
        </div>

        {/* TOSS WINNER */}
        <h3>Who won the toss?</h3>

<div style={styles.row}>
  <button
    style={{
      ...styles.btn,
      background: tossWinner === match.teamA ? "#0b3c5d" : undefined,
      color: "#000"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.05)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "none";
    }}
    onClick={() => setTossWinner(match.teamA)}
  >
    {match.teamA}
  </button>

  <button
    style={{
      ...styles.btn,
      background: tossWinner === match.teamB ? "#0b3c5d" : undefined,
      color: "#000"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.05)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "none";
    }}
    onClick={() => setTossWinner(match.teamB)}
  >
    {match.teamB}
  </button>
</div>

{/* DECISION */}
{tossWinner && (
  <>
    <h3 style={{ marginTop: "20px" }}>Elected to?</h3>

    <div style={styles.row}>
      <button
        style={{
          ...styles.btn,
          background: decision === "bat" ? "#0b3c5d" : undefined,
          color: "#000"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "none";
        }}
        onClick={() => setDecision("bat")}
      >
        Bat
      </button>

      <button
        style={{
          ...styles.btn,
          background: decision === "bowl" ? "#0b3c5d" : undefined,
          color: "#000"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "none";
        }}
        onClick={() => setDecision("bowl")}
      >
        Bowl
      </button>
            </div>
          </>
        )}

        {/* NEXT BUTTON */}
        {decision && (
          <button
           style={{
    ...styles.btn,
    marginTop: "30px",
    width: "100%",
    background: "#0b3c5d",   // dark blue
    color: "#ffff"            // ✅ black text
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "none";
  }}
            onClick={() => {

              // 🔥 FIXED LOGIC: Decide batting & bowling teams properly
              const battingTeam =
                decision === "bat"
                  ? tossWinner
                  : tossWinner === match.teamA
                    ? match.teamB
                    : match.teamA;

              const bowlingTeam =
                battingTeam === match.teamA ? match.teamB : match.teamA;

              const tossData = {
                tossWinner,
                decision,
                battingTeam,
                bowlingTeam
              };

              // Save toss result
              localStorage.setItem("tossData", JSON.stringify(tossData));

              // Save match start with correct teams
              localStorage.setItem("matchStart", JSON.stringify({
                ...match,
                battingTeam,
                bowlingTeam,
                striker: "",
                nonStriker: "",
                bowler: ""
              }));

              // Move to next page
              window.location.href = "/select-players";
            }}
          >
            Next
          </button>
        )}

      </div>

    </div>
  );
}

export default Toss;

const styles = {
  page: {
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    minHeight: "100vh",
    fontFamily: "Poppins"
  },

  header: {
    background: "#0b3c5d",
    color: "#FBF3EC",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  },

  container: {
    padding: "20px"
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: "18px",
    borderRadius: "15px",
    color: "#ffff",
    marginBottom: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },

  row: {
    display: "flex",
    gap: "12px",
    marginTop: "10px"
  },

  btn: {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.2)",
    color: "#ffff",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.2s ease, box-shadow 0.2s ease"
  },

  btnHover: {
    transform: "scale(1.05)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
  }
};
import React, { useEffect, useState } from "react";

function PlayerScorecard() {

  const [batting, setBatting] = useState([]);
  const [bowling, setBowling] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/get_scorecard/1")
      .then(res => res.json())
      .then(data => {
        setBatting(Array.isArray(data.batting) ? data.batting : []);
        setBowling(Array.isArray(data.bowling) ? data.bowling : []);
      })
      .catch(() => setError("API failed"));
  }, []);

  if (error) {
    return <h2 style={{ color: "red", textAlign: "center" }}>{error}</h2>;
  }

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        🏏 SCORECARD
      </div>

      <div style={styles.container}>

        {/* BATTING */}
        <div style={styles.section}>
          <h3 style={styles.battingTitle}>🏏 Batting XI</h3>

          {batting.length === 0 ? (
            <p style={styles.empty}>No batting data</p>
          ) : (
            batting.map((p, i) => (
              <div
                key={i}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.06) translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,255,140,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = styles.card.boxShadow;
                }}
              >
                <div style={styles.playerName}>{p?.[3] || "N/A"}</div>
                <div style={styles.stats}>
                  Runs: <b>{p?.[4] || 0}</b> |
                  Balls: <b>{p?.[5] || 0}</b> |
                  SR: <b>{p?.[8] || 0}</b>
                </div>
              </div>
            ))
          )}
        </div>

        {/* BOWLING */}
        <div style={styles.section}>
          <h3 style={styles.bowlingTitle}>🎯 Bowling Attack</h3>

          {bowling.length === 0 ? (
            <p style={styles.empty}>No bowling data</p>
          ) : (
            bowling.map((p, i) => (
              <div
                key={i}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.06) translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(255,165,0,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = styles.card.boxShadow;
                }}
              >
                <div style={styles.playerName}>{p?.[3] || "N/A"}</div>
                <div style={styles.stats}>
                  Overs: <b>{p?.[4] || 0}</b> |
                  Runs: <b>{p?.[6] || 0}</b> |
                  Wickets: <b>{p?.[7] || 0}</b>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default PlayerScorecard;
const styles = {
  page: {
    minHeight: "100vh",
    padding: "25px",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)"
  },

  header: {
    textAlign: "center",
    fontSize: "26px",
    fontWeight: "800",
    letterSpacing: "2px",
    color: "#fff",
    padding: "18px",
    borderRadius: "15px",
    background: "rgba(11,60,93,0.9)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    marginBottom: "20px"
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "20px"
  },

  section: {
    padding: "10px"
  },

  battingTitle: {
    color: "#4ade80",
    textShadow: "0 0 10px rgba(74,222,128,0.6)"
  },

  bowlingTitle: {
    color: "#fbbf24",
    textShadow: "0 0 10px rgba(251,191,36,0.6)"
  },

  card: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.2)",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "16px",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)"
  },

  playerName: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "5px",
    color: "#ffffff"
  },

  stats: {
    fontSize: "14px",
    opacity: 0.9,
    color: "#e5e7eb"
  },

  empty: {
    color: "#ddd",
    opacity: 0.7
  }
};
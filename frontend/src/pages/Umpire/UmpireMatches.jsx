import React, { useEffect, useState } from "react";

function UmpireMatches() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/get_umpire_matches")
      .then(res => res.json())
      .then(data => {
        setMatches(data.matches || []);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🏏 Matches Umpired</h2>
      </div>

      {matches.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "20px", opacity: 0.7 }}>
          No completed matches yet
        </p>
      )}

      <div style={styles.container}>
        {matches.map((m, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >

            <h3 style={styles.matchTitle}>Match {index + 1}</h3>

            <p style={styles.text}>🏏 First Innings: {m.first_innings_score}</p>
            <p style={styles.text}>🏏 Second Innings: {m.second_innings_score}</p>

            <p style={styles.score}>
              📊 Score: {m.teamA_score} - {m.teamB_score}
            </p>

            {m.winner && (
              <h4 style={styles.winner}>
                🏆 Winner: {m.winner}
              </h4>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}

export default UmpireMatches;

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    fontFamily: "Poppins",
    color: "white",
    paddingBottom: "30px"
  },

  header: {
    background: "#0b3c5d",
    color: "#FBF3EC",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  },

  container: {
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(10px)",
    padding: "18px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    color: "#fff"
  },

  matchTitle: {
    color: "#FBF3EC",
    marginBottom: "10px"
  },

  text: {
    color: "#fff",
    margin: "5px 0"
  },

  score: {
    color: "#60a5fa",
    fontWeight: "bold",
    marginTop: "10px"
  },

  winner: {
    color: "gold",
    marginTop: "10px",
    textShadow: "0 0 8px gold"
  }
};
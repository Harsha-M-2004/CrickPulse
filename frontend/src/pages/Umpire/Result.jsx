import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const { winner, firstInningsScore, secondInningsScore } = location.state || {};

  return (
    <div style={styles.page}>

      {/* BACK BUTTON */}
      <div style={styles.topBar}>
        <button style={styles.backBtn} onClick={() => navigate("/home")}>
          ⬅ Home
        </button>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>

        <h1 style={styles.winner}>
          🏆 {winner} WON THE MATCH
        </h1>

        <div style={styles.scoreBox}>
          <h2 style={styles.title}>Scorecard</h2>

          <div style={styles.score}>
            <p>{firstInningsScore}</p>
            <p>{secondInningsScore}</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Result;

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b3c5d, #000000)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Poppins",
    color: "white"
  },

  topBar: {
    position: "absolute",
    top: "20px",
    right: "20px"
  },

  backBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "10px",
    background: "#FBF3EC",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    padding: "30px",
    borderRadius: "18px",
    textAlign: "center",
    width: "80%",
    maxWidth: "500px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
  },

  winner: {
    color: "gold",
    fontSize: "28px",
    marginBottom: "20px",
    textShadow: "0 0 10px gold"
  },

  scoreBox: {
    marginTop: "20px"
  },

  title: {
    color: "#FBF3EC",
    marginBottom: "10px"
  },

  score: {
    fontSize: "18px",
    lineHeight: "1.8"
  }
};
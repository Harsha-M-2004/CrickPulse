import React, { useEffect, useState } from "react";

function StartMatch() {

  const [matches, setMatches] = useState([]);
  

  useEffect(() => {
    fetch("http://localhost:5000/get_matches")
      .then(res => res.json())
      .then(data => {
        if (data.matches) {
          setMatches(data.matches);
        } else {
          setMatches([]);
        }
      })
      .catch(() => setMatches([]));
  }, []);

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🏏 Start Match</h2>
      </div>

      <div style={styles.container}>

        {matches.length === 0 ? (
          <p style={{textAlign:"center"}}>No Scheduled Matches</p>
        ) : (
          matches.map((m, index) => (
            <div 
  key={index}
  style={styles.card}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.3)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
  }}
  onClick={() => {
    localStorage.setItem("selectedMatch", JSON.stringify(m));
    window.location.href = "/toss";
  }}
>
  <h3 style={styles.title}>{m.teamA} vs {m.teamB}</h3>
  <p style={styles.ground}>📍 {m.ground}</p>
  <p style={styles.date}>📅 {m.dateTime}</p>
</div>
          ))
        )}

      </div>

    </div>
  );
}

export default StartMatch;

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
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    textAlign: "center"
  },

  container: {
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "rgba(255,255,255,0.15)",  // 🔥 transparent glass
    backdropFilter: "blur(10px)",
    padding: "18px",
    borderRadius: "15px",
    color: "#fff", // ✅ all text white
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    cursor: "pointer",

    transition: "transform 0.3s ease, box-shadow 0.3s ease"
  },

  title: {
    color: "#fff",   // ✅ white
    fontWeight: "700"
  },

  ground: {
    color: "#fff"   // ✅ white
  },

  date: {
    color: "#fff"   // ✅ white
  }
};
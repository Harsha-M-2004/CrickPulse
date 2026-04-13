import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyCricket() {

  const navigate = useNavigate();
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/get_tournaments")
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data); // ✅ DEBUG

        // ✅ FIX: handle both array and object
        if (Array.isArray(data)) {
          setTournaments(data);
        } else if (data.tournaments) {
          setTournaments(data.tournaments);
        } else {
          setTournaments([]);
        }
      })
      .catch(err => {
        console.log(err);
        setTournaments([]);
      });
  }, []);

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <span onClick={() => navigate("/home")} style={styles.back}>←</span>
        <h2>📊My Cricket</h2>
      </div>

      <div style={styles.container}>

        {tournaments.length === 0 ? (
          <p style={{textAlign:"center"}}>No tournaments found</p>
        ) : (
          tournaments.map((t, index) => (
            <div 
              key={index} 
              style={styles.card}
              onClick={() => navigate(`/tournament/${t.id}`)}
            >
              <h3>{t.name}</h3>

              {/* ✅ FIXED DATE DISPLAY */}
              <p>📅 {t.start_date} to {t.end_date}</p>

              {/* ✅ FIXED LOCATION DISPLAY */}
              <p>📍 {t.city}</p>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default MyCricket;

const styles = {

  page: {
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    minHeight: "100vh",
    fontFamily: "Poppins"
  },

  /* HEADER */
  header: {
    background: "#0b3c5d",
    color: "#FBF3EC",
    padding: "15px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
  },

  back: {
    fontSize: "20px",
    cursor: "pointer",
    color: "#FBF3EC",
    fontWeight: "bold"
  },

  container: {
    padding: "20px"
  },

  /* EMPTY STATE TEXT */
  emptyText: {
    textAlign: "center",
    color: "#0b3c5d",
    fontWeight: "600",
    marginTop: "20px"
  },

  /* CARD DESIGN (PREMIUM) */
  card: {
    background: "#f5e6cc",
    padding: "18px",
    borderRadius: "14px",
    marginBottom: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
    cursor: "pointer",
    border: "1px solid rgba(11,60,93,0.1)",
    transition: "0.3s ease"
  },

  /* TEXT INSIDE CARD */
  title: {
    color: "#0b3c5d",
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "6px"
  },

  text: {
    color: "#374151",
    fontSize: "14px",
    margin: "4px 0"
  }
};
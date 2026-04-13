import React, { useEffect, useState } from "react";

function About() {

  const [tournament, setTournament] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/get_tournaments")
      .then(res => res.json())
      .then(data => {
        console.log("API DATA:", data);

        // ✅ take first tournament (you can change later)
        if (data.tournaments && data.tournaments.length > 0) {
          setTournament(data.tournaments[0]);
        }
      })
      .catch(err => console.log(err));
  }, []);

  return (
  <div style={styles.page}>

    {/* TITLE CENTER */}
    <h2 style={styles.title}>About Tournament</h2>

    {!tournament ? (
      <p style={{ textAlign: "center", color: "#fff" }}>No tournament data</p>
    ) : (
      <div style={styles.card}>

        <p><b>Name:</b> <span style={styles.name}>{tournament.name}</span></p>
        <p><b>City:</b> <span style={styles.white}>{tournament.city}</span></p>
        <p><b>Ground:</b> <span style={styles.ground}>{tournament.ground}</span></p>
        <p><b>Organizer:</b> <span style={styles.white}>{tournament.organizer}</span></p>
        <p><b>Mobile:</b> <span style={styles.white}>{tournament.mobile}</span></p>
        <p><b>Email:</b> <span style={styles.white}>{tournament.email}</span></p>

        <p>
          <b>Start Date:</b> <span style={styles.date}>{tournament.start_date}</span>
        </p>
        <p>
          <b>End Date:</b> <span style={styles.date}>{tournament.end_date}</span>
        </p>

        <p><b>Category:</b> <span style={styles.white}>{tournament.category}</span></p>
        <p><b>Ball Type:</b> <span style={styles.white}>{tournament.ball_type}</span></p>
        <p><b>Pitch Type:</b> <span style={styles.white}>{tournament.pitch_type}</span></p>
        <p><b>Match Type:</b> <span style={styles.white}>{tournament.match_type}</span></p>

        <p>
          <b>Total Teams:</b> <span style={styles.white}>{tournament.teams}</span>
        </p>

      </div>
    )}

  </div>
);
}

export default About;
const styles = {

  page: {
    minHeight: "100vh",
    padding: "20px",
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    fontFamily: "Poppins"
  },

  title: {
    textAlign: "center",
    color: "#fff",
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "700"
  },

  card: {
    maxWidth: "500px",
    margin: "auto",
    padding: "20px",
    borderRadius: "15px",

    // 🔥 TRANSPARENT GLASS EFFECT
    background: "#d4b989",
    backdropFilter: "blur(10px)",

    color: "#fff",
    lineHeight: "1.2",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
  },

  // 🔥 VALUE COLORS (ONLY VALUES HIGHLIGHTED)

  name: {
    color: "#ca1512", // orange (IPL type highlight)
    fontWeight: "600"
  },

  date: {
    color: "#2196f3", // blue
    fontWeight: "600"
  },

  ground: {
    color: "#4caf50", // green
    fontWeight: "600"
  },

  white: {
    color: "#ffffff"
  }

};
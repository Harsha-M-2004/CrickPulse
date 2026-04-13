import React, { useEffect, useState } from "react";

function SelectPlayers() {

  const [match, setMatch] = useState(null);
  const [toss, setToss] = useState(null);

  const [battingTeam, setBattingTeam] = useState("");
  const [bowlingTeam, setBowlingTeam] = useState("");

  const [playersA, setPlayersA] = useState([]);
  const [playersB, setPlayersB] = useState([]);

  const [striker, setStriker] = useState("");
  const [nonStriker, setNonStriker] = useState("");
  const [bowler, setBowler] = useState("");

  useEffect(() => {
    const matchData = JSON.parse(localStorage.getItem("selectedMatch"));
    const tossData = JSON.parse(localStorage.getItem("tossData"));

    setMatch(matchData);
    setToss(tossData);

    // ✅ Decide batting & bowling
    if (tossData.decision === "bat") {
      setBattingTeam(tossData.tossWinner);
      setBowlingTeam(
        tossData.tossWinner === matchData.teamA
          ? matchData.teamB
          : matchData.teamA
      );
    } else {
      setBowlingTeam(tossData.tossWinner);
      setBattingTeam(
        tossData.tossWinner === matchData.teamA
          ? matchData.teamB
          : matchData.teamA
      );
    }

    // ✅ Fetch players
    fetch("http://localhost:5000/get_teams")
      .then(res => res.json())
      .then(data => {
        const teamAData = data.teams.find(t => t.team_name === matchData.teamA);
        const teamBData = data.teams.find(t => t.team_name === matchData.teamB);

        setPlayersA(teamAData?.players || []);
        setPlayersB(teamBData?.players || []);
      });

  }, []);

  if (!match || !toss) return <p>Loading...</p>;

  // ✅ Decide player lists
  const battingPlayers =
    battingTeam === match.teamA ? playersA : playersB;

  const bowlingPlayers =
    bowlingTeam === match.teamA ? playersA : playersB;

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🏏 Select Players</h2>
      </div>

      <div style={styles.container}>

        <h3>{battingTeam} Batting</h3>
        <h3>{bowlingTeam} Bowling</h3>

        {/* STRIKER */}
        <div>
          <label>Striker:</label>
          <select
  style={styles.select}
  value={striker}
  onChange={(e) => setStriker(e.target.value)}
>
            <option value="">Select</option>
            {battingPlayers
              .filter(p => p.name !== nonStriker)
              .map((p, i) => (
                <option key={i}>{p.name}</option>
            ))}
          </select>
        </div>

        {/* NON STRIKER */}
        <div>
          <label>Non-Striker:</label>
          <select
  style={styles.select}
  value={nonStriker}
  onChange={(e) => setNonStriker(e.target.value)}
>
            <option value="">Select</option>
            {battingPlayers
              .filter(p => p.name !== striker)
              .map((p, i) => (
                <option key={i}>{p.name}</option>
            ))}
          </select>
        </div>

        {/* BOWLER */}
        <div>
          <label>Bowler:</label>
          <select
  style={styles.select}
  value={bowler}
  onChange={(e) => setBowler(e.target.value)}
>
            <option value="">Select</option>
            {bowlingPlayers.map((p, i) => (
              <option key={i}>{p.name}</option>
            ))}
          </select>
        </div>

        {/* START MATCH */}
        <button
          style={styles.btn}
          onClick={() => {

            if (!striker || !nonStriker || !bowler) {
              alert("Select all players");
              return;
            }

            if (striker === nonStriker) {
              alert("Striker and Non-Striker cannot be same");
              return;
            }

            const matchStartData = {
              battingTeam,
              bowlingTeam,
              striker,
              nonStriker,
              bowler
            };

            localStorage.setItem("matchStart", JSON.stringify(matchStartData));

            window.location.href = "/scoring";
          }}
        >
          Start Match
        </button>

      </div>

    </div>
  );
}

export default SelectPlayers;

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
    padding: "20px",
    color: "#fff"
  },

  title: {
    color: "#fff",
    fontWeight: "600",
    marginBottom: "10px"
  },

  section: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },

  label: {
    color: "#FBF3EC",
    fontWeight: "500"
  },

  select: {
    width: "100%",
    padding: "10px",
    marginTop: "5px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "rgba(255,255,255,0.9)",
    color: "#000"
  },

  btn: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#0b3c5d",   // green start button
    color: "#fff",           // black text
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease"
  }
};
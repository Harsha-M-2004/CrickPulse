import React, { useState, useEffect } from "react";

// Fetch teams dynamically from backend
const fetchTeams = async () => {
  try {
    const res = await fetch("http://127.0.0.1:5000/get_teams");
    const data = await res.json();
    return Array.isArray(data.teams) ? data.teams.map(t => t.team_name) : [];
  } catch (err) {
    console.error("Error fetching teams:", err);
    return [];
  }
};

// Fetch players for a given team
const fetchPlayers = async (teamName) => {
  try {
    const res = await fetch("http://127.0.0.1:5000/get_teams");
    const data = await res.json();
    const team = Array.isArray(data.teams) ? data.teams.find(t => t.team_name === teamName) : null;
    return Array.isArray(team?.players) ? team.players : [];
  } catch (err) {
    console.error("Error fetching players:", err);
    return [];
  }
};

function Matches() {
  const [showSchedule, setShowSchedule] = useState(false);
  const [showAddRoundOptions, setShowAddRoundOptions] = useState(false);
  const [roundType, setRoundType] = useState("");
  const [matchType, setMatchType] = useState("");
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [tournamentTeams, setTournamentTeams] = useState([]);

  // Squad selection
  const [squadA, setSquadA] = useState([]);
  const [squadB, setSquadB] = useState([]);
  const [availablePlayersA, setAvailablePlayersA] = useState([]);
  const [availablePlayersB, setAvailablePlayersB] = useState([]);

  // Match details
  const [matchFormat, setMatchFormat] = useState("");
  const [numOvers, setNumOvers] = useState("");
  const [oversPerBowler, setOversPerBowler] = useState("");
  const [city, setCity] = useState("");
  const [ground, setGround] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [ballType, setBallType] = useState("");
  const [pitchType, setPitchType] = useState("");

  // Match officials
  const [umpires, setUmpires] = useState([{ name: "", mobile: "" }]);
  const [scorers, setScorers] = useState([{ name: "", mobile: "" }]);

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

  const matchFormats = ["Limited Overs", "T20", "Test Match", "Hundreds", "Box Turf", "Pair Cricket"];

  const ballOptions = ["Tennis", "Leather", "Other"];
  const pitchOptions = ["Rough Cement", "Turf", "Astro Turf", "Matting"];

  // Fetch teams on mount
  useEffect(() => {
    const getTeams = async () => {
      const teams = await fetchTeams();
      setTournamentTeams(teams);
    };
    getTeams();
  }, []);

  // Fetch players for selected teams
  useEffect(() => {
    const getPlayers = async () => {
      if (teamA) {
        const playersA = await fetchPlayers(teamA);
        setAvailablePlayersA(playersA);
        setSquadA([]);
      }
      if (teamB) {
        const playersB = await fetchPlayers(teamB);
        setAvailablePlayersB(playersB);
        setSquadB([]);
      }
    };
    getPlayers();
  }, [teamA, teamB]);

  const handleUmpireChange = (index, field, value) => {
    const newUmpires = [...umpires];
    newUmpires[index][field] = value;
    setUmpires(newUmpires);
  };

  const addUmpire = () => setUmpires([...umpires, { name: "", mobile: "" }]);
  const removeUmpire = (index) => setUmpires(umpires.filter((_, i) => i !== index));

  const handleScorerChange = (index, field, value) => {
    const newScorers = [...scorers];
    newScorers[index][field] = value;
    setScorers(newScorers);
  };

  const addScorer = () => setScorers([...scorers, { name: "", mobile: "" }]);
  const removeScorer = (index) => setScorers(scorers.filter((_, i) => i !== index));

  // Submit match to backend
  const submitMatch = async () => {
    if (!teamA || !teamB) return alert("Select both teams");
    const payload = {
      roundType,
      matchType,
      teamA,
      teamB,
      squadA,
      squadB,
      matchFormat,
      numOvers,
      oversPerBowler,
      city,
      ground,
      dateTime,
      ballType,
      pitchType,
      umpires,
      scorers,
    };
    console.log("Submitting match:", payload);
    try {
      const res = await fetch("http://127.0.0.1:5000/add_match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      alert(data.message || "Match saved successfully");
      // ✅ RESET EVERYTHING
setRoundType("");
setMatchType("");
setTeamA("");
setTeamB("");

setSquadA([]);
setSquadB([]);
setAvailablePlayersA([]);
setAvailablePlayersB([]);

setMatchFormat("");
setNumOvers("");
setOversPerBowler("");
setCity("");
setGround("");
setDateTime("");
setBallType("");
setPitchType("");

setUmpires([{ name: "", mobile: "" }]);
setScorers([{ name: "", mobile: "" }]);

setShowAddRoundOptions(false);
    } catch (err) {
      console.error("Error saving match:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Performance - Matches</h2>
      <button onClick={() => setShowSchedule(!showSchedule)}>Schedule Match</button>

      {showSchedule && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px" }}>
          <h3>Select a Round</h3>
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
                    setTeamA("");
                    setTeamB("");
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
                    setTeamA("");
                    setTeamB("");
                  }}
                />{" "}
                Knockout Matches
              </label>

              {roundType && (
                <div style={{ marginTop: "10px" }}>
                  <label>Select Match Type:</label>
                  <select
                    value={matchType}
                    onChange={(e) => {
                      setMatchType(e.target.value);
                      setTeamA("");
                      setTeamB("");
                    }}
                    required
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

              {matchType && tournamentTeams.length > 0 && (
  <div style={{ marginTop: "10px" }}>
    <label>Select Team A:</label>
    <select style={{ padding: "10px", borderRadius: "10px", marginBottom: "10px" }} value={teamA} onChange={(e) => setTeamA(e.target.value)} required>
      <option value="" disabled>-- Select Team A --</option>
      {tournamentTeams.map((team, idx) => (
        <option key={idx} value={team}>{team}</option>
      ))}
    </select>

    <span style={{ margin: "0 10px" }}>vs</span>

    <label>Select Team B:</label>
    <select style={{ padding: "10px", borderRadius: "10px" }} value={teamB} onChange={(e) => setTeamB(e.target.value)} required>
      <option value="" disabled>-- Select Team B --</option>
      {tournamentTeams.map((team, idx) => (
        <option key={idx} value={team} disabled={team === teamA}>{team}</option>
      ))}
    </select>
  </div>
)}

{teamA && teamB && (
  <div style={{ marginTop: "20px", borderTop: "1px solid #ccc", paddingTop: "20px" }}>
    <h3>Enter Match Details</h3>

    {/* 🔥 Squad Selection */}
    <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>

      {/* Team A */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <label style={{ marginBottom: "6px", fontWeight: "600" }}>
          Squad for {teamA}
        </label>

        <select
          multiple
          value={squadA}
          onChange={(e) =>
            setSquadA(Array.from(e.target.selectedOptions, (opt) => opt.value))
          }
          style={{
            width: "75%",
            height: "80px",
            borderRadius: "10px",
            padding: "5px",
            fontSize: "12px",
            border: "1px solid #ccc"
          }}
        >
          {(availablePlayersA || []).map((p, idx) => (
            <option key={idx} value={p.name}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* Team B */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <label style={{ marginBottom: "6px", fontWeight: "600" }}>
          Squad for {teamB}
        </label>

        <select
          multiple
          value={squadB}
          onChange={(e) =>
            setSquadB(Array.from(e.target.selectedOptions, (opt) => opt.value))
          }
          style={{
            width: "75%",
            height: "80px",
            borderRadius: "10px",
            padding: "5px",
            fontSize: "12px",
            border: "1px solid #ccc"
          }}
        >
          {(availablePlayersB || []).map((p, idx) => (
            <option key={idx} value={p.name}>{p.name}</option>
          ))}
        </select>
      </div>

    </div>

    {/* 🔥 Match Format */}
    <div style={{ marginBottom: "20px" }}>
      <label>Match Format:</label>
      <select style={{ width: "100%", padding: "10px", borderRadius: "10px" }} value={matchFormat} onChange={(e) => setMatchFormat(e.target.value)}>
        <option value="" disabled>-- Select Format --</option>
        {matchFormats.map((f, idx) => (
          <option key={idx} value={f}>{f}</option>
        ))}
      </select>
    </div>

    {/* 🔥 4 Fields in ONE ROW */}
    <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
      <div style={{ flex: 1 }}>
        <label>Overs:</label>
        <input style={{ width: "60%", padding: "10px", borderRadius: "10px" }} type="number" value={numOvers} onChange={(e) => setNumOvers(e.target.value)} />
      </div>

      <div style={{ flex: 1 }}>
        <label>Bowler Overs:</label>
        <input style={{ width: "60%", padding: "10px", borderRadius: "10px" }} type="number" value={oversPerBowler} onChange={(e) => setOversPerBowler(e.target.value)} />
      </div>

      <div style={{ flex: 1 }}>
        <label>City:</label>
        <input style={{ width: "60%", padding: "10px", borderRadius: "10px" }} type="text" value={city} onChange={(e) => setCity(e.target.value)} />
      </div>

      <div style={{ flex: 1 }}>
        <label>Ground:</label>
        <input style={{ width: "60%", padding: "10px", borderRadius: "10px" }} type="text" value={ground} onChange={(e) => setGround(e.target.value)} />
      </div>
    </div>

    {/* 🔥 3 Fields in ONE ROW */}
    <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
      <div style={{ flex: 1 }}>
        <label>Date & Time:</label>
        <input style={{ width: "70%", padding: "10px", borderRadius: "10px" }} type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} />
      </div>

      <div style={{ flex: 1 }}>
        <label>Ball Type:</label>
        <select style={{ width: "70%", padding: "10px", borderRadius: "10px" }} value={ballType} onChange={(e) => setBallType(e.target.value)}>
          <option value="" disabled>-- Select Ball Type --</option>
          {ballOptions.map((b, idx) => (
            <option key={idx} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div style={{ flex: 1 }}>
        <label>Pitch Type:</label>
        <select style={{ width: "70%", padding: "10px", borderRadius: "10px" }} value={pitchType} onChange={(e) => setPitchType(e.target.value)}>
          <option value="" disabled>-- Select Pitch Type --</option>
          {pitchOptions.map((p, idx) => (
            <option key={idx} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>

    {/* 🔥 Umpires & Scorers SIDE BY SIDE */}
    <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
      
      <div style={{ flex: 1 }}>
        <h4>Umpires:</h4>
        {umpires.map((u, idx) => (
          <div key={idx} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <input style={{ flex: 1, padding: "8px", borderRadius: "8px" }} placeholder="Name" value={u.name} onChange={(e) => handleUmpireChange(idx, "name", e.target.value)} />
            <input style={{ flex: 1, padding: "8px", borderRadius: "8px" }} placeholder="Mobile" value={u.mobile} onChange={(e) => handleUmpireChange(idx, "mobile", e.target.value)} />
            <button onClick={() => removeUmpire(idx)}>X</button>
          </div>
        ))}
        <button onClick={addUmpire}>Add</button>
      </div>

      <div style={{ flex: 1 }}>
        <h4>Scorers:</h4>
        {scorers.map((s, idx) => (
          <div key={idx} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <input style={{ flex: 1, padding: "8px", borderRadius: "8px" }} placeholder="Name" value={s.name} onChange={(e) => handleScorerChange(idx, "name", e.target.value)} />
            <input style={{ flex: 1, padding: "8px", borderRadius: "8px" }} placeholder="Mobile" value={s.mobile} onChange={(e) => handleScorerChange(idx, "mobile", e.target.value)} />
            <button onClick={() => removeScorer(idx)}>X</button>
          </div>
        ))}
        <button onClick={addScorer}>Add</button>
      </div>

    </div>

    {/* 🔥 CENTER SAVE BUTTON */}
    <div style={{ display: "flex", justifyContent: "center", marginTop: "25px" }}>
      <button onClick={submitMatch} style={{ padding: "12px 40px", borderRadius: "10px", background: "#0b3c5d", color: "#fff", border: "none" }}>
        Save Match
      </button>
    </div>

  </div>
)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Matches;


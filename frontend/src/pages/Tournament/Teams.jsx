import React, { useState, useEffect } from "react";

function Teams() {
  const [teamNameInput, setTeamNameInput] = useState("");
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [playerNameInput, setPlayerNameInput] = useState("");
  const [players, setPlayers] = useState([]);
  const [playerRole, setPlayerRole] = useState(""); // "C" or "WK"
  const [showRoleSelect, setShowRoleSelect] = useState(false);

  const fetchTeams = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/get_teams");
      const data = await res.json();
      setTeams(data.teams || []);
      if (selectedTeam) {
        const updatedTeam = data.teams.find(t => t.team_name === selectedTeam.team_name);
        setSelectedTeam(updatedTeam);
        setPlayers(
          updatedTeam?.players.map(p => `${p.name} ${p.role ? `(${p.role})` : ""}`) || []
        );
      }
    } catch (err) {
      console.error("Error fetching teams:", err);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const saveTeam = async () => {
    if (!teamNameInput.trim()) return alert("Enter team name");
    try {
      const res = await fetch("http://127.0.0.1:5000/add_team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ team_name: teamNameInput, captain: "" }),
      });
      const data = await res.json();
      if (data.message) {
        setTeamNameInput("");
        fetchTeams();
      }
    } catch (err) {
      console.error("Error saving team:", err);
    }
  };

  const handleTeamClick = (team) => {
    setSelectedTeam(team);
    setPlayers(team.players.map(p => `${p.name} ${p.role ? `(${p.role})` : ""}`) || []);
    setPlayerNameInput("");
    setShowRoleSelect(false);
    setPlayerRole("");
  };

  const savePlayerName = () => {
    if (!playerNameInput.trim()) return alert("Enter player name");

    // Check existing players for roles
    const existingCaptain = selectedTeam?.players?.find(p => p.role === "C");
    const existingWK = selectedTeam?.players?.find(p => p.role === "WK");

    setShowRoleSelect(true);
    setPlayerRole("");

    // Disable role if already exists
    setRoleOptions({
      canSelectCaptain: !existingCaptain,
      canSelectWK: !existingWK,
    });
  };

  const [roleOptions, setRoleOptions] = useState({
    canSelectCaptain: true,
    canSelectWK: true,
  });

  const addPlayer = async () => {
    if (!playerRole && (roleOptions.canSelectCaptain || roleOptions.canSelectWK)) {
      return alert("Select player role or leave empty for normal player");
    }
    if (!selectedTeam) return;

    const newPlayer = playerRole ? { name: playerNameInput, role: playerRole } : { name: playerNameInput };

    try {
      const res = await fetch("http://127.0.0.1:5000/add_players", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          team_name: selectedTeam.team_name,
          players: [newPlayer],
        }),
      });
      const data = await res.json();
      if (data.message) {
        setPlayerNameInput("");
        setPlayerRole("");
        setShowRoleSelect(false);
        fetchTeams();
      }
    } catch (err) {
      console.error("Error adding player:", err);
    }
  };

  const deleteTeam = async (team) => {
    if (!window.confirm(`Delete team ${team.team_name}?`)) return;
    try {
      const res = await fetch("http://127.0.0.1:5000/delete_team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ team_name: team.team_name }),
      });
      const data = await res.json();
      if (data.message) {
        setSelectedTeam(null);
        fetchTeams();
      }
    } catch (err) {
      console.error("Error deleting team:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Enter Team Name */}
      <h2>Enter Team Name</h2>
      <input
        type="text"
        value={teamNameInput}
        onChange={(e) => setTeamNameInput(e.target.value)}
        placeholder="Enter team name"
      />
      <button onClick={saveTeam} style={{ marginLeft: "10px" }}>Save Team</button>

      {/* Teams Buttons */}
      <h2 style={{ marginTop: "30px" }}>Teams</h2>
      {teams.length === 0 && <p>No teams added yet</p>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
        {teams.map((team, idx) => (
          <button
            key={idx}
            onClick={() => handleTeamClick(team)}
            style={{ padding: "10px 20px", cursor: "pointer" }}
          >
            {team.team_name}
          </button>
        ))}
      </div>

      {/* Selected Team */}
      {selectedTeam && (
        <div style={{ marginTop: "20px", borderTop: "1px solid #ccc", paddingTop: "10px" }}>
          <h3>Manage Team: {selectedTeam.team_name}</h3>

          {/* Player Name Input */}
          <div>
            <input
              type="text"
              value={playerNameInput}
              onChange={(e) => setPlayerNameInput(e.target.value)}
              placeholder="Enter player name"
            />
            <button onClick={savePlayerName} style={{ marginLeft: "10px" }}>Save</button>
          </div>

          {/* Role Selection */}
          {showRoleSelect && (
            <div style={{ marginTop: "10px" }}>
              {roleOptions.canSelectCaptain && (
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="C"
                    checked={playerRole === "C"}
                    onChange={(e) => setPlayerRole(e.target.value)}
                  /> Captain (C)
                </label>
              )}
              {roleOptions.canSelectWK && (
                <label style={{ marginLeft: "20px" }}>
                  <input
                    type="radio"
                    name="role"
                    value="WK"
                    checked={playerRole === "WK"}
                    onChange={(e) => setPlayerRole(e.target.value)}
                  /> Wicket Keeper (WK)
                </label>
              )}
              <button onClick={addPlayer} style={{ marginLeft: "20px" }}>Add Player</button>
            </div>
          )}

          {/* Players List */}
          <div style={{ marginTop: "10px" }}>
            <h4>Players:</h4>
            {players.length === 0 ? <p>No players added</p> : <ul>{players.map((p, i) => <li key={i}>{p}</li>)}</ul>}
          </div>

          <button onClick={() => deleteTeam(selectedTeam)} style={{ marginTop: "10px", color: "red" }}>
            Delete Team
          </button>
        </div>
      )}
    </div>
  );
}

export default Teams;
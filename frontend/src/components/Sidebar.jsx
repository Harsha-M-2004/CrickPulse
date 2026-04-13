import React from "react";

function Sidebar({ role, setPage, isOpen, setIsOpen }) {

  const handleClick = (pageName) => {
    setPage(pageName);
    setIsOpen(false); // close sidebar
  };

  return (
    <>
      {/* Hamburger Button */}
      <div
        style={{
          position: "fixed",
          top: "15px",
          left: "15px",
          fontSize: "28px",
          cursor: "pointer",
          zIndex: "1000"
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </div>

      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          height: "100vh",
          background: "#222",
          color: "white",
          padding: "20px",
          position: "fixed",
          left: isOpen ? "0" : "-240px",
          top: "0",
          transition: "0.3s"
        }}
      >

        <h2>CrickPulse</h2>

        <ul style={{ listStyle: "none", padding: "0" }}>

          <li
            style={{ margin: "20px 0", cursor: "pointer" }}
            onClick={() => handleClick("dashboard")}
          >
            Dashboard
          </li>

          {role === "Organizer" && (
            <>
              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("createTournament")}
              >
                Cricket Tournament
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("teams")}
              >
                Teams
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("schedule")}
              >
                Schedule Matches
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("startMatch")}
              >
                Start Match
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("scoring")}
              >
                Start Scoring
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("points")}
              >
                Points Table
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("winner")}
              >
                Tournament Winner
              </li>
            </>
          )}

          {role === "Umpire" && (
            <>
              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("startMatch")}
              >
                Start Match
              </li>

              <li
                style={{ margin: "20px 0", cursor: "pointer" }}
                onClick={() => handleClick("scoring")}
              >
                Start Scoring
              </li>
            </>
          )}

          {role === "Player" && (
            <>
              <li style={{ margin: "20px 0" }}>My Matches</li>
              <li style={{ margin: "20px 0" }}>My Cricket</li>
            </>
          )}

        </ul>

      </div>
    </>
  );
}

export default Sidebar;
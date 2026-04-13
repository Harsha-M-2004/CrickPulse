import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Scoring() {
  const navigate = useNavigate();
  const matchId = JSON.parse(localStorage.getItem("selectedMatch"))?.id;
  const [matchData, setMatchData] = useState(null);
  const [batters, setBatters] = useState({});
  const [bowlerStats, setBowlerStats] = useState({ balls: 0, runs: 0, wickets: 0 });

  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [totalOvers, setTotalOvers] = useState(0);

  const [battingPlayers, setBattingPlayers] = useState([]);
  const [bowlingPlayers, setBowlingPlayers] = useState([]);

  const [outPlayers, setOutPlayers] = useState([]);

  const [popup, setPopup] = useState(null);
  const [selectedOutType, setSelectedOutType] = useState("");
  const [customRun, setCustomRun] = useState("");

  // innings
  const [innings, setInnings] = useState(1);
  const [target, setTarget] = useState(0);
  const [matchEnded, setMatchEnded] = useState(false);
  const [winner, setWinner] = useState("");
  const [firstInningsScore, setFirstInningsScore] = useState("");
  const [secondInningsScore, setSecondInningsScore] = useState("");
  const [firstInningsBatters, setFirstInningsBatters] = useState({});
  const [firstInningsBowler, setFirstInningsBowler] = useState({});
  const [firstInningsRuns, setFirstInningsRuns] = useState(0);
  const [firstInningsWickets, setFirstInningsWickets] = useState(0);
  const [firstInningsTeamBowling, setFirstInningsTeamBowling] = useState("");
  // LOAD
  useEffect(() => {
    const m = JSON.parse(localStorage.getItem("matchStart"));
    const fullMatch = JSON.parse(localStorage.getItem("selectedMatch"));

    setMatchData(m);
    setTotalOvers(fullMatch?.numOvers || 0);

    fetch("http://localhost:5000/get_teams")
      .then(res => res.json())
      .then(data => {
        const bat = data.teams.find(t => t.team_name === m.battingTeam);
        const bowl = data.teams.find(t => t.team_name === m.bowlingTeam);

        setBattingPlayers(bat?.players || []);
        setBowlingPlayers(bowl?.players || []);
      });

    setBatters({
      [m.striker]: { runs: 0, balls: 0 },
      [m.nonStriker]: { runs: 0, balls: 0 }
    });

  }, []);

  useEffect(() => {
  if (!matchData) return;

  fetch("http://localhost:5000/get_teams")
    .then(res => res.json())
    .then(data => {

      const bat = data.teams.find(t => t.team_name === matchData.battingTeam);
      const bowl = data.teams.find(t => t.team_name === matchData.bowlingTeam);

      setBattingPlayers(bat?.players || []);
      setBowlingPlayers(bowl?.players || []);
    });

}, [matchData?.battingTeam, matchData?.bowlingTeam]);

  // OVER COMPLETE
  useEffect(() => {
  const totalBalls = totalOvers * 6;

  if (balls > 0 && balls % 6 === 0) {

    // ❌ If innings finished → do nothing
    if (balls >= totalBalls) return;

    swapStrike();
    setPopup("bowler"); // ✅ only if overs remaining
  }
}, [balls, totalOvers]);

useEffect(() => {
  if (matchEnded) {

    fetch("http://localhost:5000/save_match_result", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        match_id: JSON.parse(localStorage.getItem("selectedMatch"))?.id,

        teamA_score: firstInningsScore,
        teamB_score: secondInningsScore,
        winner: winner,

        first_innings_score: firstInningsScore,
second_innings_score: secondInningsScore,

battingData: [
  // 🔵 First innings batting
  ...Object.entries(firstInningsBatters).map(([name, data]) => ({
    match_id: matchId,
    name,
    runs: data.runs,
    balls: data.balls,
    fours: data.fours || 0,
    sixes: data.sixes || 0,
    strike_rate: 0,
    status: "not out",
    team: matchData.battingTeam
  })),

  // 🟢 Second innings batting
  ...Object.entries(batters).map(([name, data]) => ({
    match_id: matchId,
    name,
    runs: data.runs,
    balls: data.balls,
    fours: data.fours || 0,
    sixes: data.sixes || 0,
    strike_rate: 0,
    status: "not out",
    team: matchData.battingTeam
  }))
],

bowlingData: [
  // 🔵 First innings bowling
  {
    match_id: matchId,
    name: firstInningsBowler.name,
    overs: Math.floor(firstInningsBowler.balls / 6),
    maidens: 0,
    runs: firstInningsBowler.runs,
    wickets: firstInningsBowler.wickets,
    eco: 0,
    team: firstInningsTeamBowling || matchData.bowlingTeam
  },

  // 🟢 Second innings bowling
  {
    match_id: matchId,
    name: matchData.bowler,
    overs: Math.floor(bowlerStats.balls / 6),
    maidens: 0,
    runs: bowlerStats.runs,
    wickets: bowlerStats.wickets,
    eco: 0,
    team: matchData.bowlingTeam
  }
]
      })   // ✅ CLOSE JSON.stringify HERE
    })
    .then(res => res.json())
    .then(data => {
      console.log("Saved:", data);
    })
    .catch(err => {
      console.error("Error saving:", err);
    });

    navigate("/result", {
      state: {
        winner,
        firstInningsScore,
        secondInningsScore
      }
    });
  }
}, [matchEnded]);
  // MATCH LOGIC
 useEffect(() => {
  if (!matchData) return;

  const totalBalls = totalOvers * 6;

  // =====================
  // 🟢 FIRST INNINGS END
  // =====================
  if (innings === 1) {
    if (balls >= totalBalls || wickets >= battingPlayers.length - 1) {

      // 🔥 TAKE SNAPSHOT (IMPORTANT FIX)
      setFirstInningsBatters({ ...batters });
      setFirstInningsBowler({
        name: matchData.bowler,
        balls: bowlerStats.balls,
        runs: bowlerStats.runs,
        wickets: bowlerStats.wickets
      });

      setFirstInningsRuns(runs);
      setFirstInningsWickets(wickets);

      setTarget(runs + 1);

      setFirstInningsScore(
        `${matchData.battingTeam} ${runs}/${wickets}`
      );
    }
  }

  // =====================
  // 🟢 SECOND INNINGS END
  // =====================
  if (innings === 2) {

    const secondScore = `${matchData.battingTeam} ${runs}/${wickets}`;

    if (runs >= target) {
      setWinner(matchData.battingTeam);
      setSecondInningsScore(secondScore);
      setMatchEnded(true);
    }

    else if (balls >= totalBalls || wickets >= battingPlayers.length - 1) {
      setWinner(matchData.bowlingTeam);
      setSecondInningsScore(secondScore);
      setMatchEnded(true);
    }
  }

}, [balls, wickets, runs, innings]);

  if (!matchData) return <p>Loading...</p>;

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`;
  const bowlerOvers = `${Math.floor(bowlerStats.balls / 6)}.${bowlerStats.balls % 6}`;

  const swapStrike = () => {
    const temp = matchData.striker;
    matchData.striker = matchData.nonStriker;
    matchData.nonStriker = temp;
    setMatchData({ ...matchData });
  };

  // RUN
  const handleRun = (r) => {
  const totalBalls = totalOvers * 6;

  // ❌ STOP if overs completed
  if (balls >= totalBalls || matchEnded) return;

  const striker = matchData.striker;

  setRuns(prev => prev + r);
  setBalls(prev => prev + 1);

  setBatters(prev => ({
    ...prev,
    [striker]: {
      runs: (prev[striker]?.runs || 0) + r,
      balls: (prev[striker]?.balls || 0) + 1
    }
  }));

  setBowlerStats(prev => ({
    ...prev,
    balls: prev.balls + 1,
    runs: prev.runs + r
  }));

  if (r % 2 === 1) swapStrike();
};

  // WICKET
  const confirmWicket = (newPlayer) => {
  const totalBalls = totalOvers * 6;

  if (balls >= totalBalls || matchEnded) return;

  const outPlayer = matchData.striker;

  setOutPlayers(prev => [...prev, outPlayer]);

  setWickets(prev => prev + 1);
  setBalls(prev => prev + 1);

  setBowlerStats(prev => ({
    ...prev,
    balls: prev.balls + 1,
    wickets: prev.wickets + 1
  }));

  matchData.striker = newPlayer;

  setBatters(prev => ({
    ...prev,
    [newPlayer]: { runs: 0, balls: 0 }
  }));

  setMatchData({ ...matchData });
  setPopup(null);
  setSelectedOutType("");
};

  // EXTRAS
  const handleExtra = (type, r) => {
  const totalBalls = totalOvers * 6;

  if (balls >= totalBalls || matchEnded) return;

  if (type === "wd" || type === "nb") {
    const add = r + 1;
    setRuns(prev => prev + add);

    setBowlerStats(prev => ({
      ...prev,
      runs: prev.runs + add
    }));
  } else {
    setRuns(prev => prev + r);
    setBalls(prev => prev + 1);

    setBowlerStats(prev => ({
      ...prev,
      balls: prev.balls + 1
    }));
  }

  setPopup(null);
};

  // NEXT INNINGS
  const startNextInnings = () => {
  const newMatch = {
    ...matchData,
    battingTeam: matchData.bowlingTeam,
    bowlingTeam: matchData.battingTeam,
    striker: "",
    nonStriker: "",
    bowler: ""
  };

  setInnings(2);
  setRuns(0);
  setWickets(0);
  setBalls(0);
  setOutPlayers([]);
  setMatchEnded(false);

  setMatchData(newMatch);
  setBatters({});

  // ✅ IMPORTANT: delay popup so state updates first
  setTimeout(() => {
    setPopup("startPlayers");
  }, 100);
};

  const ballsLeft = totalOvers * 6 - balls;
  const runsRequired = target - runs;
 
  return (
    <div style={styles.page} onClick={() => setPopup(null)}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>{matchData.battingTeam}</h2>
        <h1>{runs}/{wickets} ({overs}/{totalOvers})</h1>

        {/* ✅ SHOW ONLY IN 2ND INNINGS */}
        {innings === 2 && !matchEnded && (
          <p>{runsRequired} runs required in {ballsLeft} balls</p>
        )}

        {/* RESULT */}
        {matchEnded && (
          <div style={{textAlign:"center", marginTop:"20px"}}>
            <h2 style={{color:"gold"}}>{winner} WON THE MATCH 🎉</h2>

            <h3>Scorecard</h3>
            <p>{firstInningsScore}</p>
            <p>{secondInningsScore}</p>
          </div>
    )}
      </div>

      {/* BATTERS */}
      <div style={styles.players}>
        <div style={{color:"gold"}}>
          {matchData.striker} {batters[matchData.striker]?.runs || 0}({batters[matchData.striker]?.balls || 0})
        </div>
        <div>
          {matchData.nonStriker} {batters[matchData.nonStriker]?.runs || 0}({batters[matchData.nonStriker]?.balls || 0})
        </div>
      </div>

      {/* BOWLER */}
      <div style={{textAlign:"center"}}>
        {matchData.bowler} ({bowlerOvers}-0-{bowlerStats.wickets}-{bowlerStats.runs})
      </div>

      {/* BUTTONS */}
      {!matchEnded && (
        <>
          <div style={styles.row}>
            {[0,1,2,3].map(r => (
              <button key={r} onClick={(e)=>{e.stopPropagation();handleRun(r)}} style={styles.btn}>{r}</button>
            ))}
          </div>

          <div style={styles.row}>
            <button onClick={(e)=>{handleRun(4)}} style={styles.btn}>4</button>
            <button onClick={(e)=>{handleRun(6)}} style={styles.btn}>6</button>
            <button onClick={(e)=>{e.stopPropagation(); setPopup("custom")}} style={styles.btn}>(5,7)</button>
            <button onClick={(e)=>{e.stopPropagation(); setPopup("out")}} style={styles.outBtn}>OUT</button>
          </div>

          <div style={styles.row}>
            <button onClick={(e)=>{e.stopPropagation(); setPopup("wd")}} style={styles.btn}>WD</button>
            <button onClick={(e)=>{e.stopPropagation(); setPopup("nb")}} style={styles.btn}>NB</button>
            <button onClick={(e)=>{e.stopPropagation(); setPopup("bye")}} style={styles.btn}>BYE</button>
            <button onClick={(e)=>{e.stopPropagation(); setPopup("lb")}} style={styles.btn}>LB</button>
          </div>
        </>
      )}

      {/* NEXT INNINGS */}
      {innings === 1 && target > 0 && (
        <button onClick={startNextInnings} style={styles.btn}>
          Start Next Innings
        </button>
      )}

      {/* ================= POPUPS ================= */}

      {/* OUT */}
      {popup === "out" && (
  <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
    <h3>Select Out Type</h3>

    {/* OUT TYPES - horizontal row */}
    <div style={styles.outRow}>
      {[
        "bowled",
        "caught",
        "caught behind",
        "caught & bowled",
        "runout",
        "lbw",
        "stumped",
        "retired hurt"
      ].map((o) => (
        <button
          key={o}
          style={styles.outTypeBtn}
          onClick={() => setSelectedOutType(o)}
        >
          {o}
        </button>
      ))}
    </div>

    {/* NEXT BATTER */}
    {selectedOutType && (
      <div style={{ marginTop: "15px" }}>
        <h4>Selected: {selectedOutType}</h4>

        <h4>Select Next Batter</h4>

        <div style={styles.nextBatterRow}>
          {battingPlayers
            .filter(
              (p) =>
                p.name !== matchData.striker &&
                p.name !== matchData.nonStriker &&
                !outPlayers.includes(p.name)
            )
            .map((p) => (
              <button
                key={p.name}
                style={styles.nextBatterBtn}
                onClick={() => {
                  confirmWicket(p.name);
                  setSelectedOutType(""); // ✅ RESET AFTER CLICK
                }}
              >
                {p.name}
              </button>
            ))}
        </div>
      </div>
    )}
  </div>
)}

      {popup === "custom" && (
  <div style={styles.popup} onClick={(e)=>e.stopPropagation()}>
    <h3>Enter Runs</h3>

    <input
      type="number"
      value={customRun}
      onChange={(e) => setCustomRun(e.target.value)}
      placeholder="Enter runs"
      style={{padding:"10px", width:"100%", marginBottom:"10px"}}
    />

    <button
      style={styles.btn}
      onClick={() => {
        const r = parseInt(customRun);
        if (!isNaN(r)) {
          handleRun(r);   // ✅ reuse existing logic
        }
        setCustomRun("");
        setPopup(null);
      }}
    >
      ADD RUNS
    </button>
  </div>
)}

{popup === "startPlayers" && (
  <div style={styles.popup} onClick={(e)=>e.stopPropagation()}>
    
    <h3>Select Opening Players</h3>

    {/* STRIKER */}
    <h4>Striker</h4>
    {battingPlayers.length === 0 ? (
      <p>Loading players...</p>
    ) : (
      battingPlayers.map(p => (
        <button
          key={p.name}
          style={styles.btn}
          onClick={() =>
            setMatchData(prev => ({ ...prev, striker: p.name }))
          }
        >
          {p.name}
        </button>
      ))
    )}

    {/* NON STRIKER */}
    {matchData.striker && (
      <>
        <h4>Non-Striker</h4>
        {battingPlayers
          .filter(p => p.name !== matchData.striker)
          .map(p => (
            <button
              key={p.name}
              style={styles.btn}
              onClick={() =>
                setMatchData(prev => ({ ...prev, nonStriker: p.name }))
              }
            >
              {p.name}
            </button>
        ))}
      </>
    )}

    {/* BOWLER */}
    {matchData.nonStriker && (
      <>
        <h4>Bowler</h4>
        {bowlingPlayers.map(p => (
          <button
            key={p.name}
            style={styles.btn}
            onClick={() => {
              setMatchData(prev => ({ ...prev, bowler: p.name }));
              setPopup(null); // ✅ CLOSE AFTER COMPLETE
            }}
          >
            {p.name}
          </button>
        ))}
      </>
    )}

  </div>
)}

      {/* EXTRAS */}
      {(popup === "wd" || popup === "nb" || popup === "bye" || popup === "lb") && (
        <div style={styles.popup} onClick={(e)=>e.stopPropagation()}>
          <h3>{popup.toUpperCase()}</h3>
          {[0,1,2,3,4,5,6].map(r => (
            <button key={r} style={styles.btn} onClick={()=>handleExtra(popup, r)}>
              {popup}+{r}
            </button>
          ))}
        </div>
      )}

      {/* BOWLER */}
      {popup === "bowler" && (
        <div style={styles.popup}>
          <h3>Select Bowler</h3>
          {bowlingPlayers.map(p => (
            <button key={p.name} style={styles.btn} onClick={()=>{
              setMatchData({...matchData, bowler:p.name});
              setPopup(null);
            }}>
              {p.name}
            </button>
          ))}
        </div>
      )}

    </div>
  );
}

export default Scoring;

const styles = {
  page: {
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    minHeight: "100vh",
    padding: "15px",
    color: "#fff",
    fontFamily: "Poppins",
    boxSizing: "border-box"
  },

  header: {
    textAlign: "center",
    padding: "15px",
    background: "#0b3c5d",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  },

  players: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    marginTop: "10px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "12px",
    backdropFilter: "blur(10px)"
  },

  row: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
    marginTop: "20px",
    marginBottom: "70px"
  },

  btn: {
    padding: "12px",
    background: "#FBF3EC",
    color: "#000",              // ✅ BLACK TEXT
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.25s ease",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    marginBottom: "10px"
  },

  outBtn: {
    padding: "12px",
    background: "#e63946",
    color: "#000",              // ✅ BLACK TEXT
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.25s ease",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  },

  outRow: {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
  marginTop: "10px"
},

outTypeBtn: {
  padding: "8px 10px",
  background: "#FBF3EC",
  color: "#000",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "12px"
},

nextBatterRow: {
  display: "flex",
  flexWrap: "wrap",
  gap: "12px",
  marginTop: "10px"
},

nextBatterBtn: {
  padding: "10px 12px",
  background: "#0b3c5d",
  color: "#FBF3EC",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
},
  popup: {
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  background: "#0b3c5d",
  padding: "20px",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "420px",
  maxHeight: "80vh",
  overflowY: "auto",
  boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  zIndex: 9999   // 🔥 IMPORTANT FIX
}
};
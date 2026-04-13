import React, { useState } from "react";

function LiveScoring() {

  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);

  const [striker, setStriker] = useState("");
  const [nonStriker, setNonStriker] = useState("");
  const [bowler, setBowler] = useState("");

  const addRun = (run) => {
    setRuns(runs + run);
    setBalls(balls + 1);
  };

  const dotBall = () => {
    setBalls(balls + 1);
  };

  const addWicket = () => {
    setWickets(wickets + 1);
    setBalls(balls + 1);
  };

  const overs = Math.floor(balls / 6);
  const remainingBalls = balls % 6;

  return (
    <div>

      <h2>Live Match Scoring</h2>

      <h3>Scoreboard</h3>

      <h1>{runs}/{wickets}</h1>
      <p>Overs: {overs}.{remainingBalls}</p>

      <hr/>

      <h3>Players</h3>

      <input
        type="text"
        placeholder="Striker"
        value={striker}
        onChange={(e)=>setStriker(e.target.value)}
      />

      <br/><br/>

      <input
        type="text"
        placeholder="Non-Striker"
        value={nonStriker}
        onChange={(e)=>setNonStriker(e.target.value)}
      />

      <br/><br/>

      <input
        type="text"
        placeholder="Bowler"
        value={bowler}
        onChange={(e)=>setBowler(e.target.value)}
      />

      <hr/>

      <h3>Scoring Buttons</h3>

      <button onClick={()=>addRun(1)}>1</button>
      <button onClick={()=>addRun(2)}>2</button>
      <button onClick={()=>addRun(3)}>3</button>
      <button onClick={()=>addRun(4)}>4</button>
      <button onClick={()=>addRun(6)}>6</button>

      <br/><br/>

      <button onClick={dotBall}>Dot Ball</button>

      <button onClick={addWicket}>
        Wicket
      </button>

      <hr/>

      <h3>Current Players</h3>

      <p>Striker: {striker}</p>
      <p>Non-Striker: {nonStriker}</p>
      <p>Bowler: {bowler}</p>

    </div>
  );
}

export default LiveScoring;
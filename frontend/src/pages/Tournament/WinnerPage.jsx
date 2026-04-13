import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";

import CreateTournament from "../Tournament/CreateTournament";
import AddTeams from "../Tournament/AddTeams";
import ScheduleMatch from "../Match/ScheduleMatch";
import StartMatch from "../Match/StartMatch";
import LiveScoring from "../Match/LiveScoring";
import PointsTable from "../Tournament/PointsTable";

function Home({ user }) {

  const [page, setPage] = useState("dashboard");

  const renderPage = () => {

    if(page === "createTournament"){
      return <CreateTournament />;
    }

    if(page === "teams"){
      return <AddTeams />;
    }

    if(page === "schedule"){
      return <ScheduleMatch />;
    }

    if(page === "startMatch"){
      return <StartMatch />;
    }

    if(page === "scoring"){
      return <LiveScoring />;
    }

    if(page === "points"){
      return <PointsTable />;
    }

    return (
      <div>
        <h1>CrickPulse Dashboard</h1>
        <h2>Welcome {user.name}</h2>
        <p>Role: {user.role}</p>
      </div>
    );
  };

  return (
    <div style={{display:"flex"}}>

      <Sidebar role={user.role} setPage={setPage} />

      <div style={{padding:"20px", width:"100%"}}>
        {renderPage()}
      </div>

    </div>
  );
}

export default Home;
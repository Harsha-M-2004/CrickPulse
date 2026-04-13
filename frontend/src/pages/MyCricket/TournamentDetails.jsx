import React, { useState } from "react";
import Matches from "./tournament/Matches";
import Teams from "./tournament/Teams";
import PointsTable from "./tournament/PointsTable";
import About from "./tournament/About";

function TournamentDetails() {

  const [activeTab, setActiveTab] = useState("matches");

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>Tournament Name</h2>
      </div>

      {/* TOP MENU */}
      <div style={styles.tabs}>
        <div onClick={() => setActiveTab("matches")}>Matches</div>
        <div onClick={() => setActiveTab("teams")}>Teams</div>
        <div onClick={() => setActiveTab("points")}>Points Table</div>
        <div onClick={() => setActiveTab("about")}>About</div>
      </div>

      {/* CONTENT */}
      <div>
        {activeTab === "matches" && <Matches />}
        {activeTab === "teams" && <Teams />}
        {activeTab === "points" && <PointsTable />}
        {activeTab === "about" && <About />}
      </div>

    </div>
  );
}

export default TournamentDetails;

const styles = {
  page: { background:"#f5f5f5", minHeight:"100vh" },

  header: {
    background:"#ec1b0c",
    color:"white",
    padding:"15px"
  },

  tabs: {
    display:"flex",
    justifyContent:"space-around",
    background:"#fff",
    padding:"10px",
    borderBottom:"2px solid #ddd"
  }
};
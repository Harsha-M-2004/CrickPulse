import React, { useState } from "react";

import Matches from "./Matches";
import Teams from "./Teams";
import PointsTable from "./PointsTable";
import About from "./About";
import ScheduledMatches from "./ScheduledMatches"; // ✅ ADDED

function TournamentDetails() {

  const [activeTab, setActiveTab] = useState("matches");

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>Tournament Details</h2>
      </div>

      {/* TOP MENU */}
      <div style={styles.tabs}>
        <div onClick={() => setActiveTab("matches")}>Matches</div>
        <div onClick={() => setActiveTab("teams")}>Teams</div>
        <div onClick={() => setActiveTab("scheduledMatches")}>Scheduled Matches</div> {/* ✅ ADDED */}
        <div onClick={() => setActiveTab("about")}>About</div>
        
      </div>

      {/* CONTENT */}
      <div>
        {activeTab === "matches" && <Matches />}
        {activeTab === "teams" && <Teams />}
        {activeTab === "scheduledMatches" && <ScheduledMatches />} {/* ✅ ADDED */}
        {activeTab === "points" && <PointsTable />}
        {activeTab === "about" && <About />}
        
      </div>

    </div>
  );
}

export default TournamentDetails;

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
    padding: "16px",
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "700",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
  },

  /* TABS CONTAINER */
  tabs: {
    display: "flex",
    justifyContent: "space-around",
    background: "#f5e6cc",
    padding: "12px 10px",
    borderRadius: "0 0 16px 16px",
    margin: "0 10px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    backdropFilter: "blur(8px)"
  },

  /* TAB ITEM (NORMAL) */
  tabItem: {
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "13px",
    color: "#0b3c5d",
    padding: "8px 12px",
    borderRadius: "20px",
    transition: "0.3s"
  },

  /* ACTIVE TAB STYLE */
  activeTab: {
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "13px",
    color: "#FBF3EC",
    padding: "8px 12px",
    borderRadius: "20px",
    background: "#0b3c5d",
    boxShadow: "0 4px 10px rgba(11,60,93,0.3)"
  }
};
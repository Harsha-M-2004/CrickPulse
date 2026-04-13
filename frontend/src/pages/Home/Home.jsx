import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userName = localStorage.getItem("userName");
  const userRole = localStorage.getItem("userRole");
  const role = (userRole || "").toLowerCase().trim();

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.menuIcon} onClick={() => setSidebarOpen(true)}>☰</div>

        <div style={styles.logoBox}>
          <img src="/logo.png" alt="logo" style={styles.logo}/>
          <span style={styles.projectName}>CRICKPULSE</span>
        </div>

        <button
          onClick={() => window.location.href = "/"}
          style={styles.backBtn}
        >
          ⬅ Back
        </button>
      </div>

      {/* SIDEBAR (UNCHANGED LOGIC) */}
      {sidebarOpen && (
        <div style={styles.sidebar}>
          <div style={styles.profile}>
            <img src="/logo.png" alt="profile" style={styles.profileImg}/>
            <h3>{userName}</h3>
            <p>{userRole}</p>
          </div>

          {role === "organizer" && (
            <>
              <div style={styles.menuItem} onClick={() => window.location.href="/create-tournament"}>🏆 Add Tournament</div>
              <div style={styles.menuItem} onClick={() => window.location.href="/my-cricket"}>📊 My Cricket</div>
            </>
          )}

          {role === "umpire" && (
            <>
              <div style={styles.menuItem} onClick={() => window.location.href="/start-match"}>▶ Start Match</div>
              <div style={styles.menuItem} onClick={() => navigate("/umpire-matches")}>🏏 Matches Umpired</div>
            </>
          )}

          {role === "player" && (
            <div style={styles.menuItem} onClick={() => navigate("/player-scorecard")}>
              📋 Scorecard
            </div>
          )}

          <div style={styles.menuItem} onClick={() => window.location.href="/contact"}>📞 Contact</div>
          <div style={styles.menuItem} onClick={() => window.location.href="/grounds"}>🏟️ Grounds</div>
          <div style={styles.menuItem} onClick={() => navigate("/health-analyzer")}>🏥 Health Analyzer</div>

          <button style={styles.closeBtn} onClick={() => setSidebarOpen(false)}>
            Close
          </button>
        </div>
      )}

      {/* HERO SECTION (IMAGE + GLASS OVERLAY) */}
<div style={styles.hero}>
  <div style={styles.heroOverlay}></div>

  <div style={styles.heroContent}>
    <h1 style={styles.heroTitle}>Welcome, {userName} 👋</h1>
    <p style={styles.heroText}>
      Command your cricket universe — manage matches, teams, and grounds in real time⚡
    </p>
  </div>
</div>
      {/* ACTION SECTION */}
      <div style={styles.content}>

        <div style={styles.actions}>
          <button style={styles.btn} onClick={() => window.location.href="/grounds"}>
            🏟️ Explore Grounds
          </button>

          <button style={styles.btnAlt} onClick={() => window.location.href="/contact"}>
            📞 Contact Us
          </button>

          <button
    style={styles.btn}
    onClick={() => navigate("/health-analyzer")}
  >
    🏥 Health Analyzer
  </button>
        </div>

        <div style={styles.banner}>
          <span style={styles.rBadge}>Ⓡ</span>
           CricPulse Elite Hub — From toss to triumph, experience cricket management like never before 
        </div>

      </div>

    </div>

  );
}

export default Home;

/* ===================== STYLES ===================== */
const styles = {

  page: {
    fontFamily: "Poppins",
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    minHeight: "100vh"
  },

  /* HEADER (MAROON THEME) */
  header: {
    background: "#0b3c5d",
    color: "#FBF3EC",
    padding: "12px 18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
  },

  menuIcon: {
    fontSize: "24px",
    cursor: "pointer",
    color: "#FBF3EC"
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  logo: {
    width: "45px",
    borderRadius: "10px"
  },

  projectName: {
    fontSize: "20px",
    fontWeight: "700",
    letterSpacing: "1px",
    color: "#FBF3EC"
  },

  backBtn: {
    padding: "6px 12px",
    background: "#FBF3EC",
    color: "#0b3c5d",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  /* SIDEBAR (UNCHANGED DARK LOOK - GOOD CONTRAST) */
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "270px",
    height: "100%",
    background: "#f5e6cc",
    color: "#222222",
    padding: "20px",
    zIndex: 1000,
    boxShadow: "5px 0 20px rgba(0,0,0,0.4)"
  },

  profile: {
    textAlign: "center",
    marginBottom: "20px"
  },

  profileImg: {
    width: "70px",
    borderRadius: "50%",
    border: "2px solid #FBF3EC"
  },

  menuItem: {
    padding: "12px",
    margin: "6px 0",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
    background: "rgba(255,255,255,0.05)"
  },

  closeBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    background: "#5A0B16",
    color: "#FBF3EC",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  /* HERO SECTION (CLEAN + PREMIUM LOOK) */
 hero: {
  position: "relative",
  height: "420px",
  margin: "20px",
  borderRadius: "18px",
  overflow: "hidden",

  /* 👇 BACKGROUND IMAGE */
  backgroundImage: "url('/background.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",

  boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
},

heroOverlay: {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.1)",
},

heroContent: {
  position: "relative",
  zIndex: 2,
  padding: "120px 40px",
  color: "#FFFFFF",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  height: "100%"
},

heroTitle: {
  fontSize: "38px",
  fontWeight: "800",
  textShadow: "0 4px 12px rgba(0,0,0,0.4)"
},

heroText: {
  fontSize: "16px",
  opacity: 0.9,
  marginTop: "10px",
  maxWidth: "500px",
  fontFamily: "'Pacifico', cursive",
  lineHeight: "1.6"
},

  heroCards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "15px"
  },

  heroCard: {
    background: "rgba(251, 243, 236, 0.15)",
    backdropFilter: "blur(10px)",
    padding: "18px",
    borderRadius: "14px",
    textAlign: "center",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
    border: "1px solid rgba(251, 243, 236, 0.3)"
  },

  actions: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "20px"
  },

  btn: {
    flex: 1,
    minWidth: "200px",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    color: "#FBF3EC",
    background: "linear-gradient(135deg, #5A0B16, #5A0B16)",
    fontWeight: "700"
  },

  btnAlt: {
    flex: 1,
    minWidth: "200px",
    padding: "14px",
    border: "2px solid #0b3c5d",
    borderRadius: "12px",
    background: "#5A0B16",
    color: "#FBF3EC",
    fontWeight: "700"
  },

  rBadge: {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "25px",
  height: "22px",
  borderRadius: "50%",
  border: "2px solid #FBF3EC",
  fontSize: "12px",
  fontWeight: "900",
  marginRight: "8px",
  color: "#000000",
  background: "rgba(255,255,255,0.15)"
},

  banner: {
    marginTop: "15px",
    padding: "16px",
    borderRadius: "14px",
    color: "#5A0B16",
    background: "linear-gradient(135deg, #f5e6cc, #fbf3ec)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "8px",
  }
};
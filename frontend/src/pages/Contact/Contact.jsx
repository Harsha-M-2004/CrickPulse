import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {

  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/get_users")
      .then(res => res.json())
      .then(data => {
        if (data.users) {
          setUsers(data.users);
        } else {
          setUsers([]);
        }
      })
      .catch(err => {
        console.log(err);
        setUsers([]);
      });
  }, []);

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <span onClick={() => navigate("/home")} style={styles.back}>←</span>
        <h2>📞 Contact Users</h2>
      </div>

      <div style={styles.container}>

        {users.length === 0 ? (
          <p style={{ textAlign: "center" }}>No users found</p>
        ) : (
          users.map((u, index) => (
            <div
  key={index}
  style={styles.card}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.3)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
  }}
>

              <h3 style={styles.name}>{u.name}</h3>

<p style={styles.mobile}>📞 {u.mobile}</p>
<p style={styles.location}>📍 {u.location}</p>
<p>⚧ {u.gender}</p>
<p style={styles.role}>👤 {u.role}</p>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Contact;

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
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  },

  back: {
    fontSize: "20px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  container: {
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },

  card: {
  background: "rgba(255,255,255,0.15)",
  backdropFilter: "blur(10px)",
  padding: "18px",
  borderRadius: "15px",
  color: "#fff",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  
  transition: "transform 0.3s ease, box-shadow 0.3s ease", // 🔥 smooth effect
  cursor: "pointer"
},

  name: {
    color: "#5a0b16", // 🔥 highlight name
    fontWeight: "700"
  },

  mobile: {
    color: "#fff" // 🔵 blue
  },

  location: {
    color: "#fff" // 🟢 green
  },

  role: {
    color: "#facc15" // 🟡 yellow
  }
};
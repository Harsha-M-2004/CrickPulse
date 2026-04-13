import React, { useState } from "react";

function Login() {

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    gender: "",
    role: ""
  });

  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const { name, mobile, location, role } = formData;

  // ✅ NAME: only alphabets + spaces
  const nameRegex = /^[A-Za-z\s]+$/;

  // ✅ MOBILE: only numbers + exactly 10 digits
  const mobileRegex = /^[0-9]{10}$/;

  // ✅ LOCATION: alphabets + spaces + commas allowed
  const locationRegex = /^[A-Za-z\s,]+$/;

  if (!nameRegex.test(name)) {
    alert("❌ Name should contain only alphabets");
    return;
  }

  if (!mobileRegex.test(mobile)) {
    alert("❌ Enter valid 10-digit mobile number");
    return;
  }

  if (!locationRegex.test(location)) {
    alert("❌ Location should contain only letters");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (data.message) {
      const normalizedRole = role.trim().toLowerCase();

      localStorage.setItem("userRole", normalizedRole);
      localStorage.setItem("userName", name);

      window.location.href = "/home";
    }

  } catch (error) {
    alert("Error connecting to server");
  }
};

  return (
    <div style={styles.page}>

      <style>
        {`
          .black-placeholder::placeholder {
            color: black !important;
            opacity: 1 !important;
          }
          .black-placeholder::-webkit-input-placeholder {
            color: black !important;
          }
          .black-placeholder:-ms-input-placeholder {
            color: black !important;
          }
        `}
      </style>

      <div style={styles.overlay}></div>

      <div style={styles.container}>

        <div style={styles.left}>
          <img src="/logo.png" alt="logo" style={styles.logo} />

          <h1 style={styles.title}>
            <span style={{color:"#ffffff"}}>Crick</span>
            <span style={{color:"#ec1b0c"}}>Pulse</span>
          </h1>

          <p style={styles.tagline}>
            Track Matches. Build Teams. Rule Cricket.
          </p>
        </div>

        <div style={styles.right}>

          {!showForm ? (
            <button style={styles.startBtn} onClick={() => setShowForm(true)}>
              🏏 Get Started
            </button>
          ) : (
            <>
              <h2 style={styles.loginTitle}>🏏 Login</h2>

              <form onSubmit={handleSubmit} style={styles.form}>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  onChange={handleChange}
                  required
                  style={styles.input}
                  className="black-placeholder"
                />

                <input
                  type="text"
                  name="mobile"
                  placeholder="Enter Mobile Number"
                  onChange={handleChange}
                  required
                  style={styles.input}
                  className="black-placeholder"
                />

                <input
                  type="text"
                  name="location"
                  placeholder="Enter Location"
                  onChange={handleChange}
                  required
                  style={styles.input}
                  className="black-placeholder"
                />

                <select name="gender" onChange={handleChange} required style={styles.input}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>

                <select name="role" onChange={handleChange} required style={styles.input}>
                  <option value="">Select Role</option>
                  <option>Player</option>
                  <option>Umpire</option>
                  <option>Organizer</option>
                </select>

                <button type="submit" style={styles.loginBtn}>
                  Login
                </button>

              </form>
            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default Login;

const styles = {

  page: {
    height: "100vh",
    backgroundImage: "url('/background.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    fontFamily: "'Poppins', sans-serif"
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    zIndex: 1
  },

  container: {
    position: "relative",
    display: "flex",
    height: "100%",
    zIndex: 2
  },

  left: {
    flex: 1,
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
  },

  logo: {
    width: "400px",
    marginBottom: "-50px"
  },

  title: {
    fontSize: "55px",
    fontWeight: "700",
    letterSpacing: "2px"
  },

  tagline: {
    marginTop: "10px",
    fontSize: "18px",
    fontFamily: "'Pacifico', cursive",
    letterSpacing: "1px"
  },

  right: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white"
  },

  loginTitle: {
    fontSize: "28px",
    marginBottom: "20px"
  },

  form: {
    width: "320px"
  },

  input: {
    width: "100%",
    padding: "14px",
    margin: "10px 0",
    borderRadius: "30px",
    border: "1px solid rgba(255,255,255,0.6)",
    outline: "none",
    color: "black",
    background: "rgba(255,255,255,0.5)"
  },

  loginBtn: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    borderRadius: "30px",
    border: "none",
    background: "#ec1b0c",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  },

  startBtn: {
    padding: "16px 40px",
    borderRadius: "40px",
    border: "none",
    background: "#ec1b0c",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(236,27,12,0.5)"
  }

};

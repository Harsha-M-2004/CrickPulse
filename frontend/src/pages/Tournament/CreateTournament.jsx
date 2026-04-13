import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateTournament() {

  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    ground: "",
    organizer: localStorage.getItem("userName") || "",
    mobile: "",
    email: "",
    startDate: "",
    endDate: "",
    category: "",
    ballType: "",
    pitchType: "",
    matchType: "",
    teams: ""
  });

  // ✅ HANDLE CHANGE + REALTIME VALIDATION
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    validateField(name, value);
  };

  const handleSelect = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  // ✅ VALIDATION LOGIC
  const validateField = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!/^[A-Za-z ]+$/.test(value)) error = "Only alphabets allowed";
    }

    if (name === "city") {
      if (!/^[A-Za-z ]+$/.test(value)) error = "City must be alphabets only";
    }

    if (name === "mobile") {
      if (!/^[0-9]{10}$/.test(value)) error = "Enter valid 10-digit number";
    }

    if (name === "email") {
      if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value)) {
        error = "Must be @gmail.com";
      }
    }

    if (name === "startDate") {
      const today = new Date().toISOString().split("T")[0];
      if (value < today) error = "Past date not allowed";
    }

    if (name === "endDate") {
      if (value < formData.startDate) error = "End date must be after start date";
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // ✅ CHECK STEP 1 VALIDATION
  const validateStep1 = () => {
  let newErrors = {};

  // NAME
  if (!formData.name || !/^[A-Za-z ]+$/.test(formData.name.trim())) {
    newErrors.name = "Enter valid tournament name";
  }

  // CITY
  if (!formData.city || !/^[A-Za-z ]+$/.test(formData.city.trim())) {
    newErrors.city = "City must be alphabets only";
  }

  // MOBILE
  if (!formData.mobile || !/^[0-9]{10}$/.test(formData.mobile)) {
    newErrors.mobile = "Enter valid 10-digit number";
  }

  // EMAIL
  if (!formData.email || !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email)) {
    newErrors.email = "Must be @gmail.com";
  }

  // DATE VALIDATION
  const today = new Date().toISOString().split("T")[0];

  if (!formData.startDate || formData.startDate < today) {
    newErrors.startDate = "Past date not allowed";
  }

  if (!formData.endDate || formData.endDate < formData.startDate) {
    newErrors.endDate = "Invalid end date";
  }

  // IMPORTANT: UPDATE ERRORS
  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

  // ✅ SUBMIT
  const handleSubmit = async () => {

  if (!validateStep1()) {
    alert("Fix errors before submitting ❌");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/add_tournament", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (res.ok) {
      alert("Tournament Created ✅");
      navigate("/mycricket");
    } else {
      alert(data.error || "Something went wrong");
    }

  } catch (err) {
    alert("Server not responding");
  }
};
  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <span onClick={() => navigate("/home")} style={styles.back}>←</span>
        <h2>Add a tournament / series</h2>
        <span onClick={handleSubmit} style={styles.save}>✔</span>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div style={styles.form}>

          <input
            name="name"
            placeholder="Tournament name"
            onChange={handleChange}
            style={{
              ...styles.input,
              border: errors.name ? "2px solid red" : styles.input.border,
              boxShadow: errors.name ? "0 0 8px red" : styles.input.boxShadow
            }}
          />
          {errors.name && <p style={styles.error}>{errors.name}</p>}

          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
            style={{
              ...styles.input,
              border: errors.city ? "2px solid red" : styles.input.border,
              boxShadow: errors.city ? "0 0 8px red" : styles.input.boxShadow
            }}
          />
          {errors.city && <p style={styles.error}>{errors.city}</p>}

          <input
            name="ground"
            placeholder="Ground"
            onChange={handleChange}
            style={styles.input}
          />

          <input name="organizer" value={formData.organizer} readOnly style={styles.input} />

          <input
            name="mobile"
            placeholder="Organizer number"
            onChange={handleChange}
            style={{
              ...styles.input,
              border: errors.mobile ? "2px solid red" : styles.input.border,
              boxShadow: errors.mobile ? "0 0 8px red" : styles.input.boxShadow
            }}
          />
          {errors.mobile && <p style={styles.error}>{errors.mobile}</p>}

          <input
            name="email"
            placeholder="Organizer email"
            onChange={handleChange}
            style={{
              ...styles.input,
              border: errors.email ? "2px solid red" : styles.input.border,
              boxShadow: errors.email ? "0 0 8px red" : styles.input.boxShadow
            }}
          />
          {errors.email && <p style={styles.error}>{errors.email}</p>}

          <p style={styles.label}>Tournament dates</p>

          <div style={styles.row}>
            <div style={{ flex: 1 }}>
              <input
                type="date"
                name="startDate"
                onChange={handleChange}
                style={{
                  ...styles.date,
                  border: errors.startDate ? "2px solid red" : styles.date.border
                }}
              />
              {errors.startDate && <p style={styles.error}>{errors.startDate}</p>}
            </div>

            <div style={{ flex: 1 }}>
              <input
                type="date"
                name="endDate"
                onChange={handleChange}
                style={{
                  ...styles.date,
                  border: errors.endDate ? "2px solid red" : styles.date.border
                }}
              />
              {errors.endDate && <p style={styles.error}>{errors.endDate}</p>}
            </div>
          </div>
          
          <p style={styles.label}>Tournament category</p>
<div style={styles.chips}>
  {["OPEN","CORPORATE","COMMUNITY","SCHOOL","OTHER"].map(item => (
    <button
      key={item}
      type="button"
      style={formData.category === item ? styles.activeChip : styles.chip}
      onClick={() => handleSelect("category", item)}
    >
      {item}
    </button>
  ))}
</div>

{/* BALL TYPE */}
<p style={styles.label}>Select ball type</p>
<div style={styles.ballContainer}>

  <div onClick={() => handleSelect("ballType", "Tennis")} style={styles.ballItem}>
    <div style={{
      ...styles.ballCircle,
      border: formData.ballType === "Tennis" ? "3px solid #4caf50" : "2px solid #ccc"
    }}>
      <img src="/tennis.png" alt="tennis" style={styles.ballImg}/>
    </div>
    <p>Tennis</p>
  </div>

  <div onClick={() => handleSelect("ballType", "Leather")} style={styles.ballItem}>
    <div style={{
      ...styles.ballCircle,
      border: formData.ballType === "Leather" ? "3px solid #ec1b0c" : "2px solid #ccc"
    }}>
      <img src="/leather.png" alt="leather" style={styles.ballImg}/>
    </div>
    <p>Leather</p>
  </div>

  <div onClick={() => handleSelect("ballType", "Other")} style={styles.ballItem}>
    <div style={{
      ...styles.ballCircle,
      border: formData.ballType === "Other" ? "3px solid #ff9800" : "2px solid #ccc"
    }}>
      <img src="/other.png" alt="other" style={styles.ballImg}/>
    </div>
    <p>Other</p>
  </div>

</div>

<p style={styles.label}>Pitch type</p>
<div style={styles.chips}>
  {["ROUGH","CEMENT","TURF","ASTROTURF","MATTING"].map(item => (
    <button
      key={item}
      type="button"
      style={formData.pitchType === item ? styles.activeChip : styles.chip}
      onClick={() => handleSelect("pitchType", item)}
    >
      {item}
    </button>
  ))}
</div>

<p style={styles.label}>Match type</p>
<div style={styles.chips}>
  {["Limited Overs","Box Cricket","Test Match"].map(item => (
    <button
      key={item}
      type="button"
      style={formData.matchType === item ? styles.activeChip : styles.chip}
      onClick={() => handleSelect("matchType", item)}
    >
      {item}
    </button>
  ))}
</div>

{/* ✅ NEXT BUTTON FIXED */} <button style={styles.nextBtn} onClick={() => {
  if (validateStep1()) {
    setStep(2);
  } else {
    alert("Fix errors before proceeding ❌");
  }
}}> Next → </button> </div> )} {/* STEP 2 */} {step === 2 && ( <div style={styles.form}> <h2 style={{textAlign:"center"}}>Enter Number of Teams</h2> <input type="number" name="teams" placeholder="Enter number of teams" onChange={handleChange} style={styles.input} /> <button style={styles.nextBtn} onClick={handleSubmit}> Create Tournament </button> </div> )} </div> ); } export default CreateTournament;
const styles = {

  page: {
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)",
    minHeight: "100vh",
    fontFamily: "Poppins"
  },

  /* HEADER (MATCH HOME THEME) */
  header: {
    background: "#0b3c5d",
    color: "#FBF3EC",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
  },

  back: {
    fontSize: "20px",
    cursor: "pointer",
    color: "#FBF3EC",
    fontWeight: "bold"
  },

  save: {
    fontSize: "20px",
    cursor: "pointer",
    color: "#FBF3EC",
    fontWeight: "bold"
  },

  form: {
    padding: "20px"
  },

  input: {
    width: "100%",
    padding: "14px",
    margin: "10px 0",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.7)",
    outline: "none",
    color: "#111827",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  },

  row: {
    display: "flex",
    gap: "10px"
  },

  date: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.7)",
    outline: "none"
  },

  label: {
    marginTop: "20px",
    fontWeight: "700",
    color: "#0b3c5d"
  },

  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "10px"
  },

  chip: {
    padding: "8px 15px",
    borderRadius: "20px",
    border: "1px solid #0b3c5d",
    background: "#FBF3EC",
    cursor: "pointer",
    color: "#0b3c5d",
    fontWeight: "600"
  },

  activeChip: {
    padding: "8px 15px",
    borderRadius: "20px",
    border: "none",
    background: "#0b3c5d",
    color: "#FBF3EC",
    cursor: "pointer",
    fontWeight: "700",
    boxShadow: "0 4px 12px rgba(11,60,93,0.3)"
  },

  ballContainer: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "15px"
  },

  ballItem: {
    textAlign: "center",
    cursor: "pointer",
    color: "#0b3c5d",
    fontWeight: "600"
  },

  ballCircle: {
    width: "75px",
    height: "75px",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "rgba(255,255,255,0.8)",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
  },

  ballImg: {
    width: "42px",
    height: "42px"
  },

  nextBtn: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    background: "linear-gradient(135deg, #0b3c5d, #00509d)",
    color: "#FBF3EC",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "700",
    boxShadow: "0 6px 18px rgba(11, 60, 93, 0.3)"
  }
};






























import React, { useState } from "react";
import { analyzeInjury } from "../../utils/injuryAnalyzer";
import { generateReport } from "../../utils/reportGenerator";

function HealthAnalyzer() {
  const [symptoms, setSymptoms] = useState("");
  const [report, setReport] = useState(null);

  // STEP 1: Analyze
  const handleAnalyze = () => {
    const result = analyzeInjury(symptoms);
    setReport(result);
  };

  // STEP 2: Generate Report (DOWNLOAD ONLY)
  const handleDownload = () => {
    if (!report) return;
    generateReport(report, symptoms);
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🏥 Health Analyzer AI</h2>
        <p>Cricket Athlete Injury Detection System</p>
      </div>

      {/* INPUT */}
      <div style={styles.card}>
        <textarea
          placeholder="Enter symptoms (knee pain, shoulder strain, dizziness...)"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          style={styles.textarea}
        />

        <button style={styles.btn} onClick={handleAnalyze}>
          Analyze Symptoms
        </button>
      </div>

      {/* RESULT SAFE CHECK */}
      {report && (
        <div style={styles.resultCard}>

          {/* NOT FOUND */}
          {!report.found ? (
            <h3 style={{ color: "orange" }}>{report.message}</h3>
          ) : (
            <>
              <h2 style={{ color: "#0b3c5d" }}>
                🩺 {report.injury}
              </h2>

              <p><b>Severity:</b> {report.severity}</p>
              <p><b>Advice:</b> {report.advice}</p>
              <p><b>Accuracy:</b> {report.accuracy}%</p>

              {/* MEDICINES */}
              {report.medicines?.length > 0 && (
                <>
                  <p><b>💊 Medicines:</b></p>
                  <ul>
                    {report.medicines.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </>
              )}

              {report.hospitals?.length > 0 && (
  <>
    <h3>🏥 Recommended Hospitals</h3>

    {report.hospitals.slice(0, 3).map((h, i) => (
      <div key={i} style={styles.hospitalCard}>
        <p><b>{h.name}</b></p>
        <p>📍 {h.location}</p>
        <p>📞 {h.phone}</p>
      </div>
    ))}
  </>
)}

              {/* FIRST AID */}
              {report.firstAid && (
                <p><b>🩹 First Aid:</b> {report.firstAid}</p>
              )}

              {/* DOWNLOAD BUTTON */}
              <button style={styles.reportBtn} onClick={handleDownload}>
                ⬇ Download Medical Report
              </button>
            </>
          )}
        </div>
      )}

    </div>
  );
}

export default HealthAnalyzer;

const styles = {
  page: {
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Poppins",
    background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)"
  },

  header: {
    textAlign: "center",
    color: "white",
    background: "#0b3c5d",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
  },

  card: {
    marginTop: "15px",
    background: "rgba(255,255,255,0.12)",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)"
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "12px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px"
  },

  btn: {
    marginTop: "10px",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#0b3c5d",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold"
  },

  resultCard: {
    marginTop: "20px",
    background: "rgba(255,255,255,0.12)",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)"
  },

  reportBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#0b3c5d",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  }
};
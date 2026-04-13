import { jsPDF } from "jspdf";
import { hospitals } from "./hospitalData";

export function generateReport(data, symptoms) {

  const matchedHospitals = hospitals
    .filter(h =>
      h.specialties.some(s =>
        (data.injury || "").toLowerCase().includes(s) ||
        (symptoms || "").toLowerCase().includes(s)
      )
    )
    .slice(0, 3);

  const doc = new jsPDF();
  let y = 15;

  // 📅 CURRENT DATE
  const today = new Date().toLocaleDateString();

  // 🖼️ LOGO (place logo.png inside public folder)
  try {
   const img = new Image();
img.src = "/logo.png";

img.onload = () => {
  doc.addImage(img, "PNG", 10, 10, 20, 20);
};
  } catch (e) {
    // ignore if image not found
  }

  // 🔷 HEADER
  doc.setFontSize(16);
  doc.setTextColor(11, 60, 93); // #0b3c5d
  doc.text("CRICKPULSE AI HEALTH REPORT", 105, 20, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Date: ${today}`, 160, 30);

  y = 40;

  const addLabel = (label) => {
    doc.setFont(undefined, "bold");
    doc.setTextColor(0, 0, 0);
    doc.text(label, 10, y);
    y += 7;
  };

  const addValue = (value, color = [0, 0, 0]) => {
    doc.setFont(undefined, "normal");
    doc.setTextColor(...color);
    doc.text(String(value), 10, y);
    y += 8;
  };

  // =========================
  // 📄 REPORT CONTENT
  // =========================

  addLabel("SYMPTOMS:");
  addValue(symptoms || "N/A");

  addLabel("DIAGNOSIS:");
  addValue(data.injury || "Unknown", [200, 0, 0]); // 🔴 RED highlight

  addLabel("SEVERITY:");
  addValue(data.severity || "N/A");

  addLabel("ACCURACY:");
  addValue((data.accuracy || data.matchScore || 0) + "%");
  
  addLabel("MEDICINES:");
  addValue((data.medicines || []).join(", ") || "Consult doctor", [0, 102, 204]); // 🔵 BLUE

  addLabel("FIRST AID:");
  addValue(data.firstAid || "Rest and hydration");

  addLabel("RECOVERY:");
  addValue(data.recovery || "Depends on severity");

  y += 5;

  // =========================
  // 🏥 HOSPITALS
  // =========================

  addLabel("TOP 3 RECOMMENDED HOSPITALS:");

  if (matchedHospitals.length === 0) {
    addValue("No matching hospitals found");
  } else {
    matchedHospitals.forEach(h => {
      doc.setFont(undefined, "bold");
      doc.text(h.name, 10, y);
      y += 6;

      doc.setFont(undefined, "normal");
      doc.text(`Location: ${h.location}`, 10, y);
      y += 6;

      doc.text(`Phone: ${h.phone}`, 10, y);
      y += 6;

      doc.text(`Specialties: ${h.specialties.join(", ")}`, 10, y);
      y += 10;
    });
  }

  // =========================
  // ⚠️ DISCLAIMER
  // =========================

  doc.setTextColor(200, 0, 0);
  doc.setFont(undefined, "bold");
  doc.text("MEDICAL DISCLAIMER", 10, y);
  y += 6;

  doc.setFont(undefined, "normal");
  doc.setTextColor(0, 0, 0);

  const disclaimer = [
    "This report is generated using an AI-based symptom analysis system.",
    "It is NOT a substitute for professional medical diagnosis or treatment.",
    "",
    "Always consult a certified doctor before taking medication.",
    "In case of severe pain, injury, or emergency, visit nearest hospital immediately.",
    "This system may not be 100% accurate."
  ];

  disclaimer.forEach(line => {
    doc.text(line, 10, y);
    y += 6;
  });

  // =========================
  // 📥 DOWNLOAD
  // =========================

  doc.save(`crickpulse_report_${Date.now()}.pdf`);
}
export function analyzeInjury(text) {
  const input = text.toLowerCase();

  // =========================
  // 🦴 LOWER BODY INJURIES
  // =========================
  if (input.match(/knee|acl|mcl|ligament|meniscus|jump knee/i)) {
    return {
      found: true,
      injury: "Knee Ligament Injury (ACL / MCL / Meniscus Tear)",
      severity: "High",
      advice: "Stop activity immediately, ice pack, compression bandage, orthopedic consultation required",
      medicines: ["Ibuprofen", "Diclofenac gel", "Paracetamol"],
      firstAid: "RICE method (Rest, Ice, Compression, Elevation)",
      accuracy: 95
    };
  }

  if (input.match(/ankle|sprain|twist|foot injury/i)) {
    return {
      found: true,
      injury: "Ankle Sprain / Twist Injury",
      severity: "Medium",
      advice: "Avoid walking, use support bandage, physiotherapy recommended",
      medicines: ["Ibuprofen", "Pain relief spray"],
      firstAid: "RICE method + ankle support",
      accuracy: 90
    };
  }

  if (input.match(/hamstring|thigh pull|leg strain/i)) {
    return {
      found: true,
      injury: "Hamstring / Thigh Muscle Strain",
      severity: "Medium",
      advice: "Rest 3–7 days, avoid sprinting, gentle stretching later",
      medicines: ["Muscle relaxant gel", "Paracetamol"],
      firstAid: "Ice pack + rest",
      accuracy: 88
    };
  }

  // =========================
  // 💪 UPPER BODY INJURIES
  // =========================
  if (input.match(/shoulder|rotator cuff|arm pain/i)) {
    return {
      found: true,
      injury: "Shoulder Strain / Rotator Cuff Injury",
      severity: "Medium",
      advice: "Avoid bowling/throwing, physiotherapy required",
      medicines: ["Diclofenac gel", "Ibuprofen"],
      firstAid: "Ice pack + arm rest",
      accuracy: 85
    };
  }

  if (input.match(/elbow|tennis elbow|throwing pain/i)) {
    return {
      found: true,
      injury: "Elbow Overuse Injury (Tennis Elbow)",
      severity: "Medium",
      advice: "Rest arm, avoid repeated throwing",
      medicines: ["Pain relief gel", "Ibuprofen"],
      firstAid: "Ice + band support",
      accuracy: 84
    };
  }

  // =========================
  // 🧠 HEAD / EMERGENCY
  // =========================
  if (input.match(/head|dizzy|concussion|hit head|blackout/i)) {
    return {
      found: true,
      injury: "Head Injury / Concussion Risk",
      severity: "Critical",
      advice: "STOP activity immediately and go to hospital",
      medicines: ["DO NOT self-medicate"],
      firstAid: "Keep patient still, avoid movement, call emergency help",
      accuracy: 98
    };
  }

  // =========================
  // 💓 CRAMPS / MUSCLE
  // =========================
  if (input.match(/cramp|muscle pain|fatigue|tight muscle/i)) {
    return {
      found: true,
      injury: "Muscle Cramp / Fatigue",
      severity: "Low",
      advice: "Hydration + electrolytes + rest",
      medicines: ["ORS", "Magnesium tablets"],
      firstAid: "Stretching + hydration",
      accuracy: 80
    };
  }

  // =========================
  // 🫁 CHEST / BREATHING
  // =========================
  if (input.match(/chest pain|breath|breathing issue/i)) {
    return {
      found: true,
      injury: "Breathing / Chest Stress Issue",
      severity: "High",
      advice: "Stop activity and check heart/lung condition immediately",
      medicines: ["DO NOT self-medicate"],
      firstAid: "Rest upright position, seek medical help",
      accuracy: 93
    };
  }

  // =========================
  // DEFAULT
  // =========================
  return {
    found: false,
    message: "No exact match found. Please consult medical professional.",
    accuracy: 0,
    medicines: [],
    firstAid: ""
  };
}
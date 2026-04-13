const injuryDatabase = [
  // =========================
  // 🦵 LOWER BODY INJURIES
  // =========================

  {
    id: 1,
    name: "Knee Sprain",
    severity: "Medium",
    keywords: ["knee pain", "knee twist", "knee injury", "pain while running", "knee swelling"],
    symptoms: ["pain", "swelling", "difficulty walking"],
    advice: "Apply ice, rest, avoid running, use knee support",
  },

  {
    id: 2,
    name: "ACL Injury",
    severity: "High",
    keywords: ["knee pop", "ligament tear", "cannot walk", "severe knee pain"],
    symptoms: ["instability", "swelling", "severe pain"],
    advice: "Immediate hospital visit required, MRI needed",
  },

  {
    id: 3,
    name: "Ankle Sprain",
    severity: "Medium",
    keywords: ["ankle twist", "foot pain", "fall while running", "ankle swelling"],
    symptoms: ["swelling", "pain", "difficulty standing"],
    advice: "Rest, ice, compression bandage",
  },

  {
    id: 4,
    name: "Hamstring Strain",
    severity: "Medium",
    keywords: ["back thigh pain", "hamstring pull", "running pain", "muscle tightness"],
    symptoms: ["pain", "stiffness", "difficulty sprinting"],
    advice: "Stretching, rest, physiotherapy",
  },

  {
    id: 5,
    name: "Calf Muscle Cramp",
    severity: "Low",
    keywords: ["leg cramp", "calf pain", "muscle tight", "sudden pain"],
    symptoms: ["tightness", "sharp pain"],
    advice: "Hydration, massage, stretching",
  },

  // =========================
  // 🏏 UPPER BODY INJURIES
  // =========================

  {
    id: 6,
    name: "Shoulder Strain",
    severity: "Medium",
    keywords: ["shoulder pain", "throwing pain", "bowling pain", "arm pain"],
    symptoms: ["pain", "limited movement"],
    advice: "Rest, ice pack, avoid bowling",
  },

  {
    id: 7,
    name: "Rotator Cuff Injury",
    severity: "High",
    keywords: ["shoulder tear", "cannot lift arm", "severe shoulder pain"],
    symptoms: ["weakness", "pain", "restricted movement"],
    advice: "Physiotherapy required, possible MRI",
  },

  {
    id: 8,
    name: "Elbow Pain (Tennis Elbow)",
    severity: "Medium",
    keywords: ["elbow pain", "bowling arm pain", "forearm pain"],
    symptoms: ["pain", "stiffness"],
    advice: "Rest and avoid repetitive bowling",
  },

  // =========================
  // 🧠 HEAD / NECK INJURIES
  // =========================

  {
    id: 9,
    name: "Head Injury",
    severity: "High",
    keywords: ["head hit", "ball hit head", "dizziness", "loss of consciousness"],
    symptoms: ["headache", "vomiting", "confusion"],
    advice: "Immediate hospital visit required",
  },

  {
    id: 10,
    name: "Concussion",
    severity: "High",
    keywords: ["dizzy", "blurred vision", "head spin", "confused"],
    symptoms: ["confusion", "headache", "memory loss"],
    advice: "Stop playing immediately, medical evaluation required",
  },

  {
    id: 11,
    name: "Neck Strain",
    severity: "Medium",
    keywords: ["neck pain", "stiff neck", "turning pain"],
    symptoms: ["stiffness", "pain"],
    advice: "Rest and gentle stretching",
  },

  // =========================
  // 💧 GENERAL CRICKET ISSUES
  // =========================

  {
    id: 12,
    name: "Dehydration",
    severity: "Medium",
    keywords: ["dizziness", "tired", "weak", "no energy", "cramps due to heat"],
    symptoms: ["fatigue", "dry mouth", "headache"],
    advice: "Drink electrolytes, rest in shade",
  },

  {
    id: 13,
    name: "Heat Exhaustion",
    severity: "High",
    keywords: ["heat stroke", "fever during match", "collapse", "hot weather sickness"],
    symptoms: ["sweating", "weakness", "dizziness"],
    advice: "Move to shade immediately, medical attention needed",
  },

  {
    id: 14,
    name: "Muscle Fatigue",
    severity: "Low",
    keywords: ["tired legs", "no strength", "exhausted", "body pain"],
    symptoms: ["weakness", "fatigue"],
    advice: "Rest and hydration",
  },

  {
    id: 15,
    name: "Back Pain",
    severity: "Medium",
    keywords: ["lower back pain", "bowling back pain", "spine pain"],
    symptoms: ["pain", "stiffness"],
    advice: "Rest and physiotherapy",
  },

  // =========================
  // 🩸 INJURY FROM FALL / IMPACT
  // =========================

  {
    id: 16,
    name: "Bruise",
    severity: "Low",
    keywords: ["hit by ball", "blue mark", "body hit", "pain after impact"],
    symptoms: ["swelling", "discoloration"],
    advice: "Ice pack and rest",
  },

  {
    id: 17,
    name: "Fracture Suspected",
    severity: "High",
    keywords: ["bone pain", "cannot move limb", "severe pain after fall"],
    symptoms: ["deformity", "swelling", "extreme pain"],
    advice: "Emergency hospital visit required",
  },

  // =========================
  // 🫁 BREATHING / GENERAL HEALTH
  // =========================

  {
    id: 18,
    name: "Breathing Difficulty",
    severity: "High",
    keywords: ["breathless", "chest tight", "cannot breathe properly"],
    symptoms: ["shortness of breath"],
    advice: "Immediate medical attention required",
  },

  {
    id: 19,
    name: "Stomach Cramps",
    severity: "Low",
    keywords: ["stomach pain", "cramps in stomach", "gas pain"],
    symptoms: ["pain", "discomfort"],
    advice: "Rest and hydration",
  },

  {
    id: 20,
    name: "General Weakness",
    severity: "Low",
    keywords: ["feeling weak", "no strength", "low energy"],
    symptoms: ["fatigue"],
    advice: "Eat nutritious food and rest",
  },

  {
  id: 21,
  name: "Lower Back Strain (Lumbar Injury)",
  severity: "High",
  keywords: [
    "back pain",
    "lower back pain",
    "severe back pain",
    "stiff back",
    "lumbar pain",
    "spine pain",
    "cannot bend back",
    "back injury while bowling"
  ],
  symptoms: [
    "pain",
    "stiffness",
    "restricted movement",
    "muscle tightness"
  ],
  advice: "Immediate rest required. Avoid bowling, lifting, or twisting. Apply ice for first 24 hours. Physiotherapy recommended if pain persists.",
  medicines: [
    "Ibuprofen",
    "Diclofenac gel",
    "Muscle relaxant (doctor prescribed)"
  ],
  firstAid: "Lie flat with knees bent. Apply ice pack for 15–20 minutes. Avoid movement.",
  recovery: "5–21 days (depends on severity)"
}
];

export default injuryDatabase;
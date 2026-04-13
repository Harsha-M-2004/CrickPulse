import { useState, useMemo } from "react";
import chinnaswamy from "../Grounds/chinnaswamy.jpg";
import wankhede from "../Grounds/wankhede.jpg";
import edengarden from "../Grounds/edengarden.jpg";
import arunjaitley from "../Grounds/arunjaitley.jpg";
import chidambaram from "../Grounds/chidambaram.jpg";
import rajivgandhi from "../Grounds/rajivgandhi.jpg";
import sardar from "../Grounds/sardar.jpg";
import greenpark from "../Grounds/greenpark.jpg";
import jsca from "../Grounds/jsca.jpg";
import barabati from "../Grounds/barabati.jpg";
import holkar from "../Grounds/holkar.jpg";
import mohali from "../Grounds/mohali.jpg";
import club from "../Grounds/club.jpg";
import vidarbha from "../Grounds/vidarbha.jpg";
import sms from "../Grounds/sms.jpg";
import kiit from "../Grounds/kiit.jpg";
import nationalcricket from "../Grounds/nationalcricket.jpg";
import cricketarena from "../Grounds/cricketarena.jpg";
import kempegowda from "../Grounds/kempegowda.jpg";
import msd from "../Grounds/msd.jpg";


const GROUNDS = [
  { id: 1, name: "M. Chinnaswamy Stadium", city: "Bengaluru", owner: "KSCA", phone: "+91 80 2228 6000", location: "MG Road, Bengaluru, KA 560001", open: "06:00", close: "22:00", type: "International", capacity: "38,000", pitches: 3, color: "#e1f5ee", accent: "#1D9E75", image: chinnaswamy },
  { id: 2, name: "Wankhede Stadium", city: "Mumbai", owner: "MCA Board", phone: "+91 22 2281 9910", location: "D Road, Churchgate, Mumbai, MH 400020", open: "07:00", close: "21:00", type: "International", capacity: "33,000", pitches: 4, color: "#e6f1fb", accent: "#185FA5", image: wankhede },
  { id: 3, name: "Eden Gardens", city: "Kolkata", owner: "CAB", phone: "+91 33 2248 4141", location: "BBD Bagh, Kolkata, WB 700001", open: "07:00", close: "21:00", type: "International", capacity: "66,000", pitches: 5, color: "#faeeda", accent: "#BA7517", image: edengarden },
  { id: 4, name: "Arun Jaitley Stadium", city: "New Delhi", owner: "DDCA", phone: "+91 11 2336 7300", location: "AJL Marg, Connaught Place, Delhi 110001", open: "06:30", close: "21:30", type: "International", capacity: "41,842", pitches: 4, color: "#fbeaf0", accent: "#993556", image: arunjaitley },
  { id: 5, name: "MA Chidambaram Stadium", city: "Chennai", owner: "TNCA", phone: "+91 44 2536 2000", location: "Victoria Hostel Rd, Chepauk, Chennai", open: "07:00", close: "22:00", type: "International", capacity: "50,000", pitches: 4, color: "#eaf3de", accent: "#3B6D11", image: chidambaram },
  { id: 6, name: "Rajiv Gandhi Cricket Ground", city: "Hyderabad", owner: "HCA", phone: "+91 40 2339 1111", location: "Uppal, Hyderabad, TS 500039", open: "07:00", close: "21:00", type: "International", capacity: "55,000", pitches: 3, color: "#faece7", accent: "#993C1D", image: rajivgandhi },
  { id: 7, name: "Green Park Stadium", city: "Kanpur", owner: "UPCAA", phone: "+91 512 255 0101", location: "Moti Jheel Colony, Kanpur, UP", open: "06:00", close: "20:00", type: "Outdoor", capacity: "32,000", pitches: 2, color: "#e1f5ee", accent: "#0F6E56", image: greenpark },
  { id: 8, name: "JSCA International Stadium", city: "Ranchi", owner: "JSCA", phone: "+91 651 241 0056", location: "JSCA Complex, Ranchi, JH 834004", open: "07:30", close: "20:30", type: "International", capacity: "39,786", pitches: 3, color: "#e6f1fb", accent: "#185FA5", image: jsca },
  { id: 9, name: "Sardar Patel Stadium", city: "Ahmedabad", owner: "GCA", phone: "+91 79 2630 7777", location: "Motera, Ahmedabad, GJ 380005", open: "07:00", close: "22:00", type: "International", capacity: "1,32,000", pitches: 6, color: "#faeeda", accent: "#BA7517", image: sardar },
  { id: 10, name: "Barabati Stadium", city: "Cuttack", owner: "OCA", phone: "+91 671 230 0123", location: "Madhupatna, Cuttack, OD 753010", open: "06:30", close: "20:30", type: "Outdoor", capacity: "45,000", pitches: 3, color: "#fbeaf0", accent: "#993556", image: barabati },
  { id: 11, name: "Holkar Cricket Stadium", city: "Indore", owner: "MPCA", phone: "+91 731 252 0001", location: "Holkar Cricket Ground, Indore, MP", open: "07:00", close: "21:00", type: "International", capacity: "30,000", pitches: 3, color: "#eaf3de", accent: "#3B6D11", image: holkar },
  { id: 12, name: "Punjab Cricket Association Stadium", city: "Mohali", owner: "PCA", phone: "+91 172 257 4400", location: "Industrial Area Phase 8, Mohali, PB", open: "07:00", close: "21:00", type: "International", capacity: "26,000", pitches: 4, color: "#faece7", accent: "#993C1D", image: mohali },
  { id: 13, name: "Cricket Club of India", city: "Mumbai", owner: "CCI Trust", phone: "+91 22 2283 1010", location: "Dinshaw Wacha Rd, Churchgate, Mumbai", open: "06:00", close: "22:00", type: "Academy", capacity: "4,500", pitches: 2, color: "#e6f1fb", accent: "#185FA5", image: club },
  { id: 14, name: "Vidarbha Cricket Association Ground", city: "Nagpur", owner: "VCA", phone: "+91 712 252 3320", location: "Civil Lines, Nagpur, MH 440001", open: "06:30", close: "20:30", type: "International", capacity: "45,000", pitches: 3, color: "#e1f5ee", accent: "#1D9E75", image: vidarbha },
  { id: 15, name: "SMS Cricket Stadium", city: "Jaipur", owner: "RCA", phone: "+91 141 274 5000", location: "JLN Marg, Jaipur, RJ 302018", open: "07:00", close: "21:00", type: "International", capacity: "30,000", pitches: 3, color: "#faeeda", accent: "#BA7517", image: sms },
  { id: 16, name: "Kempegowda Indoor Sports Arena", city: "Bengaluru", owner: "Sport Pvt Ltd", phone: "+91 9781737288", location: "Mavalli, Bengaluru", open: "05:30", close: "22:30", type: "Indoor", capacity: "120", pitches: 2, color: "#eaf3de", accent: "#3B6D11", image: kempegowda },
  { id: 17, name: "National Cricket Academy", city: "Bengaluru", owner: "BCCI", phone: "+91 80 2846 0000", location: "Chinnaswamy Campus, Bengaluru, KA", open: "06:00", close: "21:00", type: "Academy", capacity: "1,000", pitches: 6, color: "#eaf3de", accent: "#3B6D11", image: nationalcricket },
  { id: 18, name: "MSD Sports Arena", city: "Bengaluru", owner: "Surender", phone: "+91 97400 22111", location: "Gulimangala, Bengaluru", open: "05:30", close: "22:30", type: "Outdoor", capacity: "80", pitches: 1, color: "#eaf3de", accent: "#3B6D11", image: msd },
  { id: 23, name: "Indoor Cricket Arena Koramangala", city: "Bengaluru", owner: "SportZone Pvt Ltd", phone: "+91 97400 22111", location: "5th Block, Koramangala, Bengaluru", open: "05:30", close: "22:30", type: "Indoor", capacity: "120", pitches: 2, color: "#eaf3de", accent: "#3B6D11", image: cricketarena },
  { id: 24, name: "KIIT Cricket Ground", city: "Bhubaneswar", owner: "KIIT University", phone: "+91 674 272 5000", location: "KIIT Campus, Bhubaneswar, OD 751024", open: "07:00", close: "20:00", type: "Academy", capacity: "3,000", pitches: 3, color: "#faece7", accent: "#993C1D", image: kiit },
  
 
];

const FILTERS = ["All", "Indoor", "Outdoor", "International", "Academy"];

const TYPE_COLORS = {
  International: { bg: "#e1f5ee", text: "#0F6E56" },
  Indoor: { bg: "#e6f1fb", text: "#185FA5" },
  Outdoor: { bg: "#eaf3de", text: "#3B6D11" },
  Academy: { bg: "#faeeda", text: "#854F0B" },
};

function isOpenNow(open, close) {
  const now = new Date();
  const [oh, om] = open.split(":").map(Number);
  const [ch, cm] = close.split(":").map(Number);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return nowMin >= oh * 60 + om && nowMin < ch * 60 + cm;
}

function GroundIllustration({ ground, height = 140 }) {
  return (
    <div
      style={{
        width: "100%",
        height: height,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {ground.image && (
        <img
          src={ground.image}
          alt={ground.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          padding: "6px",
          background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
          color: "white",
          fontSize: 11,
          textAlign: "center",
        }}
      >
        {ground.city}
      </div>
    </div>
  );
}

function TypeBadge({ type }) {
  const c = TYPE_COLORS[type] || { bg: "#f1efe8", text: "#5F5E5A" };
  return (
    <span style={{ background: c.bg, color: c.text, fontSize: 11, padding: "2px 8px", borderRadius: 10, fontWeight: 500 }}>
      {type}
    </span>
  );
}

function GroundCard({ ground, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => onClick(ground)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: "1 1 200px",
        minWidth: 180,
        maxWidth: 260,
        background: "#FBF3EC",
        backdropFilter: "blur(8px)",
        border: `1.5px solid ${hovered ? ground.accent : "#d1fae5"}`,
        borderRadius: 14,
        overflow: "hidden",
        cursor: "pointer",
        transition: "border-color 0.18s, transform 0.14s, box-shadow 0.14s",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered ? `0 8px 24px ${ground.accent}22` : "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      <GroundIllustration ground={ground} height={130} />
      <div style={{ padding: "10px 13px 13px" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#065f46", marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {ground.name}
        </div>
        <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 7, display: "flex", alignItems: "center", gap: 3 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
          </svg>
          {ground.city}
        </div>
        <TypeBadge type={ground.type} />
      </div>
    </div>
  );
}

function DetailRow({ iconColor, iconBg, icon, label, value }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
      <div style={{ width: 34, height: 34, borderRadius: 8, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 1 }}>{label}</div>
        <div style={{ fontSize: 13, color: "#111827", fontWeight: 500, lineHeight: 1.4 }}>{value}</div>
      </div>
    </div>
  );
}

function GroundModal({ ground, onClose }) {
  const open = isOpenNow(ground.open, ground.close);
  const fmt = (t) => {
    const [h, m] = t.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    return `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${period}`;
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, padding: "16px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "rgba(255,255,255,0.85)", backdropFilter: "blur(10px)", borderRadius: 18, width: "100%", maxWidth: 440,
          overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
          maxHeight: "90vh", overflowY: "auto",
        }}
      >
        <GroundIllustration ground={ground} height={190} />
        <div style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#111827" }}>{ground.name}</div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>{ground.city}</div>
            </div>
            <button
              onClick={onClose}
              style={{
                width: 30, height: 30, borderRadius: "50%", border: "1px solid #e5e7eb",
                background: "#ecfeff", cursor: "pointer", fontSize: 13, color: "#6b7280",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}
            >✕</button>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <TypeBadge type={ground.type} />
            <span style={{ background: open ? "#eaf3de" : "#fee2e2", color: open ? "#3B6D11" : "#b91c1c", fontSize: 11, padding: "2px 10px", borderRadius: 10, fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: open ? "#3B6D11" : "#b91c1c", display: "inline-block" }} />
              {open ? "Open Now" : "Closed"}
            </span>
            <span style={{ background: "#f3f4f6", color: "#374151", fontSize: 11, padding: "2px 10px", borderRadius: 10 }}>
              Capacity: {ground.capacity}
            </span>
            <span style={{ background: "#f3f4f6", color: "#374151", fontSize: 11, padding: "2px 10px", borderRadius: 10 }}>
              {ground.pitches} Pitches
            </span>
          </div>

          <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: 14 }}>
            <DetailRow
              iconColor="#0F6E56" iconBg="#e1f5ee" label="Ground Owner" value={ground.owner}
              icon={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>}
            />
            <DetailRow
              iconColor="#185FA5" iconBg="#e6f1fb" label="Contact Number" value={ground.phone}
              icon={<path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.82 19a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 3.13 4.18 2 2 0 0 1 5.1 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L9.09 9.91A16 16 0 0 0 15 15.91l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />}
            />
            <DetailRow
              iconColor="#993C1D" iconBg="#faece7" label="Location" value={ground.location}
              icon={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>}
            />
            <DetailRow
              iconColor="#BA7517" iconBg="#faeeda" label="Timings" value={`${fmt(ground.open)} – ${fmt(ground.close)}`}
              icon={<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}
            />
          </div>

          <button
            onClick={onClose}
            style={{
              width: "100%", marginTop: 4, padding: "10px 0", borderRadius: 10,
              background: ground.accent, color: "#fff", border: "none",
              fontSize: 14, fontWeight: 600, cursor: "pointer",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.target.style.opacity = "1")}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GroundsModule() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedGround, setSelectedGround] = useState(null);

  const filtered = useMemo(() => {
    return GROUNDS.filter((g) => {
      const matchFilter = activeFilter === "All" || g.type === activeFilter;
      const q = search.toLowerCase();
      const matchSearch = g.name.toLowerCase().includes(q) || g.city.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [search, activeFilter]);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #0b3c5d 0%, #FBF3EC 100%)", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(90deg, #0b3c5d, #185FA5)", borderBottom: "1px solid #e5e7eb", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 40, height: 40, background: "#1D9E75", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20" /><path d="M2 12h20" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>Grounds</div>
          <div style={{ fontSize: 12, color: "#d1fae5" }}>Discover & book cricket grounds</div>
        </div>
        <div style={{ marginLeft: "auto", background: "#e1f5ee", color: "#0F6E56", padding: "4px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
          {filtered.length} grounds
        </div>
      </div>

      <div style={{ padding: "20px 24px" }}>
        {/* Search */}
        <div style={{ position: "relative", marginBottom: 16 }}>
          <svg style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%", height: 40, paddingLeft: 36, paddingRight: 12,
              border: "1.5px solid #1d9e75", borderRadius: 10, fontSize: 14,
              backdropFilter: "blur(6px)",
              outline: "none", background: "rgba(255,255,255,0.8)", color: "#111827",
              boxSizing: "border-box",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#1D9E75")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          />
        </div>

        {/* Filter Tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: "5px 16px", borderRadius: 20, fontSize: 13, cursor: "pointer",
                fontWeight: 500, transition: "all 0.15s", border: "1.5px solid",
                borderColor: activeFilter === f ? "#1D9E75" : "#e5e7eb",
                background: activeFilter === f ? "#1D9E75" : "#fff",
                color: activeFilter === f ? "#f0fdf4" : "#065f46",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#9ca3af", fontSize: 14 }}>
            No grounds found matching your search.
          </div>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {filtered.map((g) => (
              <GroundCard key={g.id} ground={g} onClick={setSelectedGround} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedGround && (
        <GroundModal ground={selectedGround} onClose={() => setSelectedGround(null)} />
      )}
    </div>
  );
}
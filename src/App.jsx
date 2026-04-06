
import { useState } from "react";
 
const colors = {
  bg: "#0a0a0f",
  surface: "#12121a",
  card: "#1a1a26",
  border: "#2a2a40",
  accent: "#7c6af7",
  accentLight: "#a89cf7",
  green: "#4ade80",
  orange: "#fb923c",
  red: "#f87171",
  blue: "#60a5fa",
  text: "#e8e6ff",
  muted: "#7a7a9a",
};
 
const phases = [
  {
    id: 1,
    icon: "🎯",
    title: "Problem Definition",
    color: colors.blue,
    points: [
      "Students need to register for college events without paperwork chaos",
      "Organizers need live attendance counts & data export",
      "Prevent duplicate registrations & over-booking",
      "Send confirmations automatically after signup",
    ],
    tag: "WHY WE BUILD",
  },
  {
    id: 2,
    icon: "🗄️",
    title: "Data Modeling",
    color: colors.accent,
    points: [
      "Users table — id, name, email, roll_no, dept, password_hash",
      "Events table — id, title, date, venue, capacity, organizer_id",
      "Registrations table — id, user_id, event_id, timestamp, status",
      "Unique constraint on (user_id, event_id) → no duplicates",
    ],
    tag: "SCHEMA DESIGN",
    code: `-- Core relationship
Registrations.user_id → Users.id
Registrations.event_id → Events.id
UNIQUE(user_id, event_id)`,
  },
  {
    id: 3,
    icon: "🔄",
    title: "User Flow",
    color: colors.green,
    tag: "JOURNEY MAP",
    flow: [
      { step: "Land on homepage", sub: "Browse upcoming events" },
      { step: "Sign up / Log in", sub: "JWT session created" },
      { step: "Click Register", sub: "Capacity & duplicate check" },
      { step: "Confirmation", sub: "Email sent + dashboard updated" },
      { step: "Event Day", sub: "Organizer scans / marks present" },
    ],
  },
  {
    id: 4,
    icon: "⚙️",
    title: "Backend Logic",
    color: colors.orange,
    tag: "API LAYER",
    apis: [
      { method: "POST", route: "/auth/register", desc: "Create account" },
      { method: "GET", route: "/events", desc: "List all events" },
      { method: "POST", route: "/events/:id/register", desc: "Register user" },
      { method: "GET", route: "/events/:id/attendees", desc: "Admin: get list" },
      { method: "PATCH", route: "/registrations/:id", desc: "Mark attendance" },
    ],
  },
  {
    id: 5,
    icon: "🛡️",
    title: "Edge Cases & Validation",
    color: colors.red,
    tag: "PROBLEM SOLVING",
    points: [
      "Event full → 409 Conflict, show waitlist option",
      "Already registered → 400 Bad Request, graceful message",
      "Past event → disable registration button on frontend",
      "Unauthorized access → JWT middleware rejects with 401",
    ],
  },
  {
    id: 6,
    icon: "🚀",
    title: "Tech Stack & Deployment",
    color: "#e879f9",
    tag: "BUILD PLAN",
    stack: [
      { layer: "Frontend", choice: "React + Tailwind CSS" },
      { layer: "Backend", choice: "Node.js + Express" },
      { layer: "Database", choice: "PostgreSQL (or SQLite for MVP)" },
      { layer: "Auth", choice: "JWT + bcrypt" },
      { layer: "Email", choice: "Nodemailer / EmailJS" },
      { layer: "Deploy", choice: "Vercel (FE) + Railway (BE)" },
    ],
  },
];
 
function PhaseCard({ phase, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: isActive ? phase.color + "18" : colors.card,
        border: `1px solid ${isActive ? phase.color : colors.border}`,
        borderRadius: 16,
        padding: "20px 22px",
        cursor: "pointer",
        transition: "all 0.25s ease",
        boxShadow: isActive ? `0 0 24px ${phase.color}30` : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <span style={{ fontSize: 22 }}>{phase.icon}</span>
        <div>
          <div
            style={{
              fontSize: 9,
              fontFamily: "'Space Mono', monospace",
              color: phase.color,
              letterSpacing: 2,
              marginBottom: 2,
            }}
          >
            {phase.tag}
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: colors.text,
              fontFamily: "'Syne', sans-serif",
            }}
          >
            {phase.title}
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: phase.color + "22",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
            color: phase.color,
            fontFamily: "monospace",
          }}
        >
          {phase.id}
        </div>
      </div>
    </div>
  );
}
 
function Detail({ phase }) {
  return (
    <div
      style={{
        background: colors.card,
        border: `1px solid ${phase.color}44`,
        borderRadius: 20,
        padding: 28,
        height: "100%",
        boxShadow: `0 0 40px ${phase.color}15`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <span style={{ fontSize: 32 }}>{phase.icon}</span>
        <div>
          <div
            style={{
              fontSize: 10,
              color: phase.color,
              fontFamily: "'Space Mono', monospace",
              letterSpacing: 3,
              marginBottom: 4,
            }}
          >
            {phase.tag}
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 22,
              color: colors.text,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
            }}
          >
            {phase.title}
          </h2>
        </div>
      </div>
 
      {phase.points && (
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
          {phase.points.map((p, i) => (
            <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 6,
                  background: phase.color + "22",
                  border: `1px solid ${phase.color}55`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                <span style={{ color: phase.color, fontSize: 10, fontWeight: 700 }}>✓</span>
              </span>
              <span style={{ color: "#c4c2e0", fontSize: 14, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>
                {p}
              </span>
            </li>
          ))}
        </ul>
      )}
 
      {phase.flow && (
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {phase.flow.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: phase.color + "22",
                    border: `2px solid ${phase.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    color: phase.color,
                    fontSize: 13,
                    fontFamily: "monospace",
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                {i < phase.flow.length - 1 && (
                  <div style={{ width: 2, height: 32, background: phase.color + "33", margin: "4px 0" }} />
                )}
              </div>
              <div style={{ paddingTop: 6, paddingBottom: i < phase.flow.length - 1 ? 0 : 0 }}>
                <div style={{ color: colors.text, fontWeight: 700, fontSize: 14, fontFamily: "'Syne', sans-serif" }}>
                  {f.step}
                </div>
                <div style={{ color: colors.muted, fontSize: 12, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>
                  {f.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
 
      {phase.apis && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {phase.apis.map((api, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: colors.surface,
                borderRadius: 10,
                padding: "10px 14px",
                border: `1px solid ${colors.border}`,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  fontFamily: "'Space Mono', monospace",
                  color:
                    api.method === "GET"
                      ? colors.green
                      : api.method === "POST"
                      ? colors.blue
                      : colors.orange,
                  background:
                    api.method === "GET"
                      ? colors.green + "18"
                      : api.method === "POST"
                      ? colors.blue + "18"
                      : colors.orange + "18",
                  padding: "3px 8px",
                  borderRadius: 6,
                  minWidth: 48,
                  textAlign: "center",
                }}
              >
                {api.method}
              </span>
              <code style={{ color: colors.accentLight, fontSize: 12, fontFamily: "'Space Mono', monospace", flex: 1 }}>
                {api.route}
              </code>
              <span style={{ color: colors.muted, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{api.desc}</span>
            </div>
          ))}
        </div>
      )}
 
      {phase.stack && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {phase.stack.map((s, i) => (
            <div
              key={i}
              style={{
                background: colors.surface,
                borderRadius: 12,
                padding: "14px 16px",
                border: `1px solid ${colors.border}`,
              }}
            >
              <div style={{ color: phase.color, fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: 2, marginBottom: 4 }}>
                {s.layer.toUpperCase()}
              </div>
              <div style={{ color: colors.text, fontWeight: 700, fontSize: 13, fontFamily: "'Syne', sans-serif" }}>
                {s.choice}
              </div>
            </div>
          ))}
        </div>
      )}
 
      {phase.code && (
        <pre
          style={{
            background: colors.surface,
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            padding: 16,
            marginTop: 16,
            color: colors.accentLight,
            fontSize: 12,
            fontFamily: "'Space Mono', monospace",
            lineHeight: 1.7,
            overflowX: "auto",
          }}
        >
          {phase.code}
        </pre>
      )}
    </div>
  );
}
 
export default function App() {
  const [active, setActive] = useState(1);
  const activePhase = phases.find((p) => p.id === active);
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${colors.bg}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${colors.surface}; }
        ::-webkit-scrollbar-thumb { background: ${colors.accent}55; border-radius: 99px; }
      `}</style>
      <div
        style={{
          minHeight: "100vh",
          background: colors.bg,
          backgroundImage: `radial-gradient(ellipse at 20% 0%, #7c6af720 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, #4ade8012 0%, transparent 60%)`,
          padding: "32px 24px",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Header */}
        <div style={{ maxWidth: 960, margin: "0 auto 32px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: colors.accent + "18",
              border: `1px solid ${colors.accent}44`,
              borderRadius: 99,
              padding: "6px 14px",
              marginBottom: 16,
            }}
          >
            <span style={{ color: colors.accent, fontSize: 11, fontFamily: "'Space Mono', monospace", letterSpacing: 2 }}>
              STUDENT DEVELOPER CELL · TECHNICAL TASK
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(26px, 5vw, 42px)",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              color: colors.text,
              lineHeight: 1.15,
              marginBottom: 10,
            }}
          >
            Event Registration System
            <span style={{ color: colors.accent }}> — Logic & Flow</span>
          </h1>
          <p style={{ color: colors.muted, fontSize: 15, maxWidth: 560 }}>
            A full breakdown of how I'd approach building this from scratch — schema, APIs, edge cases, and deployment.
          </p>
        </div>
 
        {/* Main layout */}
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "300px 1fr",
            gap: 20,
            alignItems: "start",
          }}
        >
          {/* Left nav */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, position: "sticky", top: 24 }}>
            {phases.map((phase) => (
              <PhaseCard
                key={phase.id}
                phase={phase}
                isActive={active === phase.id}
                onClick={() => setActive(phase.id)}
              />
            ))}
            {/* Footer badge */}
            <div
              style={{
                marginTop: 8,
                background: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: 12,
                padding: "12px 16px",
                textAlign: "center",
              }}
            >
              <div style={{ color: colors.muted, fontSize: 11, fontFamily: "'Space Mono', monospace", lineHeight: 1.7 }}>
                MVP buildable in<br />
                <span style={{ color: colors.accent, fontWeight: 700, fontSize: 14 }}>2–3 days</span>
                <br />full features in ~1 week
              </div>
            </div>
          </div>
 
          {/* Detail panel */}
          <div style={{ minHeight: 420 }}>
            <Detail phase={activePhase} />
          </div>
        </div>
      </div>
    </>
  );
}
 
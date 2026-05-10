import { useState } from "react";

const NAV_ITEMS = [
  { icon: "🏠", label: "Home" },
  { icon: "🌸", label: "Period Tracker" },
  { icon: "📓", label: "Journal" },
  { icon: "👥", label: "Community" },
  { icon: "👤", label: "Profile" },
  { icon: "🥗", label: "Nutrition" },
];

const COMMUNITY_POSTS = [
  { title: "Dealing with PCOS", desc: "Struggling with PCOS symptoms. Any tips?", likes: 24, comments: 8 },
  { title: "Coping with Cramps", desc: "How do you manage painful cramps? Help!", likes: 18, comments: 12 },
  { title: "Managing Stress", desc: "Feeling overwhelmed lately. Need some advice.", likes: 30, comments: 14 },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const CAL_DATES = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, 31, null, null],
];

function Sidebar({ active, setActive }) {
  return (
    <aside style={{
      width: 220, background: "white", borderRight: "1px solid #f0e6f6",
      padding: "20px 0", display: "flex", flexDirection: "column", gap: 4, flexShrink: 0,
      overflowY: "auto", height: "100%"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 16px 20px" }}>
        <span style={{ fontSize: 22 }}>🌿</span>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: "#7c4dab" }}>SakhiCare</span>
      </div>
      {NAV_ITEMS.map((item) => (
        <button key={item.label} onClick={() => setActive(item.label)} style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
          background: active === item.label ? "#f3e8ff" : "transparent",
          border: "none", cursor: "pointer", textAlign: "left", width: "100%",
          borderRadius: "0 20px 20px 0", marginRight: 8,
          color: active === item.label ? "#7c4dab" : "#888",
          fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: active === item.label ? 600 : 400,
          transition: "all 0.2s",
        }}>
          <span style={{ fontSize: 15 }}>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </aside>
  );
}

function TopBar({ title }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 24px", borderBottom: "1px solid #f0e6f6", background: "white"
    }}>
      <span style={{ fontFamily: "'DM Sans', sans-serif", color: "#888", fontSize: 20 }}>☰</span>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#3d2060", margin: 0 }}>{title}</h2>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span style={{ fontSize: 18, color: "#aaa" }}>🔔</span>
        <div style={{
          width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#c084fc,#7c4dab)",
          display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, fontWeight: 700
        }}>S</div>
      </div>
    </div>
  );
}

function HomeView() {
  const tips = [
    { icon: "💧", text: "Drink 8 glasses of water today", color: "#0ea5e9" },
    { icon: "🧘", text: "Try 10 mins of meditation", color: "#8b5cf6" },
    { icon: "🥗", text: "Add iron-rich foods this week", color: "#10b981" },
    { icon: "😴", text: "Aim for 7–8 hours of sleep", color: "#f59e0b" },
  ];
  const cycle = [
    { phase: "Menstrual", days: "Day 1–5", color: "#f43f5e", icon: "🌑", active: false },
    { phase: "Follicular", days: "Day 6–13", color: "#f97316", icon: "🌒", active: false },
    { phase: "Ovulation", days: "Day 14", color: "#c084fc", icon: "🌕", active: true },
    { phase: "Luteal", days: "Day 15–28", color: "#6366f1", icon: "🌘", active: false },
  ];

  return (
    <div style={{ overflowY: "auto", height: "100%", background: "linear-gradient(160deg, #fdf4ff 0%, #f0f9ff 50%, #fdf4ff 100%)" }}>
      <div className="slide-up-1" style={{
        margin: 24, borderRadius: 28, padding: "28px 28px 24px",
        background: "linear-gradient(135deg, #6d28d9 0%, #a855f7 50%, #ec4899 100%)",
        position: "relative", overflow: "hidden",
        boxShadow: "0 20px 60px rgba(109,40,217,0.35)",
      }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:120, height:120, borderRadius:"50%", background:"rgba(255,255,255,0.08)" }} />
        <div style={{ position:"absolute", bottom:-20, right:60, width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ position:"absolute", top:20, right:20, fontSize:48, animation:"float 3s ease-in-out infinite" }}>🌸</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.7)", letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>Good Morning</div>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:700, color:"white", marginBottom:4 }}>Welcome back, Ananya!</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.8)", marginBottom:20 }}>You're on Day 14 · Ovulation Phase 🌕</div>
        <div style={{ display:"flex", gap:12 }}>
          {[
            { label:"Next Period", value:"28 days", icon:"📅" },
            { label:"Streak", value:"12 days", icon:"🔥" },
            { label:"Mood Avg", value:"Good", icon:"😊" },
          ].map(s => (
            <div key={s.label} style={{
              flex:1, background:"rgba(255,255,255,0.15)", borderRadius:16, padding:"10px 12px",
              backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.2)"
            }}>
              <div style={{ fontSize:18, marginBottom:2 }}>{s.icon}</div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:"white" }}>{s.value}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"rgba(255,255,255,0.7)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="slide-up-2" style={{ display:"flex", gap:12, padding:"0 24px" }}>
        {[
          { label:"Cycle Health", value:85, color:"#7c4dab", bg:"linear-gradient(135deg,#f3e8ff,#ede9fe)", bar:"#a855f7" },
          { label:"Mental Wellness", value:78, color:"#059669", bg:"linear-gradient(135deg,#d1fae5,#a7f3d0)", bar:"#10b981" },
          { label:"Nutrition", value:80, color:"#d97706", bg:"linear-gradient(135deg,#fef3c7,#fde68a)", bar:"#f59e0b" },
        ].map(card => (
          <div key={card.label} style={{
            flex:1, borderRadius:20, padding:"16px 14px", background:card.bg,
            boxShadow:"0 4px 20px rgba(0,0,0,0.06)",
          }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"#888", fontWeight:600, letterSpacing:0.5, marginBottom:4 }}>{card.label}</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, color:card.color }}>{card.value}</div>
            <div style={{ height:4, background:"rgba(0,0,0,0.08)", borderRadius:4, marginTop:8 }}>
              <div style={{ height:"100%", width:`${card.value}%`, background:card.bar, borderRadius:4 }} />
            </div>
          </div>
        ))}
      </div>

      <div className="slide-up-3" style={{ padding:"20px 24px 0" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", marginBottom:12, fontWeight:600 }}>Quick Actions</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, gridAutoRows:"minmax(90px, auto)"}}>
          {[
            { icon:"🌸", label:"Log Period", sub:"Track your cycle", bg:"linear-gradient(135deg,#fce7f3,#fbcfe8)", accent:"#ec4899", border:"#fbb6ce" },
            { icon:"😊", label:"Log Mood", sub:"How are you feeling?", bg:"linear-gradient(135deg,#ede9fe,#ddd6fe)", accent:"#7c3aed", border:"#c4b5fd" },
            { icon:"💊", label:"Medications", sub:"3 reminders today", bg:"linear-gradient(135deg,#d1fae5,#a7f3d0)", accent:"#059669", border:"#6ee7b7" },
            { icon:"📊", label:"Insights", sub:"View your trends", bg:"linear-gradient(135deg,#fef3c7,#fde68a)", accent:"#d97706", border:"#fcd34d" },
          ].map(a => (
            <button key={a.label} style={{
              borderRadius:20, padding:"12px 16px", background:a.bg, border:`1px solid ${a.border}`,
              minHeight:90, cursor:"pointer", textAlign:"left", boxShadow:"0 4px 15px rgba(0,0,0,0.05)"
            }}>
              <div style={{ fontSize:22, marginBottom:8 }}>{a.icon}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13, color:a.accent }}>{a.label}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#888", marginTop:2 }}>{a.sub}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="slide-up-4" style={{ padding:"20px 24px 0" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", marginBottom:12, fontWeight:600 }}>Cycle Phases</div>
        <div style={{ background:"white", borderRadius:24, padding:20, boxShadow:"0 4px 24px rgba(124,77,171,0.08)", border:"1px solid #f0e6f6" }}>
          <div style={{ display:"flex", gap:8, marginBottom:16 }}>
            {cycle.map(p => (
              <div key={p.phase} style={{ flex:1, textAlign:"center" }}>
                <div style={{ width:"100%", height:6, borderRadius:3, background:p.active ? p.color : "#f0e6f6", marginBottom:8 }} />
                <div style={{ fontSize:18, marginBottom:4 }}>{p.icon}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, fontWeight:p.active ? 700 : 400, color:p.active ? p.color : "#bbb" }}>{p.phase}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9, color:"#ccc" }}>{p.days}</div>
              </div>
            ))}
          </div>
          <div style={{ background:"linear-gradient(135deg,#f3e8ff,#ede9fe)", borderRadius:14, padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:"#c084fc", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>🌕</div>
            <div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:700, color:"#7c4dab" }}>You're in Ovulation Phase</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#a855f7" }}>Peak energy & fertility window • Days 13–15</div>
            </div>
          </div>
        </div>
      </div>

      <div className="slide-up-5" style={{ padding:"20px 24px 0" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", marginBottom:12, fontWeight:600 }}>Today's Wellness Tips</div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {tips.map(tip => (
            <div key={tip.text} style={{ display:"flex", alignItems:"center", gap:14, background:"white", borderRadius:16, padding:"14px 16px", border:"1px solid #f0e6f6", cursor:"pointer" }}>
              <div style={{ width:38, height:38, borderRadius:12, background:`${tip.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{tip.icon}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#555", flex:1 }}>{tip.text}</div>
              <div style={{ color:tip.color, fontSize:16 }}>›</div>
            </div>
          ))}
        </div>
      </div>

      <div className="slide-up-6" style={{ padding:"20px 24px 28px" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", marginBottom:12, fontWeight:600 }}>Recent Activity</div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[
            { icon:"🌸", text:"Logged Period: July 15, 2023", time:"2h ago", color:"#ec4899" },
            { icon:"💜", text:"Mood: Feeling Happy", time:"5h ago", color:"#7c4dab" },
            { icon:"👥", text:"Joined Topic: PCOS Support", time:"1d ago", color:"#059669" },
            { icon:"💊", text:"Took Iron supplement", time:"1d ago", color:"#d97706" },
          ].map(item => (
            <div key={item.text} style={{ display:"flex", alignItems:"center", gap:12, background:"white", borderRadius:14, padding:"12px 16px", border:"1px solid #f0e6f6", cursor:"pointer" }}>
              <div style={{ width:34, height:34, borderRadius:10, background:`${item.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, flexShrink:0 }}>{item.icon}</div>
              <div style={{ flex:1, fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#555" }}>{item.text}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#ccc" }}>{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PeriodTrackerView() {
  const [month] = useState("August 2023");
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { label: "Last Period Date:", value: "07/15/2023" },
          { label: "Cycle Length:", value: "28 days" },
        ].map(row => (
          <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", width: 130 }}>{row.label}</span>
            <div style={{ flex:1, padding:"9px 14px", border:"1px solid #e8d5f7", borderRadius:10, fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#555", display:"flex", justifyContent:"space-between", alignItems:"center", background:"white" }}>
              {row.value} <span style={{ color:"#c084fc", fontSize:12 }}>▾</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:"linear-gradient(135deg,#f3e8ff,#fce7f3)", borderRadius:16, padding:18, border:"1px solid #e8d5f7" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#888", marginBottom:4 }}>Next Period</div>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#7c4dab" }}>August 12, 2023</div>
        <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:6 }}>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#888" }}>Current Phase:</span>
          <span style={{ background:"#c084fc", color:"white", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>Ovulation Phase 🌕</span>
        </div>
      </div>
      <div style={{ background:"white", borderRadius:16, padding:16, border:"1px solid #f0e6f6" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:16, color:"#c084fc" }}>‹</button>
          <span style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, color:"#3d2060", fontSize:15 }}>{month}</span>
          <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:16, color:"#c084fc" }}>›</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, textAlign:"center" }}>
          {DAYS.map(d => (
            <div key={d} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#bbb", fontWeight:600, padding:"4px 0" }}>{d}</div>
          ))}
          {CAL_DATES.flat().map((d, i) => (
            <div key={i} style={{
              padding:"7px 0", borderRadius:8, fontFamily:"'DM Sans',sans-serif", fontSize:13,
              background:d===12 ? "linear-gradient(135deg,#c084fc,#7c4dab)" : d===11 ? "#f3e8ff" : "transparent",
              color:d===12 ? "white" : d===11 ? "#7c4dab" : d ? "#555" : "transparent",
              fontWeight:d===12 ? 700 : 400, cursor:d ? "pointer" : "default",
            }}>{d || ""}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function JournalView() {
  const [mood, setMood] = useState("A bit stressed and overwhelmed");
  const [insight, setInsight] = useState("Take a deep breath. Consider a relaxing activity to unwind. You've got this!");
  const [loading, setLoading] = useState(false);

  const analyzeMood = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    setInsight("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a compassionate wellness AI for SakhiCare, a women's health app. Given a user's mood/feeling, provide a short (2-3 sentences), warm, supportive AI insight with a practical wellness tip. Be empathetic and uplifting.",
          messages: [{ role: "user", content: `My current mood/feeling: "${mood}"\n\nProvide a short supportive insight and wellness tip.` }]
        })
      });
      const data = await res.json();
      setInsight(data.content?.[0]?.text || "Keep going, you're doing great!");
    } catch {
      setInsight("You are stronger than you think. Take one step at a time. 💜");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:"#3d2060", margin:"0 0 6px" }}>Mental Health Journal</h3>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#aaa", margin:0 }}>How are you feeling today?</p>
      </div>
      <textarea value={mood} onChange={e => setMood(e.target.value)} style={{
        width:"100%", padding:"14px 16px", borderRadius:14, border:"1.5px solid #e8d5f7",
        fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#555", resize:"none",
        height:80, outline:"none", background:"#faf7ff", boxSizing:"border-box",
      }} />
      <button onClick={analyzeMood} disabled={loading} style={{
        background:"linear-gradient(135deg,#c084fc,#7c4dab)", color:"white",
        border:"none", borderRadius:14, padding:"14px 0", cursor:loading ? "not-allowed" : "pointer",
        fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:14,
        boxShadow:"0 4px 15px rgba(124,77,171,0.3)", opacity:loading ? 0.7 : 1,
      }}>
        {loading ? "Analyzing…" : "✨ Analyze Mood"}
      </button>
      {(insight || loading) && (
        <div style={{ background:"linear-gradient(135deg,#f0fdf4,#e6f7ee)", borderRadius:16, padding:18, border:"1px solid #bbf7d0" }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#4c9b6b", fontWeight:700, letterSpacing:1, marginBottom:8 }}>🌿 AI INSIGHT</div>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#2d6a4f", margin:0, lineHeight:1.6 }}>
            {loading ? "Reading your energy…" : insight}
          </p>
        </div>
      )}
    </div>
  );
}

function CommunityView() {
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:"#3d2060", margin:0 }}>Community</h3>
        <button style={{ background:"linear-gradient(135deg,#c084fc,#7c4dab)", color:"white", border:"none", borderRadius:20, padding:"8px 18px", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:700 }}>+ New Post</button>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {COMMUNITY_POSTS.map((post, i) => (
          <div key={post.title} style={{ background:"white", borderRadius:16, padding:16, border:"1px solid #f0e6f6", display:"flex", gap:14, alignItems:"flex-start", cursor:"pointer" }}>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#3d2060", marginBottom:4 }}>{post.title}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#999", marginBottom:10 }}>{post.desc}</div>
              <div style={{ display:"flex", gap:16 }}>
                <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#ec4899" }}>♥ <strong>{post.likes}</strong></span>
                <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#7c4dab" }}>💬 <strong>{post.comments}</strong></span>
              </div>
            </div>
            <div style={{ width:52, height:52, borderRadius:14, flexShrink:0, background:["linear-gradient(135deg,#f3e8ff,#c084fc)","linear-gradient(135deg,#fce7f3,#f9a8d4)","linear-gradient(135deg,#e6f7ee,#6ee7b7)"][i%3], display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
              {["🩺","🌸","🧘"][i%3]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── USER PROFILE VIEW ──────────────────────────────────────────────
const TRAITS = [
  { label: "Down-to-earth", filled: true },
  { label: "Easy-going",    filled: true },
  { label: "Reliable",      filled: false },
  { label: "Inspiring",     filled: true },
  { label: "Problem solver",filled: true },
];

const HEALTH_STATS = [
  { icon: "🌸", label: "Avg Cycle", value: "28 days" },
  { icon: "📓", label: "Journal Entries", value: "34" },
  { icon: "🔥", label: "Day Streak", value: "12" },
  { icon: "💊", label: "Meds Logged", value: "87%" },
];

function ProfileView() {
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("Ananya");
  const [age, setAge] = useState("27");
  const [city, setCity] = useState("Hyderabad");
  const [job, setJob] = useState("Software Engineer");

  return (
    <div style={{
      minHeight: "100%",
      background: "linear-gradient(160deg,#3d1a6e 0%,#6d28d9 40%,#a21caf 100%)",
      padding: "0 0 40px",
      overflowY: "auto",
    }}>
      {/* ── HEADER LABEL ── */}
      <div style={{
        margin: "28px 24px 0",
        background: "#f5c518",
        borderRadius: 14,
        padding: "10px 0",
        textAlign: "center",
        fontFamily: "'DM Sans',sans-serif",
        fontWeight: 800,
        fontSize: 15,
        color: "#1a1a1a",
        letterSpacing: 1.5,
        textTransform: "uppercase",
        boxShadow: "0 4px 18px rgba(245,197,24,0.35)",
      }}>
        User Persona
      </div>

      {/* ── AVATAR CARD ── */}
      <div style={{
        margin: "22px 24px 0",
        background: "linear-gradient(135deg,#9b1f6e 0%,#c2185b 100%)",
        borderRadius: 24,
        padding: "28px 20px 22px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
      }}>
        {/* Avatar circle */}
        <div style={{
          width: 96, height: 96, borderRadius: 22,
          background: "linear-gradient(135deg,#f9a8d4,#fce7f3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 56, marginBottom: 4,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        }}>
          👩‍💻
        </div>
      </div>

      {/* ── NAME / DETAILS ── */}
      <div style={{ margin: "20px 24px 0", textAlign: "center" }}>
        {editMode ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
            {[
              { val: name, set: setName, placeholder: "Name" },
              { val: age,  set: setAge,  placeholder: "Age" },
              { val: city, set: setCity, placeholder: "City" },
              { val: job,  set: setJob,  placeholder: "Occupation" },
            ].map(f => (
              <input
                key={f.placeholder}
                value={f.val}
                onChange={e => f.set(e.target.value)}
                placeholder={f.placeholder}
                style={{
                  background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 10, padding: "8px 16px", color: "white",
                  fontFamily: "'DM Sans',sans-serif", fontSize: 14, textAlign: "center",
                  outline: "none", width: 200,
                }}
              />
            ))}
          </div>
        ) : (
          <>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "white", marginBottom: 6 }}>
              {name}
              <span style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 400, fontSize: 16 }}> , {age} years old</span>
            </div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.75)", marginBottom: 4 }}>{city}</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.75)", marginBottom: 12 }}>{job}</div>
          </>
        )}

        {/* Divider */}
        <div style={{ width: 60, height: 3, background: "#f5c518", borderRadius: 2, margin: "10px auto 0" }} />
      </div>

      {/* ── TRAIT PILLS ── */}
      <div style={{ margin: "22px 24px 0", display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
        {TRAITS.map(t => (
          <div key={t.label} style={{
            padding: "9px 20px",
            borderRadius: 50,
            background: t.filled ? "linear-gradient(135deg,#e91e8c,#c2185b)" : "transparent",
            border: t.filled ? "none" : "2px solid rgba(255,255,255,0.45)",
            color: "white",
            fontFamily: "'DM Sans',sans-serif",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: 0.3,
            cursor: "default",
            boxShadow: t.filled ? "0 4px 14px rgba(233,30,140,0.4)" : "none",
          }}>
            {t.label}
          </div>
        ))}
      </div>

      {/* ── HEALTH STATS ── */}
      <div style={{ margin: "28px 24px 0" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:2, textTransform:"uppercase", fontWeight:600, marginBottom:12 }}>Health Stats</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {HEALTH_STATS.map(s => (
            <div key={s.label} style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
              borderRadius: 18,
              padding: "16px 14px",
              border: "1px solid rgba(255,255,255,0.18)",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "white" }}>{s.value}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ABOUT / BIO ── */}
      <div style={{ margin: "24px 24px 0", background:"rgba(255,255,255,0.1)", borderRadius:18, padding:"18px 20px", border:"1px solid rgba(255,255,255,0.15)" }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:2, textTransform:"uppercase", fontWeight:600, marginBottom:10 }}>About Me</div>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.85)", margin:0, lineHeight:1.7 }}>
          Tech-savvy and health-conscious, Ananya balances a demanding career with mindful wellness habits. She tracks her cycle to stay in tune with her body and loves sharing tips with the community.
        </p>
      </div>

      {/* ── EDIT / SAVE BUTTON ── */}
      <div style={{ margin: "24px 24px 0", display: "flex", justifyContent: "center" }}>
        <button
          onClick={() => setEditMode(e => !e)}
          style={{
            background: editMode ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,#f5c518,#f59e0b)",
            color: editMode ? "white" : "#1a1a1a",
            border: "none", borderRadius: 50, padding: "12px 36px",
            fontFamily: "'DM Sans',sans-serif", fontWeight: 800, fontSize: 14,
            cursor: "pointer", letterSpacing: 0.5,
            boxShadow: editMode ? "0 6px 20px rgba(16,185,129,0.4)" : "0 6px 20px rgba(245,197,24,0.4)",
          }}
        >
          {editMode ? "✓ Save Profile" : "✏️ Edit Profile"}
        </button>
      </div>
    </div>
  );
}

// ── NUTRITION VIEW ────────────────────────────────────────────────
const NUTRIENTS = [
  { name: "Iron", current: 12, goal: 18, unit: "mg", color: "#e11d48", bg: "#fff1f2", icon: "🩸", tip: "Crucial during menstruation. Try spinach, lentils & red meat." },
  { name: "Calcium", current: 820, goal: 1000, unit: "mg", color: "#0284c7", bg: "#f0f9ff", icon: "🦴", tip: "Supports bone density. Add yogurt, milk & leafy greens." },
  { name: "Magnesium", current: 280, goal: 320, unit: "mg", color: "#7c3aed", bg: "#f5f3ff", icon: "⚡", tip: "Eases cramps & PMS. Found in nuts, seeds & dark chocolate." },
  { name: "Vitamin D", current: 18, goal: 25, unit: "mcg", color: "#d97706", bg: "#fffbeb", icon: "☀️", tip: "Boosts mood & immunity. Sunlight & fortified foods help." },
  { name: "Folate", current: 320, goal: 400, unit: "mcg", color: "#059669", bg: "#f0fdf4", icon: "🥬", tip: "Essential for cell growth. Eat beans, citrus & broccoli." },
  { name: "Omega-3", current: 1.1, goal: 1.6, unit: "g", color: "#0891b2", bg: "#ecfeff", icon: "🐟", tip: "Reduces inflammation. Salmon, walnuts & flaxseeds are great." },
];

const MEAL_LOG = [
  { meal: "Breakfast", foods: "Oats, banana, almond milk", cal: 340, time: "8:00 AM" },
  { meal: "Lunch", foods: "Quinoa bowl, chickpeas, spinach", cal: 520, time: "1:00 PM" },
  { meal: "Snack", foods: "Greek yogurt, mixed berries", cal: 180, time: "4:30 PM" },
];

const PHASE_FOODS = {
  "Ovulation": {
    color: "#7c3aed", icon: "🌕",
    eat: ["Antioxidant-rich berries", "Zinc-rich pumpkin seeds", "Leafy greens", "Eggs & lean protein"],
    avoid: ["Processed sugars", "Alcohol", "Excessive caffeine"],
  }
};

function NutritionView() {
  const [food, setFood] = useState("");
  const [aiAdvice, setAiAdvice] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("tracker");
  const totalCal = MEAL_LOG.reduce((s, m) => s + m.cal, 0);
  const phase = PHASE_FOODS["Ovulation"];

  const getAiAdvice = async () => {
    if (!food.trim()) return;
    setLoading(true);
    setAiAdvice("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a women's health nutritionist AI for SakhiCare. The user is currently in their Ovulation phase (Day 14). Given a food or meal they describe, give a brief (3-4 sentences) personalised nutrition insight: how it supports their current cycle phase, any nutrients it provides, and one practical tip. Be warm, specific and empowering.",
          messages: [{ role: "user", content: `I just ate / I'm thinking of eating: "${food}"\n\nGive me a cycle-aware nutrition insight.` }]
        })
      });
      const data = await res.json();
      setAiAdvice(data.content?.[0]?.text || "Great choice! Keep nourishing your body. 💚");
    } catch {
      setAiAdvice("Every nutritious bite is an act of self-care. Keep it up! 🌿");
    }
    setLoading(false);
  };

  const tabs = ["tracker", "ai", "phase"];
  const tabLabels = { tracker: "📊 Nutrients", ai: "🤖 AI Advisor", phase: "🌕 Phase Foods" };

  return (
    <div style={{ overflowY: "auto", height: "100%", background: "linear-gradient(160deg,#f0fdf4 0%,#fdf4ff 60%,#f0fdf4 100%)" }}>

      {/* HERO */}
      <div style={{
        margin: 24, borderRadius: 28, padding: "24px 24px 20px",
        background: "linear-gradient(135deg,#065f46 0%,#059669 50%,#10b981 100%)",
        position: "relative", overflow: "hidden",
        boxShadow: "0 16px 50px rgba(6,95,70,0.35)",
      }}>
        <div style={{ position:"absolute", top:-20, right:-20, width:100, height:100, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <div style={{ position:"absolute", top:16, right:16, fontSize:42, animation:"float 3s ease-in-out infinite" }}>🥗</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.65)", letterSpacing:2, textTransform:"uppercase", marginBottom:4 }}>Nutritional Intelligence</div>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:"white", marginBottom:4 }}>Eat for your cycle, Ananya</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.75)", marginBottom:18 }}>Ovulation Phase · Optimise for energy & fertility</div>
        <div style={{ display:"flex", gap:10 }}>
          {[
            { label:"Calories", value:`${totalCal}`, unit:"/ 1800 kcal", icon:"🔥" },
            { label:"Water", value:"6", unit:"/ 8 glasses", icon:"💧" },
            { label:"Meals", value:`${MEAL_LOG.length}`, unit:"logged today", icon:"🍽️" },
          ].map(s => (
            <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.14)", borderRadius:14, padding:"10px 10px", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.2)" }}>
              <div style={{ fontSize:16, marginBottom:2 }}>{s.icon}</div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, color:"white" }}>{s.value}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9, color:"rgba(255,255,255,0.65)" }}>{s.unit}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TABS */}
      <div style={{ padding:"0 24px", display:"flex", gap:8, marginBottom:4 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{
            flex:1, padding:"10px 4px", borderRadius:14, border:"none", cursor:"pointer",
            background: activeTab===t ? "linear-gradient(135deg,#059669,#065f46)" : "white",
            color: activeTab===t ? "white" : "#888",
            fontFamily:"'DM Sans',sans-serif", fontWeight: activeTab===t ? 700 : 400, fontSize:11,
            boxShadow: activeTab===t ? "0 4px 14px rgba(5,150,105,0.35)" : "0 2px 8px rgba(0,0,0,0.05)",
            border: activeTab===t ? "none" : "1px solid #f0e6f6",
            transition:"all 0.2s",
          }}>{tabLabels[t]}</button>
        ))}
      </div>

      {/* ── TAB: NUTRIENT TRACKER ── */}
      {activeTab === "tracker" && (
        <div style={{ padding:"16px 24px 28px", display:"flex", flexDirection:"column", gap:10, animation:"fadeIn 0.3s ease" }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", fontWeight:600, marginBottom:4 }}>Daily Nutrient Goals</div>

          {NUTRIENTS.map(n => {
            const pct = Math.min(100, Math.round((n.current / n.goal) * 100));
            const status = pct >= 90 ? "✅" : pct >= 60 ? "⚠️" : "🔴";
            return (
              <div key={n.name} style={{ background:"white", borderRadius:18, padding:"16px 18px", border:"1px solid #f0e6f6", boxShadow:"0 2px 12px rgba(0,0,0,0.04)" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:38, height:38, borderRadius:12, background:n.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{n.icon}</div>
                    <div>
                      <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13, color:"#3d2060" }}>{n.name} {status}</div>
                      <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa" }}>{n.current} / {n.goal} {n.unit}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:n.color }}>{pct}%</div>
                </div>
                <div style={{ height:7, background:"#f3f4f6", borderRadius:6 }}>
                  <div style={{ height:"100%", width:`${pct}%`, background:n.color, borderRadius:6, transition:"width 1s ease" }} />
                </div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#888", marginTop:8, lineHeight:1.5 }}>💡 {n.tip}</div>
              </div>
            );
          })}

          {/* Meal Log */}
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", fontWeight:600, marginTop:8 }}>Today's Meals</div>
          {MEAL_LOG.map(m => (
            <div key={m.meal} style={{ background:"white", borderRadius:16, padding:"14px 18px", border:"1px solid #f0e6f6", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13, color:"#3d2060" }}>{m.meal}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", marginTop:2 }}>{m.foods}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"#ccc", marginTop:2 }}>{m.time}</div>
              </div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#059669" }}>{m.cal}<span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"#aaa", fontWeight:400 }}>kcal</span></div>
            </div>
          ))}
          <button style={{ background:"linear-gradient(135deg,#d1fae5,#a7f3d0)", border:"2px dashed #6ee7b7", borderRadius:16, padding:"14px 0", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13, color:"#059669" }}>
            + Log a Meal
          </button>
        </div>
      )}

      {/* ── TAB: AI ADVISOR ── */}
      {activeTab === "ai" && (
        <div style={{ padding:"16px 24px 28px", display:"flex", flexDirection:"column", gap:16, animation:"fadeIn 0.3s ease" }}>
          <div style={{ background:"white", borderRadius:20, padding:20, border:"1px solid #f0e6f6", boxShadow:"0 4px 20px rgba(0,0,0,0.05)" }}>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#3d2060", marginBottom:4 }}>Cycle-Aware AI Nutritionist</div>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#aaa", margin:0 }}>Tell me what you ate or plan to eat — I'll give you personalised advice for your Ovulation phase.</p>
          </div>
          <textarea
            value={food}
            onChange={e => setFood(e.target.value)}
            placeholder="e.g. 'I had a lentil soup with spinach for lunch' or 'thinking of eating dark chocolate'"
            style={{
              width:"100%", padding:"14px 16px", borderRadius:14, border:"1.5px solid #d1fae5",
              fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#555", resize:"none",
              height:90, outline:"none", background:"#f0fdf4", boxSizing:"border-box",
            }}
          />
          <button onClick={getAiAdvice} disabled={loading} style={{
            background:"linear-gradient(135deg,#059669,#065f46)", color:"white",
            border:"none", borderRadius:14, padding:"14px 0", cursor:loading?"not-allowed":"pointer",
            fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:14,
            boxShadow:"0 4px 15px rgba(5,150,105,0.35)", opacity:loading?0.7:1,
          }}>
            {loading ? "Analysing…" : "🌿 Get Nutrition Insight"}
          </button>
          {(aiAdvice || loading) && (
            <div style={{ background:"linear-gradient(135deg,#f0fdf4,#dcfce7)", borderRadius:18, padding:20, border:"1px solid #86efac", animation:"fadeIn 0.4s ease" }}>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#16a34a", fontWeight:700, letterSpacing:1, marginBottom:10 }}>🥦 AI NUTRITION INSIGHT</div>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#14532d", margin:0, lineHeight:1.7 }}>
                {loading ? "Reading your plate…" : aiAdvice}
              </p>
            </div>
          )}

          {/* Quick food chips */}
          <div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", fontWeight:600, marginBottom:10 }}>Quick Ask</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {["Dark chocolate 🍫","Spinach salad 🥗","Salmon 🐟","Lentil soup 🍲","Greek yogurt 🫙","Walnuts 🫘"].map(f => (
                <button key={f} onClick={() => setFood(f)} style={{
                  background:"white", border:"1.5px solid #d1fae5", borderRadius:20, padding:"7px 14px",
                  fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#059669", cursor:"pointer",
                  transition:"all 0.15s",
                }}>{f}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: PHASE FOODS ── */}
      {activeTab === "phase" && (
        <div style={{ padding:"16px 24px 28px", display:"flex", flexDirection:"column", gap:14, animation:"fadeIn 0.3s ease" }}>
          <div style={{ background:`linear-gradient(135deg,#ede9fe,#f3e8ff)`, borderRadius:20, padding:20, border:"1px solid #ddd6fe" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <div style={{ width:44, height:44, borderRadius:14, background:"#7c3aed", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🌕</div>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:"#3d2060" }}>Ovulation Phase Foods</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#7c3aed" }}>Days 13–15 · Peak energy window</div>
              </div>
            </div>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#555", margin:0, lineHeight:1.6 }}>
              During ovulation, oestrogen peaks. Focus on antioxidants and zinc to support egg health and maintain your high energy levels.
            </p>
          </div>

          <div style={{ background:"white", borderRadius:18, padding:18, border:"1px solid #f0e6f6" }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#16a34a", letterSpacing:1.5, textTransform:"uppercase", fontWeight:700, marginBottom:12 }}>✅ Eat More</div>
            {phase.eat.map(f => (
              <div key={f} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:"1px solid #f9fafb" }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:"#059669", flexShrink:0 }} />
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#374151" }}>{f}</div>
              </div>
            ))}
          </div>

          <div style={{ background:"white", borderRadius:18, padding:18, border:"1px solid #f0e6f6" }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#dc2626", letterSpacing:1.5, textTransform:"uppercase", fontWeight:700, marginBottom:12 }}>⚠️ Limit / Avoid</div>
            {phase.avoid.map(f => (
              <div key={f} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:"1px solid #f9fafb" }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:"#ef4444", flexShrink:0 }} />
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#374151" }}>{f}</div>
              </div>
            ))}
          </div>

          {/* All 4 phases mini-cards */}
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#aaa", letterSpacing:2, textTransform:"uppercase", fontWeight:600 }}>All Phases</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {[
              { phase:"Menstrual", icon:"🌑", color:"#e11d48", bg:"#fff1f2", key:"iron & warmth", foods:"Red meat, ginger tea, beets" },
              { phase:"Follicular", icon:"🌒", color:"#f97316", bg:"#fff7ed", key:"fermented foods", foods:"Sauerkraut, sprouts, eggs" },
              { phase:"Ovulation", icon:"🌕", color:"#7c3aed", bg:"#f5f3ff", key:"antioxidants", foods:"Berries, pumpkin seeds, salmon", active:true },
              { phase:"Luteal", icon:"🌘", color:"#0891b2", bg:"#ecfeff", key:"complex carbs", foods:"Sweet potato, oats, dark choc" },
            ].map(p => (
              <div key={p.phase} style={{ background:p.active?"linear-gradient(135deg,#ede9fe,#ddd6fe)":p.bg, borderRadius:16, padding:"14px 14px", border:`1px solid ${p.active?"#c4b5fd":"#f0e6f6"}`, boxShadow:p.active?"0 4px 16px rgba(124,58,237,0.15)":"none" }}>
                <div style={{ fontSize:20, marginBottom:6 }}>{p.icon}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:12, color:p.color, marginBottom:2 }}>{p.phase}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"#888", marginBottom:4, fontStyle:"italic" }}>Focus: {p.key}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"#555", lineHeight:1.5 }}>{p.foods}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────────
export default function SakhiCare() {
  const [active, setActive] = useState("Home");

  const views = {
    "Home": <HomeView />,
    "Period Tracker": <PeriodTrackerView />,
    "Journal": <JournalView />,
    "Community": <CommunityView />,
    "Profile": <ProfileView />,
    "Nutrition": <NutritionView />,
  };

  const titles = {
    "Home": "Welcome to SakhiCare",
    "Period Tracker": "Period Tracker",
    "Journal": "Mental Health Journal",
    "Community": "Community",
    "Profile": "My Profile",
    "Nutrition": "Nutritional Intelligence",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; overflow: hidden; background: #f5eeff; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes pulse-ring { 0%{transform:scale(0.95);box-shadow:0 0 0 0 rgba(192,132,252,0.5)} 70%{transform:scale(1);box-shadow:0 0 0 12px rgba(192,132,252,0)} 100%{transform:scale(0.95);box-shadow:0 0 0 0 rgba(192,132,252,0)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .slide-up-1{animation:slideUp 0.5s ease 0s both}
        .slide-up-2{animation:slideUp 0.5s ease 0.1s both}
        .slide-up-3{animation:slideUp 0.5s ease 0.2s both}
        .slide-up-4{animation:slideUp 0.5s ease 0.3s both}
        .slide-up-5{animation:slideUp 0.5s ease 0.4s both}
        .slide-up-6{animation:slideUp 0.5s ease 0.5s both}
        /* Scrollbar styling */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e8d5f7; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #c084fc; }
      `}</style>
      <div style={{ width:"100%", height:"100vh", background:"#f5eeff", display:"flex", fontFamily:"'DM Sans',sans-serif", overflow:"hidden" }}>
        <div style={{ width:"100%", height:"100%", background:"white", display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <TopBar title={titles[active]} />
          <div style={{ display:"flex", flex:1, minHeight:0 }}>
            <Sidebar active={active} setActive={setActive} />
            <main style={{ flex:1, overflowY:"auto", background:"#fdfaff", height:"100%" }}>
              {views[active]}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

// Little hand-made "screenshots" shown inside the project polaroids.

export function LeadsArt() {
  const score = 87;
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(140deg,#14121f,#2a1630)", color: "#fff", fontFamily: "var(--mono)" }}>
      <div style={{ position: "absolute", left: 18, top: 16, fontSize: 11, opacity: 0.7 }}>audit://client-site.in</div>
      <svg width="130" height="130" viewBox="0 0 130 130" style={{ position: "absolute", left: 18, top: 42 }}>
        <circle cx="65" cy="65" r={r} stroke="#ffffff22" strokeWidth="12" fill="none" />
        <circle cx="65" cy="65" r={r} stroke="#7ee787" strokeWidth="12" fill="none" strokeLinecap="round"
          strokeDasharray={`${(c * score) / 100} ${c}`} transform="rotate(-90 65 65)" />
        <text x="65" y="72" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="700" fontFamily="var(--mono)">{score}</text>
        <text x="65" y="92" textAnchor="middle" fill="#ffffff88" fontSize="10" fontFamily="var(--mono)">/ 100</text>
      </svg>
      <div style={{ position: "absolute", left: 166, top: 50, right: 14, fontSize: 11, lineHeight: "20px" }}>
        {[["LCP", "1.9s", "#7ee787"], ["CLS", "0.02", "#7ee787"], ["Mobile UX", "B+", "#f2cc60"], ["Design (vision)", "8.1", "#7ee787"], ["Rules passed", "27/30", "#f2cc60"]].map(([k, v, col]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #ffffff14" }}>
            <span style={{ opacity: 0.75 }}>{k}</span><b style={{ color: col }}>{v}</b>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 18, bottom: 14, display: "flex", gap: 6, fontSize: 10.5 }}>
        <span style={{ background: "#25d366", color: "#062", padding: "3px 8px", borderRadius: 99, fontWeight: 700 }}>WhatsApp agent ●</span>
        <span style={{ background: "#ffffff18", padding: "3px 8px", borderRadius: 99 }}>7 tools</span>
        <span style={{ background: "#ffffff18", padding: "3px 8px", borderRadius: 99 }}>90+ tests</span>
      </div>
    </div>
  );
}

export function DryRunArt() {
  const lines = [
    "def two_sum(a, t):",
    "  i, j = 0, len(a)-1",
    "  while i < j:",
    "    s = a[i] + a[j]",
    "    if s == t: return i, j",
    "    if s < t: i += 1",
    "    else: j -= 1",
  ];
  const arr = [1, 3, 4, 6, 8, 11];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#0f172a", color: "#cbd5e1", fontFamily: "var(--mono)", fontSize: 11 }}>
      <div style={{ padding: "12px 0 0" }}>
        {lines.map((l, n) => (
          <div key={n} style={{ display: "flex", gap: 8, padding: "1px 12px", background: n === 3 ? "#facc1526" : "transparent", borderLeft: n === 3 ? "3px solid #facc15" : "3px solid transparent" }}>
            <span style={{ color: "#475569", width: 12, textAlign: "right" }}>{n + 1}</span>
            <span style={{ whiteSpace: "pre", color: n === 3 ? "#fef08a" : undefined }}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 14, right: 14, bottom: 14 }}>
        <div style={{ display: "flex", gap: 5 }}>
          {arr.map((v, k) => (
            <div key={k} style={{ position: "relative", flex: 1, height: 30, display: "grid", placeItems: "center", borderRadius: 5, fontWeight: 700,
              background: k === 1 || k === 4 ? "#38bdf8" : "#1e293b", color: k === 1 || k === 4 ? "#0f172a" : "#94a3b8" }}>
              {v}
              {k === 1 && <span style={{ position: "absolute", top: -15, color: "#38bdf8", fontSize: 10 }}>i ↓</span>}
              {k === 4 && <span style={{ position: "absolute", top: -15, color: "#38bdf8", fontSize: 10 }}>j ↓</span>}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7, fontSize: 10, color: "#64748b" }}>
          <span>pattern: two pointers</span><span>step 6 / 11 ▶</span>
        </div>
      </div>
    </div>
  );
}

export function PayTrailArt() {
  const rows: [string, string, boolean][] = [
    ["Site A · Ravi", "₹ 12,400.00", true],
    ["Site B · Meena", "₹ 8,750.00", true],
    ["Site A · Kiran", "₹ 3,200.00", false],
    ["Site C · Anil", "₹ 21,000.00", true],
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#e8f5ee,#cfe9db)" }}>
      <div style={{ position: "absolute", left: "50%", top: 14, width: 170, marginLeft: -85, bottom: -20, background: "#fff", borderRadius: 18, border: "5px solid #1d2b24", padding: "14px 10px", fontFamily: "var(--sans)" }}>
        <div style={{ fontSize: 9, color: "#6b7c72", fontWeight: 600 }}>DECEMBER · IST</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#14532d", fontFamily: "var(--mono)" }}>₹45,350.00</div>
        <div style={{ fontSize: 9, color: "#6b7c72", marginBottom: 8 }}>summed in paise · exact</div>
        {rows.map(([who, amt, ok]) => (
          <div key={who} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 9.5, padding: "5px 0", borderTop: "1px solid #eef2ef" }}>
            <span>{who}</span>
            <span style={{ fontFamily: "var(--mono)", fontWeight: 700 }}>{amt} <span style={{ color: ok ? "#16a34a" : "#d97706" }}>{ok ? "✓" : "⏳"}</span></span>
          </div>
        ))}
        <div style={{ marginTop: 6, fontSize: 9, background: "#14532d", color: "#fff", textAlign: "center", borderRadius: 6, padding: 5 }}>Export PDF · Excel</div>
      </div>
    </div>
  );
}

export function NoktoPrepArt() {
  const tiles: [string, string, boolean][] = [
    ["06:30", "Morning workout", true],
    ["09:00", "Studlyf standup", true],
    ["14:00", "Dry Run tracer", false],
    ["21:00", "1 PR for GSoC", false],
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fbf6ef", fontFamily: "var(--sans)", padding: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <b style={{ color: "#7a1f3d", fontSize: 15 }}>Today</b>
        <span style={{ fontFamily: "var(--mono)", fontSize: 10, background: "#7a1f3d", color: "#fff", padding: "3px 8px", borderRadius: 99 }}>✦ plan my day</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {tiles.map(([t, name, done]) => (
          <div key={name} style={{ background: done ? "#7a1f3d" : "#fff", color: done ? "#fff" : "#2b1d22", border: "1.5px solid #7a1f3d", borderRadius: 10, padding: "9px 10px", minHeight: 62 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, opacity: 0.75 }}>{t}</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 4 }}>{name}</div>
            <div style={{ fontSize: 10, marginTop: 4 }}>{done ? "✓ done" : "○ to do"}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10, height: 6, background: "#eadfd3", borderRadius: 99 }}><div style={{ width: "50%", height: "100%", background: "#7a1f3d", borderRadius: 99 }} /></div>
    </div>
  );
}

export function ProjectArt({ kind }: { kind: "leads" | "dryrun" | "paytrail" | "noktoprep" }) {
  if (kind === "noktoprep") return <NoktoPrepArt />;
  if (kind === "leads") return <LeadsArt />;
  if (kind === "dryrun") return <DryRunArt />;
  return <PayTrailArt />;
}

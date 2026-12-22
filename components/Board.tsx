"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buildItems, STRINGS, TOUR, WORLD, ZONES, type Item, type ZoneId } from "./layout";
import { ItemBody, clickTarget, type VisitorNote } from "./Items";
import { experience, profile, projects } from "@/data/content";

type Cam = { x: number; y: number; z: number };
type Pt = { x: number; y: number };
type Gesture =
  | { type: "pan"; pid: number; sx: number; sy: number; cam: Cam; itemId?: string; moved: boolean }
  | { type: "item"; pid: number; id: string; sx: number; sy: number; ox: number; oy: number; moved: boolean }
  | { type: "pinch"; d0: number; m0: Pt; cam: Cam }
  | null;

const MIN_Z = 0.22;
const MAX_Z = 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const POS_KEY = "jai-board:pos:v1";
const NOTES_KEY = "jai-board:notes:v1";
const NOTE_COLORS = ["yellow", "pink", "blue", "green", "orange"];

// Item each zone focuses on for small screens (zones are too wide to fit a phone)
const MOBILE_FOCUS: Record<ZoneId, string> = {
  about: "hero", projects: "noktoleads", experience: "job-studlyf", opensource: "os-0",
  skills: "skill-0", arena: "arena-leetcode", education: "edu-0", contact: "composer",
};

export default function Board({ embedded = false }: { embedded?: boolean }) {
  const baseItems = useMemo(buildItems, []);
  const viewportRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(!embedded);
  const [zoomTip, setZoomTip] = useState(false);
  const zoomTipT = useRef<number | null>(null);
  const loc = (cx: number, cy: number): Pt => {
    const r = shellRef.current?.getBoundingClientRect();
    return r ? { x: cx - r.left, y: cy - r.top } : { x: cx, y: cy };
  };
  const darkRef = useRef<HTMLDivElement>(null);

  const [size, setSize] = useState({ w: 0, h: 0 });
  const [cam, setCamState] = useState<Cam>({ x: 0, y: 0, z: 0.3 });
  const camRef = useRef(cam);
  const [ready, setReady] = useState(false);
  const [pos, setPos] = useState<Record<string, Pt>>({});
  const [zs, setZs] = useState<Record<string, number>>({});
  const topZ = useRef(100);
  const [dragging, setDragging] = useState<string | null>(null);
  const [settling, setSettling] = useState(false);
  const [notes, setNotes] = useState<VisitorNote[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [tour, setTour] = useState<number | null>(null);
  const [lights, setLights] = useState(true);
  const [hint, setHint] = useState(true);

  const gesture = useRef<Gesture>(null);
  const pendingFocus = useRef(false);
  const fullRef = useRef(full);
  fullRef.current = full;
  const pointers = useRef(new Map<number, Pt>());
  const anim = useRef<number | null>(null);
  const longPress = useRef<number | null>(null);
  const interacted = useRef(false);

  const setCam = useCallback((c: Cam) => {
    camRef.current = c;
    setCamState(c);
  }, []);

  const stopAnim = () => {
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = null;
  };

  const flyTo = useCallback((target: Cam, dur = 900) => {
    stopAnim();
    const from = camRef.current;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = clamp((now - t0) / dur, 0, 1);
      const k = ease(t);
      // interpolate zoom in log space so it feels even
      const z = Math.exp(Math.log(from.z) + (Math.log(target.z) - Math.log(from.z)) * k);
      setCam({ x: from.x + (target.x - from.x) * k, y: from.y + (target.y - from.y) * k, z });
      anim.current = t < 1 ? requestAnimationFrame(step) : null;
    };
    anim.current = requestAnimationFrame(step);
  }, [setCam]);

  // ---------- item list (base + visitor notes, with dragged positions) ----------
  const items: Item[] = useMemo(() => {
    const visitor: Item[] = notes.map((n) => ({
      id: n.id, kind: "visitor", zone: "contact", x: n.x, y: n.y, w: 220, h: 200, rot: n.rot, pin: "pin", color: n.color as Item["color"], text: n.text, ref: n.name,
    }));
    return [...baseItems, ...visitor].map((it) => (pos[it.id] ? { ...it, ...pos[it.id] } : it));
  }, [baseItems, notes, pos]);
  const byId = useMemo(() => Object.fromEntries(items.map((i) => [i.id, i])), [items]);

  // ---------- camera targets ----------
  const fitRect = useCallback((r: { x: number; y: number; w: number; h: number }, maxZ = 1.05): Cam => {
    const mobile = size.w < 700;
    const top = mobile ? 64 : 76;
    const bottom = mobile ? 76 : 40;
    const pad = mobile ? 14 : 50;
    const aw = size.w - pad * 2;
    const ah = size.h - top - bottom - pad;
    const z = clamp(Math.min(aw / r.w, ah / r.h), MIN_Z, maxZ);
    return { z, x: size.w / 2 - (r.x + r.w / 2) * z, y: top + ah / 2 + pad / 2 - (r.y + r.h / 2) * z };
  }, [size]);

  const overview = useCallback((): Cam => {
    const minX = Math.min(...ZONES.map((z) => z.x)), minY = Math.min(...ZONES.map((z) => z.y));
    const maxX = Math.max(...ZONES.map((z) => z.x + z.w)), maxY = Math.max(...ZONES.map((z) => z.y + z.h));
    return fitRect({ x: minX, y: minY, w: maxX - minX, h: maxY - minY });
  }, [fitRect]);

  const camForZone = useCallback((id: ZoneId): Cam => {
    if (size.w < 700) {
      const it = byId[MOBILE_FOCUS[id]];
      return fitRect({ x: it.x - 10, y: it.y - 20, w: it.w + 20, h: it.h + 30 }, 1);
    }
    return fitRect(ZONES.find((z) => z.id === id)!);
  }, [byId, fitRect, size.w]);

  const goZone = (id: ZoneId) => { interacted.current = true; setHint(false); flyTo(camForZone(id)); };

  // ---------- mount: size, saved state, intro flight ----------
  useEffect(() => {
    const el = shellRef.current!;
    const onResize = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    try {
      const p = JSON.parse(localStorage.getItem(POS_KEY) || "{}");
      const n = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
      if (p && typeof p === "object") setPos(p);
      if (Array.isArray(n)) setNotes(n);
    } catch { /* storage unavailable */ }
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (ready || size.w === 0) return;
    setCam(overview());
    setReady(true);
    const t = setTimeout(() => { if (!interacted.current && !embedded) flyTo(camForZone("about"), 1600); }, 1500);
    const h = setTimeout(() => setHint(false), 9000);
    return () => { clearTimeout(t); clearTimeout(h); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  useEffect(() => {
    if (!embedded) return;
    document.body.style.overflow = full ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [full, embedded]);

  // the page's "Open my desk" buttons send this event
  useEffect(() => {
    if (!embedded) return;
    const open = () => { pendingFocus.current = true; interacted.current = true; setFull(true); setHint(true); };
    window.addEventListener("open-desk", open);
    return () => window.removeEventListener("open-desk", open);
  }, [embedded]);

  // opened full screen from the phone cover: zoom to the intro card once the new size is known
  useEffect(() => {
    if (!full || !pendingFocus.current || size.w === 0) return;
    // re-armed on every resize while opening, so it uses the final size
    const t = setTimeout(() => { pendingFocus.current = false; flyTo(camForZone("about"), 900); }, 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full, size]);

  const savePos = (next: Record<string, Pt>) => {
    try { localStorage.setItem(POS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const saveNotes = (next: VisitorNote[]) => {
    try { localStorage.setItem(NOTES_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const bringToFront = (id: string) => {
    topZ.current += 1;
    setZs((z) => ({ ...z, [id]: topZ.current }));
  };

  const openItem = (id: string) => {
    const it = byId[id];
    if (!it) return;
    const t = clickTarget(it);
    if (t) setOpen(t);
  };

  // ---------- gestures ----------
  const zoomAt = useCallback((px: number, py: number, factor: number) => {
    const c = camRef.current;
    const z = clamp(c.z * factor, MIN_Z, MAX_Z);
    setCam({ z, x: px - (px - c.x) * (z / c.z), y: py - (py - c.y) * (z / c.z) });
  }, [setCam]);

  const onPointerDown = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("a,button,textarea,input,[data-nodrag],.hud,.minimap")) return;
    if (e.button === 2) return;
    interacted.current = true;
    setHint(false);
    stopAnim();
    const P = loc(e.clientX, e.clientY);
    pointers.current.set(e.pointerId, P);
    viewportRef.current?.setPointerCapture(e.pointerId);
    const itemId = (target.closest("[data-item]") as HTMLElement | null)?.dataset.item;

    if (pointers.current.size === 2) {
      if (longPress.current) clearTimeout(longPress.current);
      const [a, b] = [...pointers.current.values()];
      gesture.current = { type: "pinch", d0: Math.hypot(a.x - b.x, a.y - b.y), m0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, cam: camRef.current };
      setDragging(null);
      return;
    }
    const it = itemId ? byId[itemId] : undefined;
    const draggable = it && it.kind !== "coffee" && it.kind !== "scribble";
    if (draggable && e.pointerType !== "touch" && e.button === 0) {
      gesture.current = { type: "item", pid: e.pointerId, id: it.id, sx: P.x, sy: P.y, ox: it.x, oy: it.y, moved: false };
      return;
    }
    gesture.current = { type: "pan", pid: e.pointerId, sx: P.x, sy: P.y, cam: camRef.current, itemId: draggable ? it.id : undefined, moved: false };
    if (draggable && e.pointerType === "touch") {
      // long-press on touch picks a note up; a normal swipe pans the board
      longPress.current = window.setTimeout(() => {
        const g = gesture.current;
        if (g && g.type === "pan" && !g.moved && g.itemId) {
          const cur = byId[g.itemId];
          gesture.current = { type: "item", pid: g.pid, id: cur.id, sx: g.sx, sy: g.sy, ox: cur.x, oy: cur.y, moved: true };
          setDragging(cur.id);
          bringToFront(cur.id);
          navigator.vibrate?.(15);
        }
      }, 380);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const P = loc(e.clientX, e.clientY);
    if (lights === false && darkRef.current) {
      darkRef.current.style.setProperty("--mx", `${P.x}px`);
      darkRef.current.style.setProperty("--my", `${P.y}px`);
    }
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, P);
    const g = gesture.current;
    if (!g) return;
    if (g.type === "pinch") {
      const [a, b] = [...pointers.current.values()];
      if (!a || !b) return;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const z = clamp(g.cam.z * (d / g.d0), MIN_Z, MAX_Z);
      const wx = (g.m0.x - g.cam.x) / g.cam.z, wy = (g.m0.y - g.cam.y) / g.cam.z;
      setCam({ z, x: m.x - wx * z, y: m.y - wy * z });
      return;
    }
    if (e.pointerId !== g.pid) return;
    const dx = P.x - g.sx, dy = P.y - g.sy;
    if (g.type === "pan") {
      if (!g.moved && Math.hypot(dx, dy) > 6) {
        g.moved = true;
        if (longPress.current) clearTimeout(longPress.current);
      }
      if (g.moved) setCam({ ...g.cam, x: g.cam.x + dx, y: g.cam.y + dy });
      viewportRef.current?.classList.toggle("panning", g.moved);
    } else if (g.type === "item") {
      if (!g.moved && Math.hypot(dx, dy) > 4) {
        g.moved = true;
        setDragging(g.id);
        bringToFront(g.id);
      }
      if (g.moved) {
        const z = camRef.current.z;
        setPos((p) => ({ ...p, [g.id]: { x: g.ox + dx / z, y: g.oy + dy / z } }));
      }
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (longPress.current) clearTimeout(longPress.current);
    viewportRef.current?.classList.remove("panning");
    const g = gesture.current;
    if (g?.type === "pinch") {
      const rest = [...pointers.current.entries()][0];
      gesture.current = rest ? { type: "pan", pid: rest[0], sx: rest[1].x, sy: rest[1].y, cam: camRef.current, moved: true } : null;
      return;
    }
    if (!g || g.pid !== e.pointerId) return;
    if (g.type === "item") {
      if (g.moved) setPos((p) => { savePos(p); return p; });
      else openItem(g.id);
    } else if (g.type === "pan" && !g.moved && g.itemId && e.type === "pointerup") {
      openItem(g.itemId);
    }
    setDragging(null);
    gesture.current = null;
  };

  // wheel: mouse wheel zooms, trackpad scroll pans, pinch (ctrl+wheel) zooms
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement).closest(".hud,.minimap")) return;
      if (!fullRef.current && !e.ctrlKey && !e.metaKey) {
        // embedded in the page: let the page scroll, point at Ctrl+scroll
        setZoomTip(true);
        if (zoomTipT.current) clearTimeout(zoomTipT.current);
        zoomTipT.current = window.setTimeout(() => setZoomTip(false), 1400);
        return;
      }
      e.preventDefault();
      const P = loc(e.clientX, e.clientY);
      interacted.current = true;
      setHint(false);
      stopAnim();
      if (e.ctrlKey || e.metaKey) return zoomAt(P.x, P.y, Math.exp(-e.deltaY * 0.01));
      const trackpad = e.deltaX !== 0 || (e.deltaMode === 0 && Math.abs(e.deltaY) < 50);
      if (trackpad) {
        const c = camRef.current;
        setCam({ ...c, x: c.x - e.deltaX, y: c.y - e.deltaY });
      } else {
        zoomAt(P.x, P.y, Math.exp(-e.deltaY * 0.0016));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt, setCam, ready]);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea")) return;
      if (e.key === "Escape") { if (open) { setOpen(null); return; } setTour(null); if (embedded) setFull(false); return; }
      if (open || !fullRef.current) return;
      const c = camRef.current;
      if (e.key === "+" || e.key === "=") zoomAt(size.w / 2, size.h / 2, 1.25);
      else if (e.key === "-" || e.key === "_") zoomAt(size.w / 2, size.h / 2, 0.8);
      else if (e.key === "0") flyTo(overview());
      else if (e.key === "ArrowLeft") setCam({ ...c, x: c.x + 140 });
      else if (e.key === "ArrowRight") setCam({ ...c, x: c.x - 140 });
      else if (e.key === "ArrowUp") setCam({ ...c, y: c.y + 140 });
      else if (e.key === "ArrowDown") setCam({ ...c, y: c.y - 140 });
      else if (tour !== null && (e.key === " " || e.key === "Enter")) setTour((s) => (s === null ? null : Math.min(TOUR.length - 1, s + 1)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, tour, size, zoomAt, flyTo, overview, setCam]);

  // tour drives the camera
  useEffect(() => {
    if (tour === null) return;
    flyTo(camForZone(TOUR[tour].zone), 1100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour]);

  const tidy = () => {
    setSettling(true);
    setPos({});
    savePos({});
    setTimeout(() => setSettling(false), 700);
  };

  const pinNote = (text: string, name: string) => {
    const comp = byId["composer"];
    const n: VisitorNote = {
      id: `note-${Date.now()}`,
      text, name,
      x: comp.x + comp.w + 30 + (notes.length % 2) * 245 + Math.random() * 20,
      y: comp.y + 10 + (Math.floor(notes.length / 2) % 3) * 200 + Math.random() * 20,
      rot: Math.random() * 8 - 4,
      color: NOTE_COLORS[notes.length % NOTE_COLORS.length],
    };
    const next = [...notes, n];
    setNotes(next);
    saveNotes(next);
    bringToFront(n.id);
  };
  const removeNote = (id: string) => {
    const next = notes.filter((n) => n.id !== id);
    setNotes(next);
    saveNotes(next);
  };

  // ---------- render pieces ----------
  const startTour = () => { interacted.current = true; setHint(false); setTour(0); };

  const world = useMemo(() => (
    <>
      {items.map((it, i) => {
        const z = zs[it.id] ?? (it.kind === "coffee" || it.kind === "scribble" ? 1 : 10 + i);
        const cls = ["item", dragging === it.id && "dragging", settling && "settling", clickTarget(it) ? "clickable" : "grab", (it.kind === "coffee" || it.kind === "scribble") && "decor-wrap"].filter(Boolean).join(" ");
        return (
          <div key={it.id} className={cls} data-item={it.id} style={{ transform: `translate(${it.x}px, ${it.y}px)`, zIndex: z }}>
            <div className="item-inner" style={{ ["--r" as string]: `${it.rot}deg`, width: it.kind === "label" || it.kind === "scribble" ? undefined : it.w, animationDelay: it.kind === "visitor" ? "0ms" : `${Math.min(i * 30, 1300)}ms` }}>
              {it.pin === "pin" && <span className="pin" style={it.pinColor ? { ["--pc" as string]: it.pinColor } : undefined} />}
              {it.pin === "tape" && <span className="tape" />}
              {it.kind === "visitor" ? (
                <div className="sticky" style={{ ["--c" as string]: `var(--${it.color})` }}>
                  <button className="visitor-x" aria-label="Remove note" onClick={() => removeNote(it.id)}>×</button>
                  <p>{it.text}</p>
                  <div className="visitor-sign">— {it.ref || "a visitor"}</div>
                </div>
              ) : (
                <ItemBody item={it} onOpen={setOpen} onTour={startTour} onPin={pinNote} />
              )}
            </div>
          </div>
        );
      })}
      <svg className="strings" width={WORLD.w} height={WORLD.h} style={{ zIndex: 5 }}>
        {STRINGS.map(([a, b]) => {
          const A = byId[a], B = byId[b];
          if (!A || !B) return null;
          const ax = A.x + A.w / 2, ay = A.y + 2, bx = B.x + B.w / 2, by = B.y + 2;
          const sag = Math.hypot(bx - ax, by - ay) * 0.12;
          return <path key={a + b} d={`M${ax},${ay} Q${(ax + bx) / 2},${(ay + by) / 2 + sag} ${bx},${by}`} />;
        })}
      </svg>
    </>
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [items, zs, dragging, settling, byId]);

  // active zone = the one under the screen centre
  const cx = (size.w / 2 - cam.x) / cam.z, cy = (size.h / 2 - cam.y) / cam.z;
  const activeZone = cam.z > 0.4 ? ZONES.find((z) => cx >= z.x && cx <= z.x + z.w && cy >= z.y && cy <= z.y + z.h)?.id : undefined;

  const mmS = 210 / WORLD.w;

  return (
    <div ref={shellRef} className={`board-shell ${embedded ? "embedded" : ""} ${full ? "full" : ""}`}>
      <div
        ref={viewportRef}
        className="viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          backgroundPosition: `${cam.x}px ${cam.y}px, ${cam.x}px ${cam.y}px`,
          backgroundSize: `${260 * cam.z}px ${260 * cam.z}px, ${180 * cam.z * 3}px ${180 * cam.z * 3}px`,
        }}
      >
        {ready && (
          <div className="world" style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.z})` }}>
            {world}
          </div>
        )}
      </div>
      <div className="vignette" />
      {!lights && <div ref={darkRef} className="darkness" />}

      {/* HUD */}
      <nav className="hud top-left" aria-label="Board sections">
        <button className="brand" onClick={() => flyTo(overview())} title="Zoom out to the whole board">{embedded ? "My desk" : "Jai Vishnu"}</button>
        <div className="tabs">
          {embedded && full && (
            <button className="tab back-tab" style={{ ["--c" as string]: "var(--burgundy)", ["--r" as string]: "-2deg" }} onClick={() => { setTour(null); setFull(false); }}>
              ← Back to portfolio
            </button>
          )}
          {ZONES.map((z, i) => (
            <button
              key={z.id}
              className={`tab ${activeZone === z.id ? "active" : ""}`}
              style={{ ["--c" as string]: TAB_COLORS[i % TAB_COLORS.length], ["--r" as string]: `${i % 2 ? 1.5 : -1.5}deg` }}
              onClick={() => goZone(z.id)}
            >
              {z.label}
            </button>
          ))}
        </div>
      </nav>
      <div className="hud top-right toolcard">
        <button className="tool tour" onClick={startTour}><Icon d="M7 5v14l11-7z" fill />Tour</button>
        <span className="sep" />
        <button className={`tool ${lights ? "" : "on"}`} title={lights ? "Lights off" : "Lights on"} aria-label="Toggle lights" onClick={() => setLights((l) => !l)}>
          <Icon d={lights ? "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" : "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"} />
        </button>
        <button className="tool" title="Tidy up (reset notes)" aria-label="Tidy up" onClick={tidy}><Icon d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" /></button>
        <span className="sep" />
        <button className="tool" aria-label="Zoom out" onClick={() => zoomAt(size.w / 2, size.h / 2, 0.8)}><Icon d="M5 12h14" /></button>
        <span className="zoomlabel">{Math.round(cam.z * 100)}%</span>
        <button className="tool" aria-label="Zoom in" onClick={() => zoomAt(size.w / 2, size.h / 2, 1.25)}><Icon d="M12 5v14M5 12h14" /></button>
        {embedded && (
          <>
            <span className="sep" />
            <button className="tool" title={full ? "Exit full screen" : "Full screen"} aria-label={full ? "Exit full screen" : "Full screen"} onClick={() => setFull((f) => !f)}>
              <Icon d={full ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
            </button>
          </>
        )}
      </div>

      {ready && (
        <svg
          className="minimap"
          width={WORLD.w * mmS}
          height={WORLD.h * mmS}
          viewBox={`0 0 ${WORLD.w} ${WORLD.h}`}
          onClick={(e) => {
            const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
            const wx = (e.clientX - r.left) / mmS, wy = (e.clientY - r.top) / mmS;
            const c = camRef.current;
            flyTo({ z: c.z, x: size.w / 2 - wx * c.z, y: size.h / 2 - wy * c.z }, 600);
          }}
        >
          {items.filter((i) => i.kind !== "coffee" && i.kind !== "scribble").map((i) => (
            <rect key={i.id} x={i.x} y={i.y} width={i.w} height={i.h} rx={10}
              fill={i.kind === "sticky" || i.kind === "skill" || i.kind === "visitor" || i.kind === "composer" ? `var(--${i.color || "yellow"})` : i.kind === "gh" ? "#0d1117" : i.kind === "label" ? "#1f1a17" : "#e9dfcc"} />
          ))}
          <rect className="vp" x={-cam.x / cam.z} y={-cam.y / cam.z} width={size.w / cam.z} height={size.h / cam.z} rx={20} />
        </svg>
      )}

      <div className={`hint ${hint && tour === null ? "" : "gone"}`}>
        <span className="desk">🖱️ drag to move</span>
        <span className="desk"><kbd>scroll</kbd> zoom</span>
        <span className="desk">✋ drag any note</span>
        <span className="touch">👆 swipe to move · pinch to zoom · hold a note to lift it</span>
      </div>

      {tour !== null && (
        <div className="tourcard" role="dialog" aria-label="Board tour">
          <div className="step">TOUR · {tour + 1} / {TOUR.length}</div>
          {TOUR[tour].text}
          <div className="nav">
            <button className="btn" onClick={() => setTour(null)}>Explore myself</button>
            {tour > 0 && <button className="btn" onClick={() => setTour(tour - 1)}>← Back</button>}
            {tour < TOUR.length - 1
              ? <button className="btn primary" onClick={() => setTour(tour + 1)}>Next →</button>
              : <button className="btn primary" onClick={() => { setTour(null); flyTo(overview()); }}>See it all</button>}
          </div>
        </div>
      )}

      {embedded && !full && (
        <button className="desk-cover" onClick={() => { pendingFocus.current = true; setFull(true); setHint(true); }}>
          <span>Tap to open my desk</span>
        </button>
      )}
      {zoomTip && !full && <div className="zoomtip">Hold Ctrl and scroll to zoom, or open full screen ⤢</div>}

      {open && <Folder openKey={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

const TAB_COLORS = ["#f6d3dc", "#fffaf3", "#e9b0c0", "#efe2d2", "#ead8c7", "#fffaf3", "#f6d3dc", "#e9b0c0"];

function Icon({ d, fill }: { d: string; fill?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export function Folder({ openKey, onClose }: { openKey: string; onClose: () => void }) {
  const [kind, id] = openKey.split(":");
  let tab = "", title = "", kicker = "", meta = "", bullets: string[] = [], stack: string[] = [], link: { href: string; label: string } | null = null;
  if (kind === "project") {
    const p = projects.find((x) => x.id === id)!;
    tab = "case file · project"; title = p.name; kicker = p.kicker; bullets = p.bullets; stack = p.stack;
    meta = p.status ? `status: ${p.status}` : "";
    link = { href: p.repo, label: "View on GitHub ↗" };
  } else {
    const j = experience.find((x) => x.id === id)!;
    tab = "case file · experience"; title = j.org; kicker = j.role; bullets = j.bullets; stack = j.stack;
    meta = `${j.when} · ${j.where}`;
    if (j.url) link = { href: j.url, label: `${j.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗` };
  }
  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div className="folder" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <span className="tab">{tab}</span>
        <button className="close" aria-label="Close" onClick={onClose}>×</button>
        <div className="sheet">
          <h2>{title}</h2>
          <p className="k">{kicker}</p>
          {meta && <div className="meta">{meta}</div>}
          <ul>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          <div className="chips" style={{ marginBottom: 18 }}>{stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
          <div className="btnrow">
            {link && <a className="btn primary" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>}
            <a className="btn" href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${title}`)}`}>Ask me about it</a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

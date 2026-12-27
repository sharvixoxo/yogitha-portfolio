const { useState, useEffect, useRef, useCallback } = React;

const STORAGE_KEY = "yogitha_portfolio_16bit_v1";

const WORLD_WIDTH = 2200;

const BLOCKS = [
  { id: "about", label: "ABOUT", short: "01", color: "#a855f7", glow: "rgba(168,85,247,0.55)", x: 300, y: 170 },
  { id: "projects", label: "PROJECTS", short: "02", color: "#22d3ee", glow: "rgba(34,211,238,0.55)", x: 700, y: 210 },
  { id: "certificates", label: "CERTS", short: "03", color: "#fbbf24", glow: "rgba(251,191,36,0.55)", x: 1120, y: 180 },
  { id: "experience", label: "EXP", short: "04", color: "#34d399", glow: "rgba(52,211,153,0.55)", x: 1520, y: 215 },
  { id: "contact", label: "CONTACT", short: "05", color: "#ff5ca8", glow: "rgba(255,92,168,0.55)", x: 1920, y: 175 }
];

const LEDGES = [
  { x: 160, y: 95, w: 120 },
  { x: 480, y: 120, w: 130 },
  { x: 890, y: 110, w: 140 },
  { x: 1300, y: 125, w: 130 },
  { x: 1700, y: 105, w: 130 }
];

function cloneDefault() {
  return JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
}

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefault();
    const parsed = JSON.parse(raw);
    return { ...cloneDefault(), ...parsed };
  } catch {
    return cloneDefault();
  }
}

/* Hook to resolve an IndexedDB file ID into an object URL */
function useFileUrl(fileId) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    let active = true;
    let objUrl = "";
    if (!fileId) {
      setUrl("");
      return;
    }
    window.PortfolioFiles.getFile(fileId).then((blob) => {
      if (!active || !blob) return;
      objUrl = URL.createObjectURL(blob);
      setUrl(objUrl);
    });
    return () => {
      active = false;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  }, [fileId]);
  return url;
}

/* Original 16-bit Pixel-Art Mascot SVG (bangs, long hair, doe eyes, plumpy lips, big hoops, Y2K outfit) */
function PixelYogithaMascot({ customMascotId, size = 128, facing = "right", className = "" }) {
  const customUrl = useFileUrl(customMascotId);
  const flip = facing === "left" ? "scaleX(-1)" : "none";

  if (customUrl) {
    return (
      <img
        src={customUrl}
        alt="Yogitha mascot"
        style={{ width: size, height: size, transform: flip }}
        className={`object-contain pixelated select-none ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 36"
      shapeRendering="crispEdges"
      style={{ transform: flip }}
      className={`pixelated select-none drop-shadow-[0_6px_0_rgba(7,8,20,0.65)] ${className}`}
      aria-label="Yogitha 16-bit pixel mascot"
    >
      {/* Back long hair (shoulder to waist) */}
      <rect x="8" y="6" width="16" height="19" fill="#18122b" />
      <rect x="7" y="9" width="2" height="17" fill="#18122b" />
      <rect x="23" y="9" width="2" height="17" fill="#18122b" />
      <rect x="8" y="23" width="3" height="3" fill="#2d1f4d" />
      <rect x="21" y="23" width="3" height="3" fill="#2d1f4d" />

      {/* Face / Skin */}
      <rect x="10" y="7" width="12" height="10" fill="#e8b89a" />
      <rect x="11" y="16" width="10" height="1" fill="#d99f82" />
      {/* Neck */}
      <rect x="14" y="17" width="4" height="2" fill="#d99f82" />

      {/* Hair top + wispy bangs */}
      <rect x="9" y="3" width="14" height="4" fill="#1f1538" />
      <rect x="11" y="2" width="10" height="2" fill="#2d1f4d" />
      <rect x="9" y="7" width="3" height="2" fill="#1f1538" />
      <rect x="13" y="7" width="2" height="2" fill="#1f1538" />
      <rect x="16" y="7" width="2" height="2" fill="#1f1538" />
      <rect x="19" y="7" width="4" height="2" fill="#1f1538" />
      {/* Hair highlight */}
      <rect x="12" y="4" width="6" height="1" fill="#4c3575" />

      {/* Big gold hoop earrings */}
      <rect x="8" y="12" width="2" height="1" fill="#fbbf24" />
      <rect x="7" y="13" width="1" height="3" fill="#fbbf24" />
      <rect x="8" y="16" width="2" height="1" fill="#f59e0b" />
      <rect x="22" y="12" width="2" height="1" fill="#fbbf24" />
      <rect x="24" y="13" width="1" height="3" fill="#fbbf24" />
      <rect x="22" y="16" width="2" height="1" fill="#f59e0b" />

      {/* Expressive doe eyes */}
      <rect x="11" y="10" width="3" height="3" fill="#0f0a1f" />
      <rect x="12" y="10" width="1" height="1" fill="#ffffff" />
      <rect x="18" y="10" width="3" height="3" fill="#0f0a1f" />
      <rect x="19" y="10" width="1" height="1" fill="#ffffff" />
      {/* Lashes */}
      <rect x="10" y="10" width="1" height="1" fill="#0f0a1f" />
      <rect x="21" y="10" width="1" height="1" fill="#0f0a1f" />

      {/* Subtle blush */}
      <rect x="10" y="13" width="2" height="1" fill="#f472b6" opacity="0.65" />
      <rect x="20" y="13" width="2" height="1" fill="#f472b6" opacity="0.65" />

      {/* Plumpy lips */}
      <rect x="14" y="14" width="4" height="2" fill="#e11d74" />
      <rect x="15" y="14" width="2" height="1" fill="#fb7185" />

      {/* Y2K Cropped Top + Jacket */}
      <rect x="11" y="19" width="10" height="4" fill="#ff5ca8" />
      <rect x="13" y="20" width="6" height="2" fill="#f8fafc" opacity="0.2" />
      {/* Cropped purple zip jacket sides */}
      <rect x="9" y="19" width="3" height="5" fill="#7c3aed" />
      <rect x="20" y="19" width="3" height="5" fill="#7c3aed" />
      {/* Arms */}
      <rect x="8" y="20" width="2" height="4" fill="#e8b89a" />
      <rect x="22" y="20" width="2" height="4" fill="#e8b89a" />
      {/* Tiny midriff hint */}
      <rect x="12" y="23" width="8" height="1" fill="#e8b89a" />

      {/* Baggy Y2K Cargo Pants (cyan-slate) */}
      <rect x="10" y="24" width="12" height="2" fill="#1e293b" />
      <rect x="9" y="26" width="6" height="7" fill="#334155" />
      <rect x="17" y="26" width="6" height="7" fill="#334155" />
      {/* Cargo pockets */}
      <rect x="9" y="28" width="2" height="3" fill="#475569" />
      <rect x="21" y="28" width="2" height="3" fill="#475569" />
      {/* Waistband highlight */}
      <rect x="10" y="24" width="12" height="1" fill="#22d3ee" />

      {/* Chunky Y2K Sneakers */}
      <rect x="8" y="33" width="7" height="2" fill="#f8fafc" />
      <rect x="9" y="32" width="5" height="1" fill="#ff5ca8" />
      <rect x="17" y="33" width="7" height="2" fill="#f8fafc" />
      <rect x="18" y="32" width="5" height="1" fill="#ff5ca8" />
    </svg>
  );
}

/* Deep twilight retro sky backdrop with twinkling stars & parallax clouds */
function RetroBackdrop() {
  const stars = [
    [6, 12, "2.8s", "0s"], [14, 24, "3.6s", "0.5s"], [22, 8, "2.4s", "1s"],
    [33, 18, "4s", "0.2s"], [44, 9, "3.1s", "1.4s"], [56, 22, "2.9s", "0.8s"],
    [67, 11, "3.7s", "0.3s"], [78, 19, "2.5s", "1.1s"], [89, 7, "3.3s", "0.6s"],
    [94, 28, "3.8s", "0.9s"], [11, 38, "3.2s", "0.4s"], [49, 31, "2.7s", "1.2s"],
    [73, 35, "3.5s", "0.1s"], [28, 30, "2.9s", "1.5s"]
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 pixel-grid-overlay" />
      {stars.map(([left, top, dur, delay], i) => (
        <span
          key={i}
          className="star-dot absolute w-1.5 h-1.5 bg-cyan-200/80"
          style={{ left: `${left}%`, top: `${top}%`, "--dur": dur, "--delay": delay }}
        />
      ))}
      {/* Pixel clouds */}
      <div className="cloud-drift absolute top-[14%] opacity-20" style={{ "--dur": "58s", "--delay": "-8s" }}>
        <svg width="110" height="36" viewBox="0 0 22 7" shapeRendering="crispEdges">
          <rect x="4" y="2" width="14" height="3" fill="#c4b5fd" />
          <rect x="6" y="0" width="8" height="2" fill="#e0e7ff" />
          <rect x="1" y="4" width="20" height="3" fill="#818cf8" />
        </svg>
      </div>
      <div className="cloud-drift absolute top-[26%] opacity-15" style={{ "--dur": "72s", "--delay": "-28s" }}>
        <svg width="90" height="30" viewBox="0 0 18 6" shapeRendering="crispEdges">
          <rect x="3" y="1" width="11" height="3" fill="#67e8f9" />
          <rect x="1" y="3" width="16" height="3" fill="#38bdf8" />
        </svg>
      </div>
    </div>
  );
}

/* Top HUD bar */
function TopBar({ screen, visited, activeBlock, onJumpBlock, editMode, setEditMode, quickView, setQuickView, onGoHome }) {
  const [muted, setMuted] = useState(() => (window.RetroSFX ? window.RetroSFX.isMuted() : false));
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 py-3 flex items-center justify-between gap-2 bg-[#070814]/80 backdrop-blur-md border-b border-indigo-400/20">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onGoHome}
          className="font-silk text-xs sm:text-sm text-cyan-300 hover:text-pink-400 transition-colors whitespace-nowrap"
          title="Back to Start Screen"
        >
          ★ YOGITHA.DEV
        </button>

        {screen === "level" && !quickView && (
          <div className="hidden md:flex items-center gap-1.5 pl-3 border-l border-slate-700">
            <span className="font-pixel text-[10px] text-amber-300 mr-2">
              BLOCKS: {visited.size}/5
            </span>
            {BLOCKS.map((b) => {
              const isDone = visited.has(b.id);
              const isCurrent = activeBlock === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => onJumpBlock(b.id)}
                  className={`font-silk text-[10px] px-2.5 py-1 rounded border transition-all ${
                    isCurrent
                      ? "bg-indigo-500/40 border-cyan-300 text-white"
                      : isDone
                      ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/25"
                      : "bg-slate-900/70 border-slate-700 text-slate-300 hover:border-indigo-400"
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            if (window.RetroSFX) setMuted(window.RetroSFX.toggleMute());
          }}
          className="font-silk text-[10px] sm:text-xs px-2.5 py-1.5 rounded border bg-slate-900/80 text-slate-200 border-slate-600 hover:border-cyan-400 transition-all"
          title="Toggle Retro Sound Effects"
        >
          {muted ? "🔇" : "🔊"}
        </button>
        <button
          onClick={() => {
            window.RetroSFX?.click();
            setQuickView((v) => !v);
          }}
          className={`font-silk text-[10px] sm:text-xs px-3 py-1.5 rounded border transition-all ${
            quickView
              ? "bg-cyan-400 text-slate-950 border-cyan-200"
              : "bg-slate-900/80 text-cyan-200 border-cyan-400/40 hover:bg-cyan-400/15"
          }`}
        >
          {quickView ? "Arcade Mode" : "Quick View"}
        </button>
      </div>
    </header>
  );
}

/* Edit Mode Backup Toolbar */
function EditToolbar({ onExport, onImport, onReset }) {
  const fileRef = useRef(null);
  return (
    <div className="fixed bottom-3 right-3 z-50 flex flex-wrap items-center gap-2 px-3 py-2 rounded-lg bg-[#14112e]/95 border border-amber-400/60 shadow-[0_8px_30px_rgba(0,0,0,0.65)] backdrop-blur-md">
      <span className="font-silk text-[10px] text-amber-300 mr-1">EDIT MODE</span>
      <button
        onClick={onExport}
        className="text-xs px-2.5 py-1 rounded bg-indigo-500/25 border border-indigo-400/50 text-indigo-100 hover:bg-indigo-500/40"
      >
        Export JSON
      </button>
      <button
        onClick={() => fileRef.current?.click()}
        className="text-xs px-2.5 py-1 rounded bg-cyan-500/25 border border-cyan-400/50 text-cyan-100 hover:bg-cyan-500/40"
      >
        Import JSON
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onImport(f);
          e.target.value = "";
        }}
      />
      <button
        onClick={onReset}
        className="text-xs px-2.5 py-1 rounded bg-rose-500/20 border border-rose-400/50 text-rose-200 hover:bg-rose-500/35"
      >
        Reset Defaults
      </button>
    </div>
  );
}

/* Reusable Thumbnail Display for Projects */
function ProjectThumbnail({ thumbnailId, accent }) {
  const url = useFileUrl(thumbnailId);
  if (url) {
    return <img src={url} alt="Project preview" className="w-full h-36 object-cover rounded-lg border border-slate-700" />;
  }
  return (
    <div
      className="w-full h-36 rounded-lg border border-slate-700/80 flex items-center justify-center relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${accent}22, #0f132a 70%)` }}
    >
      <div className="pixel-grid-overlay absolute inset-0 opacity-60" />
      <span className="font-silk text-xs tracking-wider px-3 py-1 rounded border" style={{ color: accent, borderColor: `${accent}66` }}>
        PROJECT
      </span>
    </div>
  );
}

/* Main App */
function App() {
  const [data, setData] = useState(loadSavedData);
  const [screen, setScreen] = useState("start"); // start | select | level
  const [quickView, setQuickView] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [activeBlock, setActiveBlock] = useState(null);
  const [visited, setVisited] = useState(() => new Set());
  const [toast, setToast] = useState("");
  const [bumpedBlock, setBumpedBlock] = useState(null);

  // Side-scrolling platformer player physics (world pixels)
  const [player, setPlayer] = useState({ x: 120, y: 0, vy: 0, facing: "right" });
  const [viewportW, setViewportW] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1200));
  const keysRef = useRef({});
  const playerRef = useRef(player);
  playerRef.current = player;

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const cameraX = Math.max(0, Math.min(WORLD_WIDTH - viewportW, player.x - viewportW * 0.42));

  // Load published portfolio data from Supabase if configured
  useEffect(() => {
    if (!window.isSupabaseConfigured || !window.isSupabaseConfigured() || !window.supabase) return;
    const cfg = window.SUPABASE_CONFIG;
    const client = window.supabase.createClient(cfg.url, cfg.anonKey);
    client
      .from(cfg.table)
      .select("data")
      .eq("id", cfg.rowId)
      .maybeSingle()
      .then(({ data: row }) => {
        if (row && row.data) {
          setData({ ...cloneDefault(), ...row.data });
        }
      });
  }, []);

  // Persist to localStorage whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  }, []);

  const openBlock = useCallback((id) => {
    window.RetroSFX?.block();
    setBumpedBlock(id);
    setTimeout(() => setBumpedBlock(null), 380);
    setVisited((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setActiveBlock(id);
  }, []);

  // Keyboard movement loop when inside the side-scrolling platformer level
  useEffect(() => {
    if (screen !== "level" || quickView || activeBlock) return;

    const onDown = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space", " "].includes(e.key)) e.preventDefault();
      keysRef.current[e.key.toLowerCase()] = true;
      if ([" ", "arrowup", "w"].includes(e.key.toLowerCase()) && playerRef.current.vy === 0) {
        setPlayer((p) => ({ ...p, vy: 14.5 }));
      }
    };
    const onUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);

    let raf;
    const step = () => {
      setPlayer((p) => {
        let { x, y, vy, facing } = p;
        const left = keysRef.current["arrowleft"] || keysRef.current["a"];
        const right = keysRef.current["arrowright"] || keysRef.current["d"];
        if (left) { x -= 7.5; facing = "left"; }
        if (right) { x += 7.5; facing = "right"; }
        x = Math.max(48, Math.min(WORLD_WIDTH - 48, x));

        const prevY = y;
        let grounded = false;

        if (y > 0 || vy !== 0) {
          y += vy;
          vy -= 0.72;
        }

        // Land on decorative brick ledges when falling
        if (vy <= 0) {
          for (const l of LEDGES) {
            if (x > l.x - 18 && x < l.x + l.w + 18 && prevY >= l.y - 6 && y <= l.y) {
              y = l.y;
              vy = 0;
              grounded = true;
              break;
            }
          }
        }

        if (!grounded && y <= 0) {
          y = 0;
          vy = 0;
        }

        // Bump glowing checkpoint blocks from below
        if (vy > 0) {
          for (const b of BLOCKS) {
            if (Math.abs(x - b.x) < 48 && y + 76 >= b.y && prevY + 76 <= b.y + 40) {
              openBlock(b.id);
              vy = -2.5;
              break;
            }
          }
        }
        return { x, y, vy, facing };
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      cancelAnimationFrame(raf);
    };
  }, [screen, quickView, activeBlock, openBlock]);

  const moveBy = (dx) => {
    setPlayer((p) => ({
      ...p,
      x: Math.max(48, Math.min(WORLD_WIDTH - 48, p.x + dx)),
      facing: dx < 0 ? "left" : "right"
    }));
  };

  const triggerJump = () => {
    window.RetroSFX?.jump();
    setPlayer((p) => (p.vy === 0 ? { ...p, vy: 14.5 } : p));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yogitha-portfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported backup JSON!");
  };

  const handleImport = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        setData({ ...cloneDefault(), ...parsed });
        showToast("Imported portfolio JSON!");
      } catch {
        showToast("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const handleReset = async () => {
    if (!window.confirm("Reset all portfolio edits and uploaded files back to defaults?")) return;
    localStorage.removeItem(STORAGE_KEY);
    await window.PortfolioFiles.clearAllFiles();
    setData(cloneDefault());
    showToast("Reset to defaults.");
  };

  const handleFileUpload = async (file, onDone) => {
    if (!file) return;
    const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    await window.PortfolioFiles.saveFile(id, file);
    onDone(id, file.name);
    showToast(`Saved ${file.name}`);
  };

  const resumeUrl = useFileUrl(data.about.resumeFileId);

  return (
    <div className="min-h-screen relative flex flex-col">
      <RetroBackdrop />

      <TopBar
        screen={screen}
        visited={visited}
        activeBlock={activeBlock}
        onJumpBlock={(id) => {
          const blk = BLOCKS.find((b) => b.id === id);
          if (blk) setPlayer((p) => ({ ...p, x: blk.x }));
          openBlock(id);
        }}
        editMode={editMode}
        setEditMode={setEditMode}
        quickView={quickView}
        setQuickView={setQuickView}
        onGoHome={() => { setQuickView(false); setActiveBlock(null); setScreen("start"); }}
      />

      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] font-silk text-xs px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 shadow-lg">
          {toast}
        </div>
      )}

      {editMode && (
        <EditToolbar onExport={handleExport} onImport={handleImport} onReset={handleReset} />
      )}

      <main className="relative z-10 flex-1 pt-16 flex flex-col">
        {quickView ? (
          <QuickView
            data={data}
            setData={setData}
            editMode={editMode}
            resumeUrl={resumeUrl}
            onFileUpload={handleFileUpload}
            showToast={showToast}
          />
        ) : screen === "start" ? (
          /* ================= 1. START SCREEN ================= */
          <section className="flex-1 flex flex-col items-center justify-center px-4 py-12 text-center">
            <div className="float-idle mb-6">
              <PixelYogithaMascot customMascotId={data.identity.customMascotId} size={112} />
            </div>

            {editMode ? (
              <div className="w-full max-w-xl space-y-3 mb-8 krillion-card p-5 rounded-xl text-left">
                <label className="block">
                  <span className="text-[11px] font-silk text-amber-300">HERO TITLE</span>
                  <input
                    className="w-full mt-1 px-3 py-2 rounded bg-slate-900 border border-slate-600 text-white font-pixel text-xs"
                    value={data.identity.heroTitle}
                    onChange={(e) => setData((d) => ({ ...d, identity: { ...d.identity, heroTitle: e.target.value } }))}
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-silk text-amber-300">SUBTITLE</span>
                  <input
                    className="w-full mt-1 px-3 py-2 rounded bg-slate-900 border border-slate-600 text-cyan-200 text-sm"
                    value={data.identity.heroSubtitle}
                    onChange={(e) => setData((d) => ({ ...d, identity: { ...d.identity, heroSubtitle: e.target.value } }))}
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-silk text-amber-300">TAGLINE</span>
                  <input
                    className="w-full mt-1 px-3 py-2 rounded bg-slate-900 border border-slate-600 text-slate-200 text-sm"
                    value={data.identity.heroTagline}
                    onChange={(e) => setData((d) => ({ ...d, identity: { ...d.identity, heroTagline: e.target.value } }))}
                  />
                </label>
              </div>
            ) : (
              <>
                <h1 className="hero-pixel-title font-pixel text-2xl sm:text-4xl md:text-5xl text-white leading-relaxed mb-4 max-w-4xl">
                  {data.identity.heroTitle}
                </h1>
                <p className="font-silk text-sm sm:text-base text-cyan-300 tracking-wide mb-3">
                  {data.identity.heroSubtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-300/90 max-w-xl mb-10">
                  {data.identity.heroTagline}
                </p>
              </>
            )}

            <button
              onClick={() => {
                window.RetroSFX?.start();
                setScreen("select");
              }}
              className="arcade-btn font-pixel text-sm sm:text-base px-8 py-4 rounded-md bg-gradient-to-b from-pink-400 to-pink-600 text-white"
            >
              START GAME
            </button>

            <p className="mt-8 font-silk text-[11px] text-slate-400">
              Use Arrow Keys / WASD · Or click blocks directly
            </p>
          </section>
        ) : screen === "select" ? (
          /* ================= 2. CHARACTER SELECT ================= */
          <section className="flex-1 flex flex-col items-center justify-center px-4 py-12 text-center">
            <p className="font-pixel text-xs sm:text-sm text-cyan-300 mb-6 tracking-widest">
              SELECT CHARACTER
            </p>

            <div
              onClick={() => {
                if (!editMode) {
                  window.RetroSFX?.select();
                  setScreen("level");
                }
              }}
              className="krillion-card group rounded-2xl p-8 w-full max-w-xs cursor-pointer border-2 border-indigo-400/50 hover:border-pink-400 transition-all hover:-translate-y-2 hover:shadow-[0_0_45px_rgba(255,92,168,0.35)]"
            >
              <div className="flex justify-center mb-5 py-4 rounded-xl bg-gradient-to-b from-indigo-950/80 to-slate-950/80 border border-indigo-500/30">
                <PixelYogithaMascot
                  customMascotId={data.identity.customMascotId}
                  size={140}
                  className="group-hover:scale-110 transition-transform"
                />
              </div>

              {editMode ? (
                <div className="space-y-3 text-left">
                  <input
                    className="w-full px-3 py-1.5 rounded bg-slate-900 border border-slate-600 text-white font-pixel text-xs text-center"
                    value={data.identity.name}
                    onChange={(e) => setData((d) => ({ ...d, identity: { ...d.identity, name: e.target.value } }))}
                  />
                  <label className="block text-center text-xs px-3 py-2 rounded bg-amber-400/20 border border-amber-400/50 text-amber-200 cursor-pointer hover:bg-amber-400/30">
                    Upload Custom PNG/GIF Sprite
                    <input
                      type="file"
                      accept="image/png,image/gif,image/webp"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], (id, name) =>
                          setData((d) => ({
                            ...d,
                            identity: { ...d.identity, customMascotId: id, customMascotName: name }
                          }))
                        )
                      }
                    />
                  </label>
                  {data.identity.customMascotId && (
                    <button
                      onClick={() =>
                        setData((d) => ({
                          ...d,
                          identity: { ...d.identity, customMascotId: "", customMascotName: "" }
                        }))
                      }
                      className="w-full text-[11px] text-rose-300 hover:underline"
                    >
                      Use Default 16-bit Sprite
                    </button>
                  )}
                  <button
                    onClick={() => setScreen("level")}
                    className="arcade-btn w-full font-pixel text-xs py-3 rounded bg-gradient-to-b from-cyan-400 to-indigo-600 text-white"
                  >
                    ENTER LEVEL
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-pixel text-lg text-white mb-2">{data.identity.name}</h2>
                  <p className="font-silk text-[11px] text-pink-300">{data.identity.heroSubtitle}</p>
                  <div className="mt-5 font-silk text-[10px] text-cyan-200/80 group-hover:text-cyan-200">
                    ▶ CLICK TO START LEVEL
                  </div>
                </>
              )}
            </div>
          </section>
        ) : (
          /* ================= 3. MAIN SIDE-SCROLLING PLATFORMER LEVEL ================= */
          <section className="flex-1 relative flex flex-col justify-end overflow-hidden min-h-[calc(100vh-4rem)]">
            {/* Level hint */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-center px-4 z-20 pointer-events-none">
              <p className="font-silk text-[11px] sm:text-xs text-slate-300/90">
                STAGE 1-1 · Run right to scroll ·{" "}
                <span className="text-amber-300">BLOCKS: {visited.size}/5</span>
              </p>
            </div>

            {/* Parallax distant pixel skyline */}
            <div
              className="absolute bottom-20 left-0 right-0 h-40 pointer-events-none opacity-25 flex items-end gap-6"
              style={{ transform: `translateX(${-cameraX * 0.25}px)`, width: `${WORLD_WIDTH}px` }}
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-indigo-950 border-t-2 border-indigo-400/40 shrink-0"
                  style={{ width: `${56 + (i % 3) * 28}px`, height: `${48 + (i * 29) % 100}px` }}
                />
              ))}
            </div>

            {/* Scrolling Playfield */}
            <div className="relative w-full h-[58vh] min-h-[380px] flex-1 overflow-hidden">
              <div
                className="absolute bottom-0 left-0 h-full will-change-transform"
                style={{
                  width: `${WORLD_WIDTH}px`,
                  transform: `translateX(${-cameraX}px)`
                }}
              >
                {/* Brick stepping ledges */}
                {LEDGES.map((l, i) => (
                  <div
                    key={i}
                    className="brick-platform absolute h-5 rounded-sm"
                    style={{ left: `${l.x}px`, bottom: `${l.y - 20}px`, width: `${l.w}px` }}
                  />
                ))}

                {/* 5 Elevated Checkpoint Blocks */}
                {BLOCKS.map((b) => {
                  const isVisited = visited.has(b.id);
                  const isBumped = bumpedBlock === b.id;
                  return (
                    <div
                      key={b.id}
                      className="absolute -translate-x-1/2 flex flex-col items-center"
                      style={{ left: `${b.x}px`, bottom: `${b.y}px` }}
                    >
                      <button
                        onClick={() => {
                          setPlayer((p) => ({ ...p, x: b.x }));
                          openBlock(b.id);
                        }}
                        style={{
                          backgroundColor: isVisited ? "#1e293b" : b.color,
                          "--blk-glow": b.glow
                        }}
                        className={`checkpoint-block w-20 h-20 rounded-md flex flex-col items-center justify-center cursor-pointer ${
                          isBumped ? "block-bumped" : ""
                        }`}
                      >
                        <span
                          className={`font-pixel text-lg ${
                            isVisited ? "text-emerald-300" : "text-slate-950"
                          }`}
                        >
                          {isVisited ? "✓" : "?"}
                        </span>
                        <span
                          className={`font-silk text-[9px] mt-1 font-bold ${
                            isVisited ? "text-slate-300" : "text-slate-950/85"
                          }`}
                        >
                          {b.label}
                        </span>
                      </button>
                    </div>
                  );
                })}

                {/* Player Mascot */}
                <div
                  className="absolute -translate-x-1/2 pointer-events-none"
                  style={{
                    left: `${player.x}px`,
                    bottom: `${Math.max(0, player.y)}px`
                  }}
                >
                  <PixelYogithaMascot
                    customMascotId={data.identity.customMascotId}
                    size={84}
                    facing={player.facing}
                  />
                  {/* Ground shadow */}
                  <div
                    className="mx-auto mt-1 h-2 rounded-full bg-black/45 transition-all"
                    style={{ width: `${Math.max(24, 54 - player.y * 0.15)}px` }}
                  />
                </div>
              </div>
            </div>

            {/* Ground floor with scrolling tiles */}
            <div className="ground-floor w-full h-24 sm:h-20 relative flex items-center justify-center px-4 overflow-hidden">
              <div className="flex items-center gap-3 z-10">
                <button
                  onClick={() => moveBy(-120)}
                  className="arcade-btn font-pixel text-xs px-4 py-2.5 rounded bg-slate-800 text-white"
                  aria-label="Move Left"
                >
                  ◀
                </button>
                <button
                  onClick={triggerJump}
                  className="arcade-btn font-pixel text-xs px-6 py-2.5 rounded bg-gradient-to-b from-pink-400 to-pink-600 text-white"
                >
                  JUMP
                </button>
                <button
                  onClick={() => moveBy(120)}
                  className="arcade-btn font-pixel text-xs px-4 py-2.5 rounded bg-slate-800 text-white"
                  aria-label="Move Right"
                >
                  ▶
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ================= BLOCK MODAL OVERLAY ================= */}
      {activeBlock && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveBlock(null);
          }}
        >
          <div className="krillion-card modal-animate w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setActiveBlock(null)}
              className="sticky top-0 float-right font-silk text-xs px-3 py-1.5 rounded bg-slate-800 border border-slate-600 text-slate-200 hover:border-pink-400 hover:text-white"
            >
              ✕ CLOSE
            </button>

            <SectionContent
              sectionId={activeBlock}
              data={data}
              setData={setData}
              editMode={editMode}
              resumeUrl={resumeUrl}
              onFileUpload={handleFileUpload}
              showToast={showToast}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* Shared Section Content (used in both Overlay Modals and Quick View) */
function SectionContent({ sectionId, data, setData, editMode, resumeUrl, onFileUpload, showToast }) {
  const [newSkill, setNewSkill] = useState({ label: "", category: "AI/ML" });
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactBusy, setContactBusy] = useState(false);
  const [contactError, setContactError] = useState("");

  if (sectionId === "about") {
    return (
      <div className="space-y-6">
        <div>
          <span className="font-silk text-[11px] text-purple-300 tracking-wider">BLOCK 01</span>
          <h2 className="font-pixel text-lg sm:text-xl text-white mt-1">{data.about.heading}</h2>
        </div>

        {/* Bio paragraphs */}
        <div className="space-y-3 text-slate-200 leading-relaxed">
          {data.about.paragraphs.map((p, idx) =>
            editMode ? (
              <textarea
                key={idx}
                rows={3}
                className="w-full p-3 rounded-lg bg-slate-900 border border-slate-600 text-sm text-white"
                value={p}
                onChange={(e) => {
                  const next = [...data.about.paragraphs];
                  next[idx] = e.target.value;
                  setData((d) => ({ ...d, about: { ...d.about, paragraphs: next } }));
                }}
              />
            ) : (
              <p key={idx} className="text-sm sm:text-base">{p}</p>
            )
          )}
        </div>

        {/* Skills */}
        <div>
          <h3 className="font-silk text-xs text-cyan-300 mb-3">SKILLS & TECH STACK</h3>
          <div className="flex flex-wrap gap-2">
            {data.about.skills.map((sk) => (
              <span
                key={sk.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-indigo-500/15 border border-indigo-400/35 text-indigo-100"
              >
                <span className="text-[10px] text-cyan-300/80 uppercase">{sk.category}:</span>
                <span>{sk.label}</span>
                {editMode && (
                  <button
                    onClick={() =>
                      setData((d) => ({
                        ...d,
                        about: { ...d.about, skills: d.about.skills.filter((x) => x.id !== sk.id) }
                      }))
                    }
                    className="ml-1 text-rose-300 hover:text-rose-200"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>

          {editMode && (
            <div className="mt-3 flex flex-wrap gap-2">
              <input
                placeholder="New skill..."
                className="px-3 py-1.5 rounded bg-slate-900 border border-slate-600 text-xs text-white"
                value={newSkill.label}
                onChange={(e) => setNewSkill((s) => ({ ...s, label: e.target.value }))}
              />
              <select
                className="px-3 py-1.5 rounded bg-slate-900 border border-slate-600 text-xs text-white"
                value={newSkill.category}
                onChange={(e) => setNewSkill((s) => ({ ...s, category: e.target.value }))}
              >
                <option>Languages</option>
                <option>AI/ML</option>
                <option>Tools</option>
                <option>Web Dev</option>
              </select>
              <button
                onClick={() => {
                  if (!newSkill.label.trim()) return;
                  setData((d) => ({
                    ...d,
                    about: {
                      ...d.about,
                      skills: [...d.about.skills, { id: `sk_${Date.now()}`, ...newSkill }]
                    }
                  }));
                  setNewSkill({ label: "", category: "AI/ML" });
                }}
                className="px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-semibold text-xs"
              >
                + Add Skill
              </button>
            </div>
          )}
        </div>

        {/* Links + Resume */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
          <a href={data.about.links.github} target="_blank" rel="noreferrer" className="text-xs px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 hover:border-cyan-400">
            GitHub ↗
          </a>
          <a href={data.about.links.linkedin} target="_blank" rel="noreferrer" className="text-xs px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 hover:border-cyan-400">
            LinkedIn ↗
          </a>
          {resumeUrl && (
            <a href={resumeUrl} download={data.about.resumeFileName || "Resume.pdf"} className="text-xs px-3 py-2 rounded-lg bg-pink-500/20 border border-pink-400/60 text-pink-200 hover:bg-pink-500/30">
              Download Resume ({data.about.resumeFileName || "PDF"}) ↓
            </a>
          )}
          {editMode && (
            <label className="text-xs px-3 py-2 rounded-lg bg-amber-400/20 border border-amber-400/60 text-amber-200 cursor-pointer">
              Upload Resume PDF
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) =>
                  onFileUpload(e.target.files?.[0], (id, name) =>
                    setData((d) => ({ ...d, about: { ...d.about, resumeFileId: id, resumeFileName: name } }))
                  )
                }
              />
            </label>
          )}
        </div>
      </div>
    );
  }

  if (sectionId === "projects") {
    const moveProject = (idx, dir) => {
      const next = [...data.projects];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return;
      [next[idx], next[target]] = [next[target], next[idx]];
      setData((d) => ({ ...d, projects: next }));
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="font-silk text-[11px] text-cyan-300 tracking-wider">BLOCK 02</span>
            <h2 className="font-pixel text-lg sm:text-xl text-white mt-1">Projects</h2>
          </div>
          {editMode && (
            <button
              onClick={() =>
                setData((d) => ({
                  ...d,
                  projects: [
                    ...d.projects,
                    {
                      id: `proj_${Date.now()}`,
                      title: "[New Project Title]",
                      description: "[Describe what you built.]",
                      tags: ["Python"],
                      githubUrl: "",
                      liveUrl: "",
                      thumbnailId: "",
                      thumbnailName: "",
                      accent: "#22d3ee"
                    }
                  ]
                }))
              }
              className="text-xs px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-semibold"
            >
              + Add Project
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {data.projects.map((p, idx) => (
            <div key={p.id} className="rounded-xl p-4 bg-slate-900/75 border border-slate-700/80 flex flex-col gap-3">
              <ProjectThumbnail thumbnailId={p.thumbnailId} accent={p.accent || "#22d3ee"} />

              {editMode ? (
                <div className="space-y-2">
                  <input
                    className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-white"
                    value={p.title}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...p, title: e.target.value };
                      setData((d) => ({ ...d, projects: next }));
                    }}
                  />
                  <textarea
                    rows={2}
                    className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-slate-200"
                    value={p.description}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...p, description: e.target.value };
                      setData((d) => ({ ...d, projects: next }));
                    }}
                  />
                  <input
                    placeholder="Tags (comma-separated)"
                    className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-cyan-200"
                    value={(p.tags || []).join(", ")}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...p, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) };
                      setData((d) => ({ ...d, projects: next }));
                    }}
                  />
                  <input
                    placeholder="GitHub URL"
                    className="w-full px-2.5 py-1 rounded bg-slate-950 border border-slate-700 text-[11px] text-slate-300"
                    value={p.githubUrl}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...p, githubUrl: e.target.value };
                      setData((d) => ({ ...d, projects: next }));
                    }}
                  />
                  <input
                    placeholder="Live Demo URL"
                    className="w-full px-2.5 py-1 rounded bg-slate-950 border border-slate-700 text-[11px] text-slate-300"
                    value={p.liveUrl}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...p, liveUrl: e.target.value };
                      setData((d) => ({ ...d, projects: next }));
                    }}
                  />
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <label className="text-[11px] px-2 py-1 rounded bg-amber-400/20 border border-amber-400/50 text-amber-200 cursor-pointer">
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          onFileUpload(e.target.files?.[0], (id, name) => {
                            const next = [...data.projects];
                            next[idx] = { ...p, thumbnailId: id, thumbnailName: name };
                            setData((d) => ({ ...d, projects: next }));
                          })
                        }
                      />
                    </label>
                    <button onClick={() => moveProject(idx, -1)} className="text-[11px] px-2 py-1 rounded bg-slate-800 border border-slate-600">↑</button>
                    <button onClick={() => moveProject(idx, 1)} className="text-[11px] px-2 py-1 rounded bg-slate-800 border border-slate-600">↓</button>
                    <button
                      onClick={() => setData((d) => ({ ...d, projects: d.projects.filter((x) => x.id !== p.id) }))}
                      className="text-[11px] px-2 py-1 rounded bg-rose-500/20 border border-rose-400/50 text-rose-200 ml-auto"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-semibold text-white text-base">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(p.tags || []).map((t, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-cyan-200 border border-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-1 text-xs">
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-indigo-300 hover:text-white">
                        GitHub ↗
                      </a>
                    )}
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-white">
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === "certificates") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="font-silk text-[11px] text-amber-300 tracking-wider">BLOCK 03</span>
            <h2 className="font-pixel text-lg sm:text-xl text-white mt-1">Certificates</h2>
          </div>
          {editMode && (
            <button
              onClick={() =>
                setData((d) => ({
                  ...d,
                  certificates: [
                    ...d.certificates,
                    { id: `cert_${Date.now()}`, title: "[Certificate Title]", issuer: "[Issuer]", year: "2026", credentialUrl: "", fileId: "", fileName: "" }
                  ]
                }))
              }
              className="text-xs px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-semibold"
            >
              + Add Cert
            </button>
          )}
        </div>

        <div className="space-y-3">
          {data.certificates.map((c, idx) => (
            <CertificateCard
              key={c.id}
              cert={c}
              editMode={editMode}
              onUpdate={(updated) => {
                const next = [...data.certificates];
                next[idx] = updated;
                setData((d) => ({ ...d, certificates: next }));
              }}
              onDelete={() =>
                setData((d) => ({ ...d, certificates: d.certificates.filter((x) => x.id !== c.id) }))
              }
              onFileUpload={onFileUpload}
            />
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === "experience") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="font-silk text-[11px] text-emerald-300 tracking-wider">BLOCK 04</span>
            <h2 className="font-pixel text-lg sm:text-xl text-white mt-1">Experience</h2>
          </div>
          {editMode && (
            <button
              onClick={() =>
                setData((d) => ({
                  ...d,
                  experience: [
                    ...d.experience,
                    { id: `exp_${Date.now()}`, role: "[Role Title]", company: "[Company / Event]", duration: "2026", highlights: ["[Highlight]"] }
                  ]
                }))
              }
              className="text-xs px-3 py-1.5 rounded bg-emerald-500 text-slate-950 font-semibold"
            >
              + Add Entry
            </button>
          )}
        </div>

        <div className="space-y-4 border-l-2 border-emerald-400/40 pl-5">
          {data.experience.map((e, idx) => (
            <div key={e.id} className="relative rounded-xl p-4 bg-slate-900/75 border border-slate-700/80">
              <span className="absolute -left-[27px] top-5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950" />
              {editMode ? (
                <div className="space-y-2">
                  <input
                    className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-white"
                    value={e.role}
                    onChange={(ev) => {
                      const next = [...data.experience];
                      next[idx] = { ...e, role: ev.target.value };
                      setData((d) => ({ ...d, experience: next }));
                    }}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-slate-200"
                      value={e.company}
                      onChange={(ev) => {
                        const next = [...data.experience];
                        next[idx] = { ...e, company: ev.target.value };
                        setData((d) => ({ ...d, experience: next }));
                      }}
                    />
                    <input
                      className="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-emerald-300"
                      value={e.duration}
                      onChange={(ev) => {
                        const next = [...data.experience];
                        next[idx] = { ...e, duration: ev.target.value };
                        setData((d) => ({ ...d, experience: next }));
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Highlights (one per line)"
                    className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-slate-200"
                    value={(e.highlights || []).join("\n")}
                    onChange={(ev) => {
                      const next = [...data.experience];
                      next[idx] = { ...e, highlights: ev.target.value.split("\n") };
                      setData((d) => ({ ...d, experience: next }));
                    }}
                  />
                  <button
                    onClick={() => setData((d) => ({ ...d, experience: d.experience.filter((x) => x.id !== e.id) }))}
                    className="text-[11px] px-2 py-1 rounded bg-rose-500/20 border border-rose-400/50 text-rose-200"
                  >
                    Delete
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-white">{e.role}</h3>
                    <span className="font-silk text-[10px] text-emerald-300">{e.duration}</span>
                  </div>
                  <p className="text-xs text-cyan-200/90 mt-0.5 mb-2">{e.company}</p>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300">
                    {(e.highlights || []).filter(Boolean).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* Contact */
  return (
    <div className="space-y-6">
      <div>
        <span className="font-silk text-[11px] text-pink-300 tracking-wider">BLOCK 05</span>
        <h2 className="font-pixel text-lg sm:text-xl text-white mt-1">Contact</h2>
      </div>

      {editMode ? (
        <div className="space-y-3">
          <textarea
            rows={2}
            className="w-full p-3 rounded-lg bg-slate-900 border border-slate-600 text-sm text-white"
            value={data.contact.intro}
            onChange={(e) => setData((d) => ({ ...d, contact: { ...d.contact, intro: e.target.value } }))}
          />
          <input
            placeholder="Display Email"
            className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-600 text-sm text-white"
            value={data.contact.email}
            onChange={(e) => setData((d) => ({ ...d, contact: { ...d.contact, email: e.target.value } }))}
          />
        </div>
      ) : (
        <p className="text-sm sm:text-base text-slate-300">{data.contact.intro}</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            navigator.clipboard?.writeText(data.contact.email);
            showToast("Email copied to clipboard!");
          }}
          className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-pink-500/20 border border-pink-400/60 text-pink-200 hover:bg-pink-500/30"
        >
          📋 Copy {data.contact.email}
        </button>
        <a href={data.contact.github} target="_blank" rel="noreferrer" className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 hover:border-cyan-400">
          GitHub ↗
        </a>
        <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 hover:border-cyan-400">
          LinkedIn ↗
        </a>
      </div>

      {contactSent ? (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-200 text-sm">
          ★ Message sent! Thanks for reaching out — Yogitha will get back to you soon.
        </div>
      ) : (
        <form
          className="space-y-3 pt-2 border-t border-slate-800"
          onSubmit={async (e) => {
            e.preventDefault();
            setContactError("");
            setContactBusy(true);
            try {
              if (window.isSupabaseConfigured && window.isSupabaseConfigured() && window.supabase) {
                const cfg = window.SUPABASE_CONFIG;
                const client = window.supabase.createClient(cfg.url, cfg.anonKey);
                const { error } = await client.from("contact_messages").insert({
                  name: contactForm.name.trim(),
                  email: contactForm.email.trim(),
                  message: contactForm.message.trim()
                });
                if (error) throw error;
              }
              window.RetroSFX?.block();
              setContactSent(true);
              setContactForm({ name: "", email: "", message: "" });
            } catch (err) {
              setContactError(err?.message || "Could not send message. Please try again.");
            } finally {
              setContactBusy(false);
            }
          }}
        >
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
              className="px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
            />
            <input
              required
              type="email"
              placeholder="Your Email"
              value={contactForm.email}
              onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
              className="px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="Say hello..."
            value={contactForm.message}
            onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white"
          />
          {contactError && <p className="text-xs text-rose-300">{contactError}</p>}
          <button
            type="submit"
            disabled={contactBusy}
            className="arcade-btn font-pixel text-xs px-6 py-3 rounded bg-gradient-to-b from-pink-400 to-pink-600 text-white disabled:opacity-60"
          >
            {contactBusy ? "SENDING..." : "SEND MESSAGE"}
          </button>
        </form>
      )}
    </div>
  );
}

/* Certificate Card with conditional "Verify / View ↗" button */
function CertificateCard({ cert, editMode, onUpdate, onDelete, onFileUpload }) {
  const fileUrl = useFileUrl(cert.fileId);
  const href = fileUrl || cert.credentialUrl;

  return (
    <div className="rounded-xl p-4 bg-slate-900/75 border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {editMode ? (
        <div className="w-full space-y-2">
          <input
            className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-white"
            value={cert.title}
            onChange={(e) => onUpdate({ ...cert, title: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              placeholder="Issuer"
              className="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-slate-200"
              value={cert.issuer}
              onChange={(e) => onUpdate({ ...cert, issuer: e.target.value })}
            />
            <input
              placeholder="Year"
              className="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-600 text-xs text-amber-300"
              value={cert.year}
              onChange={(e) => onUpdate({ ...cert, year: e.target.value })}
            />
          </div>
          <input
            placeholder="Credential URL (optional — shows Verify / View button)"
            className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px] text-slate-300"
            value={cert.credentialUrl}
            onChange={(e) => onUpdate({ ...cert, credentialUrl: e.target.value })}
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[11px] px-2 py-1 rounded bg-amber-400/20 border border-amber-400/50 text-amber-200 cursor-pointer">
              Upload PDF/Image
              <input
                type="file"
                accept="application/pdf,image/*"
                className="hidden"
                onChange={(e) =>
                  onFileUpload(e.target.files?.[0], (id, name) =>
                    onUpdate({ ...cert, fileId: id, fileName: name })
                  )
                }
              />
            </label>
            <button
              onClick={onDelete}
              className="text-[11px] px-2 py-1 rounded bg-rose-500/20 border border-rose-400/50 text-rose-200 ml-auto"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <>
          <div>
            <h3 className="font-semibold text-white text-sm sm:text-base">{cert.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {cert.issuer} · <span className="text-amber-300">{cert.year}</span>
            </p>
          </div>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 font-silk text-[11px] px-3 py-1.5 rounded-lg bg-amber-400/15 border border-amber-400/50 text-amber-200 hover:bg-amber-400/25"
            >
              Verify / View ↗
            </a>
          )}
        </>
      )}
    </div>
  );
}

/* Standard Scrollable Quick View for Recruiters */
function QuickView({ data, setData, editMode, resumeUrl, onFileUpload, showToast }) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="krillion-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
        <PixelYogithaMascot customMascotId={data.identity.customMascotId} size={96} />
        <div className="text-center sm:text-left">
          <h1 className="font-pixel text-xl sm:text-2xl text-white">{data.identity.heroTitle}</h1>
          <p className="font-silk text-xs sm:text-sm text-cyan-300 mt-2">{data.identity.heroSubtitle}</p>
          <p className="text-sm text-slate-300 mt-2">{data.identity.heroTagline}</p>
        </div>
      </div>

      {BLOCKS.map((b) => (
        <div key={b.id} className="krillion-card rounded-2xl p-6 sm:p-8">
          <SectionContent
            sectionId={b.id}
            data={data}
            setData={setData}
            editMode={editMode}
            resumeUrl={resumeUrl}
            onFileUpload={onFileUpload}
            showToast={showToast}
          />
        </div>
      ))}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

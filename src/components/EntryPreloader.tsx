import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { soundEngine } from "@/lib/soundEngine";

const POOL = "0123456789#%&@$?!*+/<>ABDFGHJKLMNOPQSUXYZ";
const LINE_1 = "SAHITI";
const LINE_2 = "VEERAVALLI.";

const CODE_FRAMES = [
  "/G12D685",
  "049#X91",
  "82%//K4",
  "SV_0192",
  "#94A02F",
  "71&Q308",
];

function randomChar() {
  return POOL[Math.floor(Math.random() * POOL.length)];
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

const INTRO_SEEN_KEY = "sv_intro_seen";

const EntryPreloader = () => {
  const { theme } = useTheme();
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    if (window.location.hash && window.location.hash.length > 1) return true;
    try {
      if (window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1") return true;
    } catch {
      // Ignore storage access restrictions
    }
    return false;
  });

  const [phase, setPhase] = useState<"juggle" | "scramble" | "hold" | "morph">("juggle");
  const [juggleCode, setJuggleCode] = useState(CODE_FRAMES[0]);
  const [line1Chars, setLine1Chars] = useState<string[]>(() => LINE_1.split(""));
  const [line2Chars, setLine2Chars] = useState<string[]>(() => LINE_2.split(""));
  const [locked1, setLocked1] = useState<boolean[]>(() => LINE_1.split("").map(() => false));
  const [locked2, setLocked2] = useState<boolean[]>(() => LINE_2.split("").map(() => false));
  const [chromaOffset, setChromaOffset] = useState(1.4);

  const overlayRef = useRef<HTMLDivElement>(null);
  const wordBoxRef = useRef<HTMLDivElement>(null);
  const mainTextRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const themeRef = useRef(theme);
  const finishRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    if (done) return;

    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }

    const target = document.querySelector<HTMLElement>("[data-hero-wordmark]");
    if (target) {
      target.style.opacity = "0";
      target.style.willChange = "opacity";
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const JUGGLE_MS = 280;
    const SCRAMBLE_MS = 260;
    const HOLD_MS = 70;
    const MORPH_MS = 340;

    const lockOrder1 = [0, 3, 1, 5, 2, 4];
    const lockOrder2 = [0, 6, 2, 8, 4, 1, 9, 5, 3, 7, 10];

    const start = performance.now();
    let lastFlicker = 0;
    let frameIdx = 0;
    let rafId = 0;
    let currentPhase: "juggle" | "scramble" | "hold" | "morph" = "juggle";
    let morphSnapshot: {
      dx: number;
      dy: number;
      scale: number;
    } | null = null;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(rafId);
      if (target) {
        target.style.opacity = "1";
        target.style.willChange = "";
      }
      document.body.style.overflow = prevOverflow;
      setDone(true);
    };
    finishRef.current = finish;

    const updateProgressDom = (pct: number) => {
      if (percentRef.current) {
        percentRef.current.textContent = `${String(Math.round(pct)).padStart(3, "0")}%`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${(pct / 100).toFixed(3)})`;
      }
    };

    const tick = (now: number) => {
      const elapsed = now - start;

      // 1. Brief juggling code flash
      if (elapsed < JUGGLE_MS) {
        const p = clamp01(elapsed / JUGGLE_MS);
        updateProgressDom(p * 55);

        if (now - lastFlicker > 70) {
          lastFlicker = now;
          frameIdx = (frameIdx + 1) % CODE_FRAMES.length;
          setJuggleCode(CODE_FRAMES[frameIdx]);
          setChromaOffset(1.5);
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      // 2. Quick scramble settle into SAHITI / VEERAVALLI.
      const scrambleElapsed = elapsed - JUGGLE_MS;
      if (scrambleElapsed < SCRAMBLE_MS) {
        if (currentPhase !== "scramble") {
          currentPhase = "scramble";
          setPhase("scramble");
        }
        const sp = clamp01(scrambleElapsed / SCRAMBLE_MS);
        updateProgressDom(55 + sp * 45);

        if (now - lastFlicker > 65) {
          lastFlicker = now;
          const count1 = Math.floor(sp * (LINE_1.length + 0.5));
          const count2 = Math.floor(sp * (LINE_2.length + 0.5));
          const nextLock1 = LINE_1.split("").map((_, i) => lockOrder1.indexOf(i) < count1);
          const nextLock2 = LINE_2.split("").map((_, i) => lockOrder2.indexOf(i) < count2);

          setLocked1(nextLock1);
          setLocked2(nextLock2);
          setLine1Chars(
            LINE_1.split("").map((ch, i) => (nextLock1[i] ? ch : randomChar()))
          );
          setLine2Chars(
            LINE_2.split("").map((ch, i) => (nextLock2[i] ? ch : randomChar()))
          );
          setChromaOffset((1 - sp) * 1.6);
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      // 3. Brief clean hold
      const holdElapsed = scrambleElapsed - SCRAMBLE_MS;
      if (holdElapsed < HOLD_MS) {
        if (currentPhase !== "hold") {
          currentPhase = "hold";
          setPhase("hold");
          updateProgressDom(100);
          setLocked1(LINE_1.split("").map(() => true));
          setLocked2(LINE_2.split("").map(() => true));
          setLine1Chars(LINE_1.split(""));
          setLine2Chars(LINE_2.split(""));
          setChromaOffset(0);
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      // 4. Smoothly morph onto the live hero wordmark
      const morphElapsed = holdElapsed - HOLD_MS;
      const mp = clamp01(morphElapsed / MORPH_MS);
      const ease = easeInOutCubic(mp);

      if (currentPhase !== "morph") {
        currentPhase = "morph";
        setPhase("morph");
      }

      if (!morphSnapshot && wordBoxRef.current && target) {
        const from = wordBoxRef.current.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        if (from.width > 0 && to.width > 0) {
          morphSnapshot = {
            dx: to.left + to.width / 2 - (from.left + from.width / 2),
            dy: to.top + to.height / 2 - (from.top + from.height / 2),
            scale: to.width / from.width,
          };
        }
      }

      if (wordBoxRef.current && morphSnapshot) {
        const curScale = 1 + (morphSnapshot.scale - 1) * ease;
        const curX = morphSnapshot.dx * ease;
        const curY = morphSnapshot.dy * ease;
        wordBoxRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(
          2
        )}px, 0) scale(${curScale.toFixed(4)})`;
      }

      if (overlayRef.current) {
        const bgAlpha = 1 - clamp01((mp - 0.08) / 0.6);
        overlayRef.current.style.backgroundColor = `rgba(12, 16, 21, ${bgAlpha.toFixed(3)})`;
      }

      if (mainTextRef.current) {
        if (themeRef.current === "light") {
          const colorBlend = clamp01((mp - 0.15) / 0.52);
          const c = Math.round(255 - (255 - 15) * colorBlend);
          mainTextRef.current.style.color = `rgb(${c}, ${c}, ${c})`;
        } else {
          mainTextRef.current.style.color = "#ffffff";
        }
      }

      if (dotRef.current) {
        const dotBlend = clamp01((mp - 0.25) / 0.45);
        if (themeRef.current === "light") {
          const r = Math.round(255 - (255 - 92) * dotBlend);
          const g = Math.round(255 - (255 - 2) * dotBlend);
          const b = Math.round(255 - (255 - 30) * dotBlend);
          dotRef.current.style.color = `rgb(${r}, ${g}, ${b})`;
        } else {
          const r = Math.round(255 - (255 - 213) * dotBlend);
          const g = Math.round(255 - (255 - 32) * dotBlend);
          const b = Math.round(255 - (255 - 89) * dotBlend);
          dotRef.current.style.color = `rgb(${r}, ${g}, ${b})`;
        }
      }

      const handover = clamp01((mp - 0.64) / 0.24);
      if (target) {
        target.style.opacity = handover.toFixed(3);
      }
      if (wordBoxRef.current) {
        wordBoxRef.current.style.opacity = (1 - handover).toFixed(3);
      }

      if (mp >= 1) {
        finish();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (target) {
        target.style.opacity = "1";
        target.style.willChange = "";
      }
    };
  }, [done]);

  if (done) return null;

  const isJuggle = phase === "juggle";
  const isMorph = phase === "morph";

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading portfolio"
      onClick={() => {
        void soundEngine.unlock(false);
        finishRef.current?.();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center select-none pointer-events-auto cursor-pointer"
      style={{ backgroundColor: "rgba(12, 16, 21, 1)" }}
    >
      <div
        ref={wordBoxRef}
        className="relative flex items-center justify-center"
        style={{ willChange: "transform, opacity" }}
      >
        {isJuggle ? (
          <div className="relative font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.86] text-[clamp(2.6rem,5.5vw,4.5rem)] text-white whitespace-nowrap">
            <span
              aria-hidden="true"
              className="absolute inset-0 text-[#ff3b3b] mix-blend-screen opacity-75 pointer-events-none"
              style={{ transform: `translate3d(-${chromaOffset}px, 0, 0)` }}
            >
              {juggleCode}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 text-[#38bdf8] mix-blend-screen opacity-75 pointer-events-none"
              style={{ transform: `translate3d(${chromaOffset}px, 0, 0)` }}
            >
              {juggleCode}
            </span>
            <span className="relative">{juggleCode}</span>
          </div>
        ) : (
          <div
            ref={mainTextRef}
            className="relative font-display font-extrabold uppercase leading-[0.86] tracking-[-0.025em] text-[clamp(2.4rem,5.2vw,4.35rem)] text-white text-left"
          >
            {chromaOffset > 0.12 && (
              <>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 text-[#ff3b3b] mix-blend-screen opacity-65 pointer-events-none"
                  style={{ transform: `translate3d(-${chromaOffset}px, 0, 0)` }}
                >
                  <span className="block">{line1Chars.join("")}</span>
                  <span className="block">{line2Chars.join("")}</span>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 text-[#38bdf8] mix-blend-screen opacity-65 pointer-events-none"
                  style={{ transform: `translate3d(${chromaOffset}px, 0, 0)` }}
                >
                  <span className="block">{line1Chars.join("")}</span>
                  <span className="block">{line2Chars.join("")}</span>
                </div>
              </>
            )}

            <span className="block whitespace-nowrap">
              {line1Chars.map((ch, i) => (
                <span key={i} className={locked1[i] ? "" : "opacity-80"}>
                  {ch}
                </span>
              ))}
            </span>
            <span className="block whitespace-nowrap">
              {line2Chars.map((ch, i) => {
                const isDot = i === LINE_2.length - 1 && locked2[i];
                if (isDot) {
                  return (
                    <span key={i} ref={dotRef}>
                      {ch}
                    </span>
                  );
                }
                return (
                  <span key={i} className={locked2[i] ? "" : "opacity-80"}>
                    {ch}
                  </span>
                );
              })}
            </span>
          </div>
        )}
      </div>

      <div
        className={`fixed bottom-6 left-6 right-6 flex items-end justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 transition-opacity duration-300 ${isMorph ? "opacity-0" : "opacity-100"
          }`}
      >
        <div className="flex items-center gap-3">
          <span ref={percentRef} className="text-white font-semibold tabular-nums">
            000%
          </span>
          <span className="hidden sm:inline text-white/40">/ INITIALIZING</span>
        </div>
        <span className="text-white/45">SV — PORTFOLIO</span>
      </div>

      <div
        className={`fixed bottom-0 left-0 right-0 h-[2px] bg-white/10 transition-opacity duration-300 ${isMorph ? "opacity-0" : "opacity-100"
          }`}
      >
        <div
          ref={barRef}
          className="h-full w-full bg-primary origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
};

export default EntryPreloader;

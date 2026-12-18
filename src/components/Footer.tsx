import { useEffect, useRef } from "react";
import { resumeRequestMailUrl } from "./Navbar";
import { soundEngine } from "@/lib/soundEngine";

type TrailDot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
};

const Footer = () => {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordBarRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastMouseRef = useRef<{ x: number; y: number } | null>(null);
  const dotsRef = useRef<TrailDot[]>([]);

  // Reactive 4-bar equalizer in SAHITI [||||] VEERAVALLI. + glowing cursor trail canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let t = 0;
    let isVisible = false;
    let hadDots = false;

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      t += 0.05;
      if (dotsRef.current.length > 0 || hadDots) {
        ctx.clearRect(0, 0, width, height);
        const nextDots: TrailDot[] = [];
        for (const dot of dotsRef.current) {
          dot.x += dot.vx;
          dot.y += dot.vy;
          dot.life -= 0.025;
          if (dot.life > 0.02) {
            nextDots.push(dot);
            const alpha = dot.life * 0.65;
            const grad = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, dot.r * 2.2);
            grad.addColorStop(0, `rgba(255, 184, 0, ${alpha.toFixed(3)})`);
            grad.addColorStop(0.55, `rgba(255, 149, 0, ${(alpha * 0.45).toFixed(3)})`);
            grad.addColorStop(1, "rgba(255, 184, 0, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, dot.r * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        dotsRef.current = nextDots;
        hadDots = nextDots.length > 0;
      }

      const spec = soundEngine.getSpectrumLevels(4);
      const baseHeights = [0.52, 0.92, 0.7, 0.42];
      wordBarRefs.current.forEach((bar, i) => {
        if (!bar) return;
        const audioLevel = spec[i] || 0;
        const idle = baseHeights[i] * (0.72 + 0.28 * Math.sin(t * 1.6 + i * 1.1));
        const val = Math.min(1, Math.max(idle, audioLevel * 1.3));
        bar.style.transform = `scaleY(${val.toFixed(3)})`;
      });

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );
    observer.observe(stage);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      soundEngine.stopCursorSynth();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let speed = 6;
    if (lastMouseRef.current) {
      const dx = x - lastMouseRef.current.x;
      const dy = y - lastMouseRef.current.y;
      speed = Math.hypot(dx, dy);
    }
    lastMouseRef.current = { x, y };

    const normX = x / Math.max(1, rect.width);
    soundEngine.updateCursorSynth(normX, speed);

    dotsRef.current.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -0.4 - Math.random() * 0.8,
      r: Math.min(28, 10 + speed * 0.45),
      life: 1,
    });
    if (dotsRef.current.length > 48) {
      dotsRef.current.shift();
    }
  };

  const handleMouseLeave = () => {
    lastMouseRef.current = null;
    soundEngine.stopCursorSynth();
  };

  return (
    <footer
      id="bottom"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-label="SYNTH PAD"
      className="relative border-t border-border/80 bg-card/40 bg-dk-grid overflow-hidden"
    >
      {/* Interactive Cursor-Trail Synth Canvas (dkton.at 63631.js) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/40">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
            [ Interactive Synth Stage ]
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Glide cursor to play ambient harmonics
          </span>
        </div>

        {/* 4-column architectural metadata grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-border/60 font-mono text-xs">
          <div className="space-y-2">
            <a
              href="mailto:sahithi.veeravalli19@gmail.com?subject=Portfolio%20Inquiry"
              onMouseEnter={() => soundEngine.playNavTick(0)}
              className="block text-foreground hover:text-primary transition-colors break-all"
            >
              sahithi.veeravalli19@gmail.com
            </a>
            <p className="text-muted-foreground">© 2026 Sahiti Veeravalli</p>
          </div>

          <div className="space-y-2">
            <a
              href="https://github.com/sahiti-veeravalli"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playNavTick(1)}
              className="block text-muted-foreground hover:text-primary transition-colors"
            >
              [ GitHub ]
            </a>
            <a
              href="https://www.linkedin.com/in/sahiti-veeravalli/"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playNavTick(2)}
              className="block text-muted-foreground hover:text-primary transition-colors"
            >
              [ LinkedIn ]
            </a>
          </div>

          <div className="space-y-2">
            <a
              href="https://leetcode.com/u/sahiti-veeravalli/"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playNavTick(3)}
              className="block text-muted-foreground hover:text-primary transition-colors"
            >
              [ LeetCode ]
            </a>
            <a
              href={resumeRequestMailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playNavTick(4)}
              className="block text-muted-foreground hover:text-primary transition-colors"
            >
              [ Request Resume ]
            </a>
          </div>

          <div className="space-y-2 lg:text-right">
            <p className="text-muted-foreground">Hyderabad, India</p>
            <p className="text-foreground">
              Built by <span className="text-primary">Sahiti Veeravalli</span>
            </p>
          </div>
        </div>

        {/* Monumental Wordmark + Live Audio-Reactive Equalizer Pillars */}
        <div className="pt-10 pb-2 select-none" aria-hidden="true">
          <div className="flex items-center justify-between gap-2 md:gap-4 w-full">
            <span className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.82] text-[clamp(2.4rem,9.5vw,8.25rem)] text-foreground">
              SAHITI
            </span>

            <div className="flex items-end gap-1 md:gap-2 h-[clamp(1.75rem,6.5vw,5.5rem)] px-1 md:px-3 shrink-0">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    wordBarRefs.current[i] = el;
                  }}
                  className="w-1.5 sm:w-2.5 md:w-3.5 h-full rounded-[1px] bg-primary origin-bottom"
                />
              ))}
            </div>

            <span className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.82] text-[clamp(2.4rem,9.5vw,8.25rem)] text-foreground">
              VEERAVALLI<span className="text-primary">.</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

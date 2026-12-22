import { useEffect, useRef } from "react";
import { resumeRequestMailUrl } from "./Navbar";
import { soundEngine } from "@/lib/soundEngine";

const Footer = () => {
  const stageRef = useRef<HTMLElement>(null);
  const wordBarRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Reactive 4-bar equalizer in SAHITI [||||] VEERAVALLI.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let t = 0;
    let isVisible = false;

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      t += 0.05;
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
    };
  }, []);

  return (
    <footer
      id="bottom"
      ref={stageRef}
      className="relative border-t border-border/80 bg-card/40 bg-dk-grid overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-8">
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

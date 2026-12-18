import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { soundEngine } from "@/lib/soundEngine";

const pulseColumns = [
  { start: "#8c0831", end: "#5c021e", baseHeight: 0.44, stagger: 0.14 },
  { start: "#a81040", end: "#5c021e", baseHeight: 0.62, stagger: 0.06 },
  { start: "#d63668", end: "#7a0529", baseHeight: 0.78, stagger: 0.22 },
  { start: "#9e0b38", end: "#5c021e", baseHeight: 0.88, stagger: 0.0 },
  { start: "#d63668", end: "#8c0831", baseHeight: 0.72, stagger: 0.18 },
  { start: "#a81040", end: "#5c021e", baseHeight: 0.56, stagger: 0.1 },
  { start: "#8c0831", end: "#5c021e", baseHeight: 0.4, stagger: 0.26 },
];

const HeroSection = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  // Text subtly lifts & clears cleanly as capsules fuse
  const headlineY = useTransform(scrollYProgress, [0, 0.75], [0, -64]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.65, 0.92], [1, 0.92, 0.15]);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      scrollProgressRef.current = v;
    });
    return () => unsub();
  }, [scrollYProgress]);

  // Real-time dkton.at 64689.js capsule morph + live audio spectrum animation (GPU-composited & paused off-screen)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;
    let isVisible = true;
    let prevFuse = -1;

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const n = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return n * n * (3 - 2 * n);
    };

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      t += 0.025;
      const k = Math.max(0, Math.min(1, scrollProgressRef.current * 1.45));
      const fuseProgress = smoothstep(0.42, 0.95, k);
      const spectrum = soundEngine.getSpectrumLevels(7);
      const fuseChanged = Math.abs(fuseProgress - prevFuse) > 0.004;

      if (fuseChanged) {
        prevFuse = fuseProgress;
        if (containerRef.current) {
          const gapPx = (1 - fuseProgress) * (window.innerWidth < 768 ? 4 : 10);
          containerRef.current.style.gap = `${gapPx.toFixed(1)}px`;
        }
      }

      const radiusPx = Math.round((1 - fuseProgress) * 999);

      barRefs.current.forEach((bar, i) => {
        if (!bar) return;
        const col = pulseColumns[i];
        const liveAudio = spectrum[i] || 0;
        const idleWave = reduced ? 0 : 0.07 * Math.sin(t * 1.4 + i * 1.3);
        const stretch = smoothstep(col.stagger, Math.min(1, col.stagger + 0.65), k);

        const heightRatio = Math.min(
          1.05,
          col.baseHeight + idleWave + liveAudio * 0.28 + stretch * (1.05 - col.baseHeight)
        );
        const opacity = 0.22 + liveAudio * 0.26 + stretch * 0.25 - fuseProgress * 0.22;

        bar.style.transform = `scaleY(${heightRatio.toFixed(3)})`;
        if (fuseChanged) {
          bar.style.borderRadius = `${radiusPx}px`;
        }
        bar.style.opacity = `${Math.max(0.14, Math.min(0.62, opacity)).toFixed(3)}`;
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

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative h-[145vh]">
      <section className="sticky top-0 h-screen flex flex-col justify-between pt-24 pb-10 overflow-hidden bg-dk-grid">
        {/* 7 Scroll-Morphing & Audio-Reactive Glowing Capsules (dkton.at 64689.js) */}
        <div
          ref={containerRef}
          className="absolute inset-0 flex items-end justify-center overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          {pulseColumns.map((col, idx) => (
            <div
              key={idx}
              ref={(el) => {
                barRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                setHoveredBar(idx);
                soundEngine.playCardNote(idx);
              }}
              onMouseLeave={() => setHoveredBar(null)}
              className="pointer-events-auto relative flex-1 h-full origin-bottom transition-[filter] duration-300 cursor-crosshair"
              style={{
                background: `linear-gradient(180deg, ${col.start} 0%, ${col.end} 75%, transparent 100%)`,
                filter:
                  hoveredBar === idx
                    ? "blur(20px) brightness(1.3)"
                    : "blur(28px) saturate(1.12)",
                willChange: "transform, opacity",
              }}
            />
          ))}
        </div>

        {/* Contrast vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,hsl(var(--background)/0.92)_92%)]"
        />

        {/* Top Meta Row */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 pt-4 flex flex-wrap items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm border border-border bg-card/65 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/90">
              Java Backend Developer
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
          >
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>Hyderabad, India</span>
          </motion.div>
        </div>

        {/* Monumental Centerpiece Headline */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="relative z-10 max-w-7xl w-full mx-auto px-6 my-auto py-8 pointer-events-none"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-primary mb-4"
          >
            [ Hi, I&apos;m ]
          </motion.p>

          <h1 className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.025em] select-none">
            <span data-hero-wordmark="" className="inline-block">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(4.2rem,14vw,11.5rem)] text-foreground"
                >
                  Sahiti
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(4.2rem,14vw,11.5rem)] text-foreground"
                >
                  Veeravalli<span className="text-primary">.</span>
                </motion.span>
              </span>
            </span>
          </h1>
        </motion.div>

        {/* Bottom Editorial Split Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-7xl w-full mx-auto px-6"
        >
          <div className="pt-6 border-t border-border/70 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-muted-foreground text-base md:text-lg max-w-md leading-relaxed">
              Crafting immersive digital experiences with{" "}
              <span className="text-foreground font-medium">clean code</span> and{" "}
              <span className="text-primary font-medium">bold creativity</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onMouseEnter={() => soundEngine.playButtonHover(0)}
                onClick={() => soundEngine.playButtonPress(0)}
                data-cursor-label="EXPLORE"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-primary-foreground font-mono text-xs font-semibold uppercase tracking-[0.16em] hover:brightness-105 transition-all glow-primary"
              >
                <span className="dk-roll">
                  <span className="dk-roll-line">View Projects</span>
                  <span className="dk-roll-line is-hover" aria-hidden="true">
                    View Projects
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                onMouseEnter={() => soundEngine.playButtonHover(1)}
                onClick={() => soundEngine.playButtonPress(1)}
                data-cursor-label="CONNECT"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-border bg-card/65 backdrop-blur-sm text-foreground font-mono text-xs font-semibold uppercase tracking-[0.16em] hover:border-primary hover:text-primary transition-colors"
              >
                <span className="dk-roll">
                  <span className="dk-roll-line">Contact Me</span>
                  <span className="dk-roll-line is-hover" aria-hidden="true">
                    Contact Me
                  </span>
                </span>
              </a>

              <a
                href="#about"
                onMouseEnter={() => soundEngine.playNavTick(2)}
                aria-label="Scroll to About"
                className="hidden sm:inline-flex items-center gap-1.5 ml-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors"
              >
                <span>[ Scroll Morph ]</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HeroSection;

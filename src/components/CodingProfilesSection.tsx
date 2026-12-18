import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";

const profiles = [
  {
    platform: "LeetCode",
    username: "@sahiti-veeravalli",
    stats: "200+ problems • Top 15%",
    icon: "M13.483 0a1.374 1.374 0 00-.961.442L7.116 6.549a1.374 1.374 0 000 1.883l5.406 6.107a1.374 1.374 0 001.922.043l.007-.006a1.374 1.374 0 00.043-1.922L9.613 7.49l4.881-5.164a1.374 1.374 0 00-.043-1.922 1.374 1.374 0 00-.968-.404zM16 0a1 1 0 00-1 1v22a1 1 0 002 0V1a1 1 0 00-1-1zm4.517 6.549L15.11 12.656a1.374 1.374 0 000 1.883l5.406 6.107a1.374 1.374 0 001.922.043l.007-.006a1.374 1.374 0 00.043-1.922L17.607 13.6l4.881-5.164a1.374 1.374 0 00-.043-1.922 1.374 1.374 0 00-1.928.035z",
    color: "hsl(40 90% 55%)",
    link: "https://leetcode.com/u/sahiti-veeravalli/",
    shape: "lg:mt-0 lg:min-h-[240px]",
  },
  {
    platform: "GitHub",
    username: "@sahiti-veeravalli",
    stats: "Open Source Contributor",
    icon: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
    color: "hsl(0 0% 80%)",
    link: "https://github.com/sahiti-veeravalli",
    shape: "lg:mt-10 lg:min-h-[210px]",
  },
  {
    platform: "CodeChef",
    username: "@sahitiii",
    stats: "2★ Coder • 1400+ Rating",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
    color: "hsl(15 80% 55%)",
    link: "https://www.codechef.com/users/sahitiii",
    shape: "lg:-mt-2 lg:min-h-[255px]",
  },
  {
    platform: "HackerRank",
    username: "@sahitiii",
    stats: "5★ Python • 4★ Problem Solving",
    icon: "M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18L18.36 7.5 12 10.82 5.64 7.5 12 4.18zM5 9.12l6 3.33v6.37l-6-3.33V9.12zm14 0v6.37l-6 3.33v-6.37l6-3.33z",
    color: "hsl(145 70% 50%)",
    link: "https://www.hackerrank.com/profile/sahitiii",
    shape: "lg:mt-12 lg:min-h-[220px]",
  },
  {
    platform: "Codeforces",
    username: "@23R01A0560",
    stats: "700 + Rating",
    icon: "M24 19.5V0h-6v19.5a1.5 1.5 0 001.5 1.5h3a1.5 1.5 0 001.5-1.5zM15 13.5V4H9v9.5a1.5 1.5 0 001.5 1.5h3a1.5 1.5 0 001.5-1.5zM6 19.5V9H0v10.5A1.5 1.5 0 001.5 21h3A1.5 1.5 0 006 19.5z",
    color: "hsl(210 90% 55%)",
    link: "https://codeforces.com/profile/23r01a0560",
    shape: "lg:mt-4 lg:min-h-[235px]",
  },
];

const CodingProfilesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);

  useEffect(() => {
    hoveredRef.current = hoveredIdx;
  }, [hoveredIdx]);

  // dkton.at 63634.js: Continuous organic sine-wave bobbing & rotation (only while visible in viewport)
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let isVisible = false;
    const start = performance.now();

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const t = (now - start) * 0.0011;
      const isDesktop = window.innerWidth >= 1024;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        if (!isDesktop) {
          card.style.transform = "";
          return;
        }
        const isHovered = hoveredRef.current === i;
        if (isHovered) {
          card.style.transform = "translate3d(0px, -10px, 0) scale(1.05) rotate(0deg)";
          return;
        }
        const phase = i * 1.35;
        const dy = Math.sin(t + phase) * 9;
        const dx = Math.cos(0.65 * t + phase) * 3.5;
        const rot = Math.sin(0.8 * t + phase) * 0.85;
        card.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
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
    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="coding-profiles" className="relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
              [ 07 / Competitive ]
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
              Coding{" "}
              <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
                profiles
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            [ Hover Cards to Play Harp Notes ]
          </p>
        </motion.div>

        {/* Staggered Floating Wave Field (dkton.at 63634.js) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-start py-4"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {profiles.map((profile, i) => {
            const isHovered = hoveredIdx === i;
            const isDimmed = hoveredIdx !== null && !isHovered;

            return (
              <motion.a
                key={profile.platform}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: isDimmed ? 0.45 : 1, y: 0 } : {}}
                transition={{ delay: 0.08 * i, duration: 0.55 }}
                onMouseEnter={() => {
                  setHoveredIdx(i);
                  soundEngine.playCardNote(i);
                }}
                onClick={() => soundEngine.playButtonPress(i)}
                data-cursor-label="OPEN"
                className={`group relative rounded-sm border bg-card p-6 flex flex-col justify-between transition-[opacity,border-color,box-shadow,background-color] duration-300 ${
                  profile.shape
                } ${
                  isHovered
                    ? "z-20 border-primary bg-secondary/75 shadow-[0_24px_60px_-15px_hsl(var(--primary)/0.35)]"
                    : "z-10 border-border/80 hover:border-primary/60"
                }`}
                style={{ willChange: "transform, opacity" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-11 h-11 rounded-sm border border-border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${profile.color}18` }}
                  >
                    <svg className="w-5 h-5" fill={profile.color} viewBox="0 0 24 24">
                      <path d={profile.icon} />
                    </svg>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <div className="mt-8">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-primary/90 mb-1">
                    {profile.username}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {profile.platform}
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground mt-1.5 leading-relaxed">
                    {profile.stats}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;

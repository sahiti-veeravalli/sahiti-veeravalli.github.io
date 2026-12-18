import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { soundEngine } from "@/lib/soundEngine";

const experiences = [
  {
    title: "Google Student Ambassador",
    org: "Google Gemini",
    date: "Apr 2026 — Present",
    description:
      "Representing Google, promoting developer tools and growing student tech communities.",
  },
  {
    title: "Machine Learning Intern",
    org: "Tech Corp Inc.",
    date: "Dec 2025 — Apr 2026",
    description:
      "Built and deployed ML models for production workloads. Improved inference latency by 35%.",
  },
  {
    title: "Innovation Ambassador",
    org: "Campus Innovation Cell",
    date: "Oct 2024 — Present",
    description:
      "Leading innovation initiatives and mentoring peers on building real-world projects.",
  },
  {
    title: "Technical Lead",
    org: "Developer Student Club",
    date: "Sep 2024 — Present",
    description:
      "Driving technical workshops, hackathons, and open-source contributions across the campus.",
  },
];

// dkton.at 64104.js: Real-time dancing 10-bar level meter + sliding fader cap
const FaderControl = ({ isOpen, sectionVisible }: { isOpen: boolean; sectionVisible: boolean }) => {
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen || !sectionVisible) {
      barRefs.current.forEach((b) => {
        if (b) {
          b.style.transform = isOpen ? "scaleY(0.55)" : "scaleY(0.2)";
          b.style.backgroundColor = isOpen ? "hsl(var(--primary))" : "";
        }
      });
      return;
    }

    let phase = Math.random() * 10;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      phase += 0.35;
      const level = 0.48 + 0.16 * Math.sin(phase) + 0.12 * Math.sin(2.7 * phase) + 0.12 * Math.random();
      barRefs.current.forEach((b, idx) => {
        if (!b) return;
        const lit = idx / 10 < level;
        const sy = lit ? 0.28 + (idx / 10) * 0.72 : 0.18;
        b.style.transform = `scaleY(${sy.toFixed(3)})`;
        b.style.backgroundColor = lit
          ? idx >= 8
            ? "#ff4337"
            : "hsl(var(--primary))"
          : "hsl(var(--border))";
      });
    }, 85);

    return () => window.clearInterval(timer);
  }, [isOpen, sectionVisible]);

  return (
    <div className="flex items-center gap-3 shrink-0 pt-1 md:pt-2" aria-hidden="true">
      <div className="hidden sm:flex items-end gap-[3px] h-5">
        {Array.from({ length: 10 }).map((_, idx) => (
          <span
            key={idx}
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            className="w-[2.5px] h-full rounded-full origin-bottom bg-border transition-colors duration-100"
          />
        ))}
      </div>

      <div className="relative w-12 h-5 rounded-sm border border-border/90 bg-background/80 flex items-center px-1">
        <div className="w-full h-[1px] bg-border" />
        <motion.div
          animate={{ x: isOpen ? 22 : 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          className={`absolute left-1 w-4 h-3.5 rounded-[2px] flex items-center justify-center transition-colors duration-300 ${
            isOpen ? "bg-primary" : "bg-secondary border border-border"
          }`}
        >
          <span
            className={`w-1 h-1 rounded-full ${
              isOpen ? "bg-primary-foreground" : "bg-muted-foreground"
            }`}
          />
        </motion.div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const sectionVisible = useInView(sectionRef, { margin: "100px" });
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const handleSelect = (idx: number, fromClick = false) => {
    setActiveIndex((prev) => {
      if (fromClick) {
        const next = prev === idx ? null : idx;
        soundEngine.playAccordion(next !== null);
        return next;
      }
      if (prev !== idx) {
        soundEngine.playAccordion(true);
      }
      return idx;
    });
  };

  return (
    <section id="experience" ref={sectionRef} className="relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
              [ 04 / Journey ]
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
              Experience &amp;{" "}
              <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
                achievements
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            [ Hover or Click Fader ]
          </p>
        </motion.div>
      </div>

      <div className="w-full border-t border-border/70">
          {experiences.map((exp, i) => {
            const isOpen = activeIndex === i;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.55 }}
                onMouseEnter={() => handleSelect(i, false)}
                onClick={() => handleSelect(i, true)}
                data-cursor-label={isOpen ? "ACTIVE" : "INSPECT"}
                className={`border-b transition-colors duration-300 cursor-pointer ${
                  isOpen ? "border-primary/80 bg-card/55" : "border-border/70 hover:bg-card/25"
                }`}
              >
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[200px_1fr_auto] items-start gap-3 md:gap-8 py-6 md:py-8">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground md:pt-2">
                    {exp.date}
                  </span>

                  <div className="min-w-0">
                    <h3
                      className={`font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight transition-colors duration-300 ${
                        isOpen ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {exp.title}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3.5 space-y-1.5">
                            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                              [ {exp.org} ]
                            </p>
                            <p className="text-muted-foreground text-sm md:text-base max-w-2xl leading-relaxed">
                              {exp.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <FaderControl isOpen={isOpen} sectionVisible={sectionVisible} />
                </div>
              </motion.div>
            );
          })}
      </div>
    </section>
  );
};

export default ExperienceSection;

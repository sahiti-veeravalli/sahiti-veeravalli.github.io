import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const experiences = [
  {
    title: "Google Student Ambassador",
    org: "Google Gemini",
    date: "Apr 2026 — Present",
    description: "Representing Google, promoting developer tools and growing student tech communities.",
  },
  {
    title: "Machine Learning Intern",
    org: "Tech Corp Inc.",
    date: "Dec 2025 — Apr 2026",
    description: "Built and deployed ML models for production workloads. Improved inference latency by 35%.",
  },
  {
    title: "Innovation Ambassador",
    org: "Campus Innovation Cell",
    date: "Oct 2024 — Present",
    description: "Leading innovation initiatives and mentoring peers on building real-world projects.",
  },
  {
    title: "Technical Lead",
    org: "Developer Student Club",
    date: "Sep 2024 — Present",
    description: "Driving technical workshops, hackathons, and open-source contributions across the campus.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="experience" className="relative overflow-hidden">
      <motion.div
        ref={ref}
        className="max-w-6xl mx-auto px-6 relative"
        animate={
          isInView
            ? {
                boxShadow: [
                  "0 0 0px hsl(var(--glow-primary) / 0)",
                  "0 0 120px hsl(var(--glow-primary) / 0.15)",
                  "0 0 60px hsl(var(--glow-primary) / 0.08)",
                ],
              }
            : { boxShadow: "0 0 0px hsl(var(--glow-primary) / 0)" }
        }
        transition={{
          duration: 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-12 md:mb-16"
        >
          <motion.p
            className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Journey
          </motion.p>
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Experience & <span className="text-gradient-primary italic font-light tracking-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>Achievements</span>
          </motion.h2>
        </motion.div>

        <div className="border-t border-border/60">
          {experiences.map((exp, i) => {
            const isOpen = hovered === i;
            return (
              <motion.div
                key={exp.title}
                className="border-b border-border/60"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="grid grid-cols-1 md:grid-cols-[220px_1fr_auto] items-start gap-4 md:gap-6 py-4 md:py-7 cursor-pointer">
                  <span className="text-[11px] md:text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground md:pt-3 pt-1 block mb-2 md:mb-0">
                    {exp.date}
                  </span>

                  <div className="overflow-hidden">
                    <h3
                      className={`text-xl md:text-4xl lg:text-5xl font-bold transition-colors duration-300 ${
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
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3">
                            <p className="text-primary font-mono text-xs tracking-[0.2em] uppercase mb-1">
                              {exp.org}
                            </p>
                            <p className="text-muted-foreground text-sm md:text-base md:text-lg max-w-3xl">
                              {exp.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.span
                    className="text-primary text-2xl md:text-3xl font-light pt-2 select-none"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    +
                  </motion.span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default ExperienceSection;

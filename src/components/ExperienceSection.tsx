<<<<<<< HEAD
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
=======
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    type: "Student Ambassador",
    title: "Google Student Ambassador",
    org: "Google Gemini",
    date: "April 2026 – Present",
    description: "Representing Google as a Student Ambassador, promoting developer technologies and fostering student tech communities.",
    tags: ["Technical Depth", "AI Productivity"],
  },
  {
    type: "Internship",
    title: "Machine Learning Intern",
    org: "Edugene Technologies",
    date: "December 2025 – April 2026",
    description: "Built a hybrid ML model for dog breed identification using image processing.",
    tags: ["Algorithms", "Python"],
  },
  {
    type: "Student Ambassador",
    title: "Innovation Ambassador",
    org: "MOE's Innovation Cell",
    date: "October 2024 – Present",
    description: "Serving as an Innovation Ambassador at MoE's Innovation Cell, promoting innovation, entrepreneurship, and student-driven technology initiatives on campus.",
    tags: ["Innovation", "Community", "Entrepreneurship"],
  },
  {
    type: "Leadership",
    title: "Technical Lead",
    org: "Institute's Innovation Council - CMRIT",
    date: "September 2024 – Present",
    description: "Managed hackathons, mentored teams, and led technical activities as Tech Lead.",
    tags: ["Leadership", "Mentoring", "Management"],
  },
];

const typeColors: Record<string, string> = {
  internship: "border-l-primary",
  certification: "border-l-primary",
  hackathon: "border-l-primary",
  achievement: "border-l-primary",
};

const typeIcons: Record<string, string> = {
  internship: "💼",
  certification: "🏆",
  hackathon: "⚡",
  achievement: "🌟",
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative overflow-hidden">
      <div ref={ref} className="max-w-5xl mx-auto px-6">
>>>>>>> 4e83e174c389bb9040a0e2c5e697d34d21fcd31a
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
<<<<<<< HEAD
          className="mb-12 md:mb-16"
=======
          className="mb-20"
>>>>>>> 4e83e174c389bb9040a0e2c5e697d34d21fcd31a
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
<<<<<<< HEAD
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
=======
            Experience & <span className="text-gradient-primary">Achievements</span>
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80, rotateY: i % 2 === 0 ? -10 : 10 }}
                animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 -translate-x-1/2 top-8 z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.2, type: "spring", stiffness: 300 }}
                />

                <div className={`flex-1 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"} pl-8 md:pl-0`}>
                  <motion.div
                    className={`p-6 rounded-2xl bg-card border-l-4 ${typeColors[exp.type]} border border-border hover:border-primary/30 transition-all duration-500`}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                      boxShadow: "0 20px 40px -15px hsl(82 85% 55% / 0.1)",
                    }}
                  >
                    <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      <motion.span
                        className="text-2xl"
                        animate={isInView ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
                        transition={{ delay: 1 + i * 0.2, duration: 0.6 }}
                      >
                        {typeIcons[exp.type]}
                      </motion.span>
                      <span className="text-xs font-mono text-primary uppercase tracking-wider">{exp.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                    <p className="text-sm text-primary/80 mb-3">{exp.org}</p>
                    <p className="text-muted-foreground text-sm mb-4">{exp.description}</p>
                    <div className={`flex gap-2 flex-wrap ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.tags.map((tag) => (
                        <span key={tag} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
>>>>>>> 4e83e174c389bb9040a0e2c5e697d34d21fcd31a
    </section>
  );
};

export default ExperienceSection;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "CMR Institute of Technology, Medchal, Hyderabad",
    duration: "2023 – 2027",
    grade: "CGPA: 8.4 / 10",
    highlights: ["Data Structures & Algorithms", "Web Technologies", "Cloud Computing", "Machine Learning"],
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College, Uppal, Hyderabad",
    duration: "2021 – 2023",
    grade: "Score: 82%",
    highlights: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    degree: "SSC (10th Grade)",
    institution: "Sri Chaitanya Techno School, Ecil, Hyderabad",
    duration: "2018 – 2021",
    grade: "CGPA: 10 / 10",
    highlights: ["Cultural Coordinator", "Event Emcee"],
  },
  {
    degree: "Schooling",
    institution: "St Anns High School, Tarnaka, Hyderabad",
    duration: "2008 – 2018",
    grade: "",
    highlights: [],
  },
];

const EducationSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
            [ 05 / Education ]
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
            Academic{" "}
            <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
              journey
            </span>
          </h2>
        </motion.div>

        <div className="relative space-y-5">
          {/* Vertical Hairline Rail */}
          <motion.div
            className="absolute left-3 md:left-4 top-2 bottom-2 w-px bg-border"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
          />

          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 22 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.6 }}
              className="relative pl-10 md:pl-14"
            >
              {/* Node */}
              <div
                className={`absolute left-[7px] md:left-[11px] top-7 w-3 h-3 rounded-full border-2 border-background ${
                  i === 0 ? "bg-primary shadow-[0_0_12px_hsl(var(--primary))]" : "bg-muted-foreground"
                }`}
              />

              <div className="group rounded-sm border border-border/80 bg-card p-6 md:p-8 hover:border-primary/60 transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{edu.institution}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {edu.duration}
                    </span>
                    {edu.grade && (
                      <span className="px-3 py-1 rounded-sm bg-primary text-primary-foreground font-mono text-xs font-semibold uppercase tracking-wider">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>

                {edu.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1 rounded-sm border border-border/70 bg-background/60 font-mono text-[11px] text-foreground/85"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

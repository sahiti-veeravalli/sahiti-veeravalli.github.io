import { motion, useInView, useScroll, useTransform } from "framer-motion";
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

const TimelineItem = ({
  edu,
  i,
  total,
  scrollYProgress,
}: {
  edu: typeof education[number];
  i: number;
  total: number;
  scrollYProgress: any;
}) => {
  // Each item activates as the scroll progress crosses its segment.
  const start = i / total;
  const end = (i + 0.5) / total;
  const dotScale = useTransform(scrollYProgress, [start, end], [0.6, 1.4]);
  const dotOpacity = useTransform(scrollYProgress, [start, end], [0.3, 1]);
  const ringOpacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const cardX = useTransform(scrollYProgress, [start, end], [-30, 0]);
  const cardOpacity = useTransform(scrollYProgress, [start, end], [0.3, 1]);

  return (
    <div className="relative pl-16 md:pl-20">
      {/* Pulsing ring */}
      <motion.div
        className="absolute left-[10px] md:left-[18px] top-[22px] w-9 h-9 rounded-full border-2 border-primary"
        style={{ opacity: ringOpacity }}
        animate={{ scale: [1, 1.6, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Timeline dot */}
      <motion.div
        className="absolute left-[18px] md:left-[26px] top-[30px] w-5 h-5 rounded-full bg-primary border-4 border-background z-10 shadow-[0_0_20px_hsl(var(--primary)/0.6)]"
        style={{ scale: dotScale, opacity: dotOpacity }}
      />

      <motion.div
        className="p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors duration-500 group"
        style={{ x: cardX, opacity: cardOpacity }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {edu.degree}
            </h3>
            <p className="text-primary/80 text-sm mt-1">{edu.institution}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              {edu.duration}
            </span>
            {edu.grade && (
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                {edu.grade}
              </span>
            )}
          </div>
        </div>

        {edu.highlights.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {edu.highlights.map((h) => (
              <span
                key={h}
                className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
              >
                {h}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

const EducationSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Scroll progress tied to the timeline container — the line fills as the
  // user scrolls past it (start when its top hits 80% of viewport, finish
  // when its bottom reaches 20%).
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 20%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="relative overflow-hidden">
      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <motion.p
            className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Education
          </motion.p>
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Academic <span className="text-gradient-primary">Journey</span>
          </motion.h2>
        </motion.div>

        <div ref={timelineRef} className="relative space-y-8">
          {/* Background track */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border/40" />
          {/* Scroll-driven fill */}
          <motion.div
            className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary to-primary/40 shadow-[0_0_12px_hsl(var(--primary)/0.6)]"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
          />

          {education.map((edu, i) => (
            <TimelineItem
              key={edu.degree}
              edu={edu}
              i={i}
              total={education.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

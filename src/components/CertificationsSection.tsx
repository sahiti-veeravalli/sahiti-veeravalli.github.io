import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ArrowUpRight } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";

const certifications = [
  {
    index: "01",
    title: "CCNA: Enterprise Networking",
    issuer: "Cisco",
    date: "30 Jan 2026",
    link: "#",
  },
  {
    index: "02",
    title: "SAP Certified Associate",
    issuer: "SAP",
    date: "12 Mar 2026",
    link: "#",
  },
];

const courses = [
  {
    title: "Data Structures & Algorithms",
    platform: "Smart Interviews",
    tag: "ALGORITHMS",
  },
  {
    title: "AIML 24 Week Training",
    platform: "IIIT Hyderabad",
    instructor: "Dr. C. K. Raju",
    tag: "AI / ML",
  },
  {
    title: "McKinsey Forward Program'25",
    platform: "McKinsey.org",
    tag: "LEADERSHIP",
  },
  {
    title: "Java Programming",
    platform: "CodeChef",
    tag: "BACKEND",
  },
  {
    title: "HTML Fundamentals",
    platform: "Infosys Springboard",
    tag: "WEB",
  },
  {
    title: "Generative AI",
    platform: "Google Cloud",
    tag: "GEN AI",
  },
];

const CertificationsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" className="relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
            [ 06 / Credentials ]
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
            Certifications &amp;{" "}
            <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
              courses
            </span>
          </h2>
        </motion.div>

        {/* Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-border/80 rounded-sm overflow-hidden bg-border/50 gap-[1px]">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 + i * 0.1, duration: 0.6 }}
              onMouseEnter={() => soundEngine.playButtonHover(i)}
              onClick={() => soundEngine.playButtonPress(i)}
              data-cursor-label="CREDENTIAL"
              className="group bg-card p-7 md:p-9 flex items-start justify-between gap-4 hover:bg-secondary/50 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-sm border border-primary/40 bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-1.5">
                    [ {cert.index} / {cert.issuer} ]
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground mt-2">{cert.date}</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </motion.a>
          ))}
        </div>

        {/* Relevant Courses Marquee */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              [ Relevant Coursework &amp; Programs ]
            </h3>
            <span className="font-mono text-[11px] text-primary">06 Completed</span>
          </div>

          <div className="relative overflow-hidden group/marquee [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max animate-marquee gap-4 group-hover/marquee:[animation-play-state:paused]">
              {[...courses, ...courses].map((course, i) => (
                <div
                  key={`${course.title}-${i}`}
                  className="w-[270px] shrink-0 rounded-sm border border-border/80 bg-card p-5 hover:border-primary/60 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded-sm bg-primary/15 text-primary">
                      {course.tag}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{(i % courses.length) + 1}
                    </span>
                  </div>
                  <h4 className="font-display text-xl font-bold uppercase tracking-tight text-foreground mb-1.5">
                    {course.title}
                  </h4>
                  <p className="font-mono text-xs text-primary/90">{course.platform}</p>
                  {course.instructor && (
                    <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
                      {course.instructor}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

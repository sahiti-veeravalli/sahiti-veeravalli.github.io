import { motion, useInView, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { soundEngine } from "@/lib/soundEngine";

type Token =
  | { type: "word"; text: string; accent?: boolean }
  | { type: "window"; label: string; gradient: string };

const manifestoTokens: Token[] = [
  { type: "word", text: "Passionate" },
  { type: "word", text: "about" },
  { type: "word", text: "building", accent: true },
  { type: "window", label: "JAVA • API", gradient: "linear-gradient(135deg, #ffb800, #ff6e00)" },
  { type: "word", text: "products", accent: true },
  { type: "word", text: "where" },
  { type: "word", text: "engineering" },
  { type: "word", text: "precision" },
  { type: "word", text: "meets" },
  { type: "window", label: "AI • DESIGN", gradient: "linear-gradient(135deg, #a67eff, #ffb800)" },
  { type: "word", text: "bold" },
  { type: "word", text: "creativity.", accent: true },
];

const stats = [
  { index: "01", number: "10+", label: "Projects Built" },
  { index: "02", number: "5+", label: "Tech Stacks" },
  { index: "03", number: "3+", label: "Hackathons" },
  { index: "04", number: "∞", label: "Curiosity" },
];

const tags = ["Open to Opportunities", "Remote Friendly", "Open Source Enthusiast"];

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-90px" });
  const [litCount, setLitCount] = useState(0);
  const prevLitRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 88%", "center 44%"],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (p) => {
      const total = manifestoTokens.length;
      const next = Math.max(0, Math.min(total, Math.round(p * (total + 0.4))));
      if (next !== prevLitRef.current) {
        if (next > prevLitRef.current && next <= total) {
          const tok = manifestoTokens[next - 1];
          soundEngine.playWordLit(next - 1, tok.type === "window" || Boolean(tok.accent));
        }
        prevLitRef.current = next;
        setLitCount(next);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <section id="about" className="relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-8"
        >
          [ 01 / About Me ]
        </motion.p>

        {/* Scroll-Scrubbed Expanding-Window Manifesto (dkton.at 63801.js) */}
        <h2
          ref={manifestoRef}
          className="relative font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-[-0.02em] mb-14 max-w-5xl"
        >
          {manifestoTokens.map((tok, idx) => {
            const isLit = idx < litCount;

            if (tok.type === "window") {
              return (
                <span
                  key={`win-${idx}`}
                  onMouseEnter={() => soundEngine.playCardNote(idx)}
                  className="inline-flex items-center justify-center align-middle overflow-hidden rounded-full transition-all duration-700 ease-dk-ease cursor-default"
                  style={{
                    width: isLit ? "clamp(5.2rem, 11vw, 8.6rem)" : "0px",
                    height: "0.78em",
                    marginLeft: isLit ? "0.08em" : "0px",
                    marginRight: isLit ? "0.22em" : "0px",
                    opacity: isLit ? 1 : 0,
                    background: tok.gradient,
                    boxShadow: isLit ? "0 0 28px -6px hsl(var(--primary) / 0.55)" : "none",
                  }}
                >
                  <span className="font-mono text-[10px] md:text-xs font-bold tracking-[0.18em] text-black whitespace-nowrap px-2">
                    {tok.label}
                  </span>
                </span>
              );
            }

            return (
              <span
                key={`${tok.text}-${idx}`}
                className={`inline-block mr-[0.22em] transition-all duration-500 ease-dk-ease ${
                  tok.accent
                    ? "font-serif-accent italic lowercase font-normal tracking-normal"
                    : ""
                }`}
                style={{
                  color: isLit
                    ? tok.accent
                      ? "hsl(var(--primary))"
                      : "hsl(var(--foreground))"
                    : "hsl(var(--muted-foreground) / 0.25)",
                  transform: isLit ? "translateY(0)" : "translateY(4px)",
                }}
              >
                {tok.text}
              </span>
            );
          })}
        </h2>

        {/* Split Content + Architectural Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-border/60">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Hi! I&apos;m <span className="text-foreground font-medium">Sahiti Veeravalli</span>, a B.Tech Computer Science student passionate about using technology to solve real-world problems. I enjoy exploring new tools, learning modern technologies, and building projects that combine creativity with problem solving. I thrive at the intersection of design and engineering.
            </p>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              My interests include software development, data analysis, and experimenting with emerging technologies. I often use AI-powered tools to accelerate development, learn new concepts, and prototype ideas, while continuously improving my programming and problem-solving skills.
            </p>

            <div className="pt-4 flex flex-wrap gap-2.5">
              {tags.map((tag, i) => (
                <span
                  key={tag}
                  onMouseEnter={() => soundEngine.playNavTick(i + 1)}
                  className="px-3.5 py-1.5 rounded-sm border border-border bg-card/70 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/90 hover:border-primary hover:text-primary transition-colors cursor-default"
                >
                  [ {tag} ]
                </span>
              ))}
            </div>
          </motion.div>

          {/* 2x2 Architectural Stat Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 border border-border/70 rounded-sm overflow-hidden bg-border/40 gap-[1px]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.08, duration: 0.6 }}
                onMouseEnter={() => soundEngine.playCardNote(i)}
                className="group bg-card p-6 md:p-7 flex flex-col justify-between min-h-[148px] hover:bg-secondary/60 transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                    {stat.index}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-border group-hover:bg-primary transition-colors" />
                </div>

                <div>
                  <div className="font-display text-4xl md:text-5xl font-extrabold text-foreground group-hover:text-primary transition-colors leading-none mb-2">
                    {stat.number}
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

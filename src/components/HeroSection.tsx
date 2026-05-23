import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const services = ["Full-Stack", "Web Development", "AI / ML"];

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient orbs */}
      <motion.div
        className="absolute top-1/3 left-1/4 w-[28rem] h-[28rem] rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 20, 0], scale: [1, 1.2, 0.95, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/5 w-[32rem] h-[32rem] rounded-full bg-accent/10 blur-3xl"
        animate={{ x: [0, -50, 40, 0], y: [0, 30, -50, 0], scale: [1, 0.85, 1.15, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ opacity, y }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 w-full"
      >
        {/* Massive name backdrop */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="select-none font-bold tracking-tight leading-[0.85] text-gradient-primary text-center
                       text-[22vw] md:text-[18vw] lg:text-[15vw]"
            style={{
              WebkitTextStroke: "1px hsl(var(--primary) / 0.0)",
            }}
          >
            SAHITI
          </motion.h1>

          {/* Cursive accent role - top right */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -8 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="absolute right-2 md:right-10 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <p
              className="text-primary font-light leading-[0.9] text-right"
              style={{
                fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
                fontSize: "clamp(2.5rem, 6vw, 6rem)",
                textShadow: "0 0 30px hsl(var(--primary) / 0.4)",
              }}
            >
              full-stack <br /> developer
            </p>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 md:mt-4 items-end">
          {/* Left: intro + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="max-w-md"
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              I build immersive digital experiences with clean code, thoughtful design,
              and a passion for solving real problems.
            </p>
            <p className="text-primary/70 font-mono text-xs mt-3 tracking-widest uppercase">
              📍 Hyderabad, India
            </p>

            <div className="flex items-center gap-5 mt-8">
              <a
                href="#projects"
                className="group relative w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ boxShadow: "0 0 40px -5px hsl(var(--primary) / 0.6)" }}
                aria-label="View projects"
              >
                <ArrowUpRight className="w-6 h-6 transition-transform group-hover:rotate-45" />
              </a>
              <a
                href="#contact"
                className="text-sm font-mono uppercase tracking-[0.25em] text-foreground hover:text-primary transition-colors border-b border-border hover:border-primary pb-1"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Right: services list */}
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: 1.1 } },
            }}
            className="md:justify-self-end space-y-4 md:text-right"
          >
            {services.map((s) => (
              <motion.li
                key={s}
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="group flex md:justify-end items-center gap-3"
              >
                <span className="h-px w-8 bg-primary/50 group-hover:w-14 transition-all duration-300" />
                <span className="text-foreground/90 text-lg md:text-xl font-light hover:text-primary transition-colors cursor-default">
                  {s}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

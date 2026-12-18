import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Sun, Moon, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useSound } from "./SoundProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { soundEngine } from "@/lib/soundEngine";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Certs", href: "#certifications", id: "certifications" },
  { label: "Profiles", href: "#coding-profiles", id: "coding-profiles" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const resumeRequestMailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sahithi.veeravalli19@gmail.com&su=${encodeURIComponent(
  "Request for your resume"
)}&body=${encodeURIComponent(
  `Hi Sahiti,

I’m reaching out to request a copy of your resume.

My details:

• Name:
• Company / Organization:
• Role:
• Reason for reaching out:
• How I found your portfolio:

Additional information:
(You can include any relevant details here.)

Best regards,
[Your Name]`
)}`;

const LiveAudioMeter = ({ enabled, unlocked }: { enabled: boolean; unlocked: boolean }) => {
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!enabled) {
      barRefs.current.forEach((bar) => {
        if (!bar) return;
        bar.style.transform = "scaleY(0.18)";
        bar.style.opacity = "0.4";
      });
      return;
    }

    let t = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      t += 0.25;
      const levels = unlocked ? soundEngine.getSpectrumLevels(6) : [];
      barRefs.current.forEach((bar, i) => {
        if (!bar) return;
        const live = levels[i] || 0;
        const breathe = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.4 + i * 0.9));
        const val = Math.min(1, Math.max(breathe, live * 1.35));
        bar.style.transform = `scaleY(${val.toFixed(3)})`;
        bar.style.opacity = live > 0.2 ? "1" : "0.85";
      });
    }, 55);

    return () => window.clearInterval(timer);
  }, [enabled, unlocked]);

  return (
    <span className="inline-flex items-end gap-[2.5px] h-3.5 px-0.5" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            barRefs.current[idx] = el;
          }}
          className="w-[2px] h-full bg-primary rounded-full origin-bottom"
        />
      ))}
    </span>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showName, setShowName] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, audioUnlocked, toggleSound, unlockAudio } = useSound();
  const activeId = useActiveSection(navItems.map((i) => i.id));

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 left-0 right-0 z-50 px-4 md:px-6 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Left Pill: Logo + Live Sound Studio Toggle + Theme */}
          <div className="pointer-events-auto relative flex items-center gap-2 rounded-md border border-border bg-card/85 backdrop-blur-xl px-3 py-1.5 shadow-[0_8px_30px_rgb(0,0,0,0.28)]">
            <a
              href="#"
              onMouseEnter={() => {
                setShowName(true);
                soundEngine.playButtonHover(0);
              }}
              onMouseLeave={() => setShowName(false)}
              className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight text-foreground hover:text-primary transition-colors pr-1"
              aria-label="Sahiti Veeravalli Home"
            >
              <span>
                SV<span className="text-primary">.</span>
              </span>
            </a>

            <span className="h-4 w-px bg-border" />

            {/* Sound Toggle + Live Spectrum Meter */}
            <button
              type="button"
              onClick={() => void toggleSound()}
              data-cursor-label={soundEnabled ? "MUTE" : "UNMUTE"}
              className="inline-flex items-center gap-2 px-1.5 py-1 rounded-sm hover:bg-secondary/70 transition-colors"
              aria-label={soundEnabled ? "Mute studio sound effects" : "Enable studio sound effects"}
              title={soundEnabled ? "Sound Effects: ON" : "Sound Effects: OFF"}
            >
              <LiveAudioMeter enabled={soundEnabled} unlocked={audioUnlocked} />
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {soundEnabled ? "SFX" : "OFF"}
              </span>
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-primary sm:hidden" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-muted-foreground sm:hidden" />
              )}
            </button>

            <span className="h-4 w-px bg-border" />

            <button
              onClick={() => {
                toggleTheme();
                soundEngine.playNavTick(4);
              }}
              className="w-7 h-7 rounded-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/70 transition-colors"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <AnimatePresence>
              {showName && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-full left-0 mt-2 px-3 py-1.5 rounded-sm border border-primary/40 bg-card/95 backdrop-blur-xl shadow-lg whitespace-nowrap"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    [ Sahiti Veeravalli ]
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Pill: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden lg:flex items-center gap-0.5 rounded-md border border-border bg-card/85 backdrop-blur-xl p-1 shadow-[0_8px_30px_rgb(0,0,0,0.28)]"
          >
            {navItems.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => soundEngine.playNavTick(idx)}
                  onClick={() => soundEngine.playButtonPress(idx)}
                  className={`group relative px-3 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive
                      ? "text-primary-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-sm bg-primary z-0"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 dk-roll">
                    <span className="dk-roll-line">{item.label}</span>
                    <span className="dk-roll-line is-hover" aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right Pill: Resume CTA + Mobile Menu Trigger */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={resumeRequestMailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playButtonHover(2)}
              onClick={() => soundEngine.playButtonPress(2)}
              data-cursor-label="REQUEST"
              className="group inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] hover:brightness-105 transition-all shadow-[0_8px_30px_hsl(var(--primary)/0.25)]"
            >
              <span className="dk-roll">
                <span className="dk-roll-line">Resume</span>
                <span className="dk-roll-line is-hover" aria-hidden="true">
                  Resume
                </span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              onClick={() => {
                setIsOpen((v) => !v);
                soundEngine.playAccordion(!isOpen);
              }}
              className="lg:hidden rounded-md border border-border bg-card/85 backdrop-blur-xl px-3 py-2.5 flex flex-col gap-1.5"
              aria-label="Toggle navigation menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                className="w-5 h-[1.5px] bg-foreground block"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-5 h-[1.5px] bg-primary block"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                className="w-5 h-[1.5px] bg-foreground block"
              />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 rounded-md border border-border bg-card/95 backdrop-blur-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  [ Navigation ]
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">08 Sections</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {navItems.map((item, idx) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      soundEngine.playButtonPress(idx);
                    }}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-sm border transition-colors ${
                      activeId === item.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/60 text-foreground hover:border-primary/50"
                    }`}
                  >
                    <span className="font-display text-xl font-bold uppercase tracking-wide">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] opacity-70">0{idx + 1}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Non-blocking Floating Sound Activation Prompt until first click */}
      <AnimatePresence>
        {soundEnabled && !audioUnlocked && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.45, delay: 0.6 }}
            onClick={() => void unlockAudio(true)}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-sm border border-primary/60 bg-card/95 backdrop-blur-xl text-foreground shadow-[0_12px_40px_hsl(var(--primary)/0.22)] hover:border-primary hover:bg-primary hover:text-primary-foreground transition-colors group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary group-hover:bg-primary-foreground" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold">
              Activate Studio Audio
            </span>
            <Volume2 className="w-3.5 h-3.5 text-primary group-hover:text-primary-foreground" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

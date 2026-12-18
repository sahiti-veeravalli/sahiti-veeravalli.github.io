import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import certCcna from "@/assets/cert-ccna.png";
import certSap from "@/assets/cert-sap.png";

type Certification = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
  badgeColor: string;
};

const certifications: Certification[] = [
  {
    title: "CCNA: Enterprise Networking",
    issuer: "Cisco",
    date: "30 Jan 2026",
    description:
      "Enterprise networking, IP routing & switching, VLANs, and network security fundamentals.",
    tags: ["Routing", "Switching", "Security"],
    link: "https://drive.google.com/file/d/1LBEQujcQrVhx10mjr7xezfZ5nEaPVhuy/view?usp=sharing",
    image: certCcna,
    badgeColor: "text-cyan-300",
  },
  {
    title: "SAP Certified Associate",
    issuer: "SAP",
    date: "12 Mar 2026",
    description:
      "Back-End Developer – ABAP Cloud architecture, enterprise data modeling, and cloud services.",
    tags: ["ABAP Cloud", "Back-End", "SAP"],
    link: "https://drive.google.com/file/d/1UmiDjwwCQjig0o_7c4XK9r_uCTujRQ7b/view?usp=sharing",
    image: certSap,
    badgeColor: "text-amber-300",
  },
];

const CertificatePreviewStage = ({ cert }: { cert: Certification }) => (
  <div className="w-full h-full bg-[#11131b] p-2 flex flex-col">
    <div className="flex items-center justify-between px-1 pb-1.5 shrink-0">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-rose-400/90" />
        <span className="w-2 h-2 rounded-full bg-amber-400/90" />
        <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
      </div>
      <span
        className={`font-mono text-[9px] uppercase tracking-[0.18em] ${cert.badgeColor}`}
      >
        {cert.issuer} • Verified
      </span>
    </div>
    <div className="flex-1 min-h-0 overflow-hidden rounded-[4px] bg-white">
      <img
        src={cert.image}
        alt={cert.title}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    </div>
  </div>
);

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
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const followerRef = useRef<HTMLDivElement>(null);

  const issuers = useMemo(
    () => ["All", ...Array.from(new Set(certifications.map((c) => c.issuer)))],
    []
  );
  const [activeIssuer, setActiveIssuer] = useState<string>("All");
  const [hoveredState, setHoveredState] = useState<{
    cert: Certification | null;
    index: number;
    direction: number;
  }>({ cert: null, index: -1, direction: 1 });

  const filtered = useMemo(
    () =>
      activeIssuer === "All"
        ? certifications
        : certifications.filter((c) => c.issuer === activeIssuer),
    [activeIssuer]
  );

  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onPointer = (e: MouseEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onPointer, { passive: true });
    return () => window.removeEventListener("mousemove", onPointer);
  }, []);

  // Smooth cursor-following credential preview (desktop, only active while hovered)
  useEffect(() => {
    if (typeof window === "undefined" || !hoveredState.cert) return;
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;

    const clampY = (y: number) => Math.min(Math.max(y - 120, 80), window.innerHeight - 250);
    let rafId = 0;
    let tx = pointerRef.current.x + 28;
    let ty = clampY(pointerRef.current.y);
    let cx = tx;
    let cy = ty;

    if (followerRef.current) {
      followerRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    }

    const tick = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      const settled = Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25;
      cx = settled ? tx : cx + dx * 0.16;
      cy = settled ? ty : cy + dy * 0.16;
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      if (settled) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX + 28;
      ty = clampY(e.clientY);
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, [hoveredState.cert]);

  const handleRowEnter = (cert: Certification, index: number) => {
    setHoveredState((prev) => {
      if (prev.cert?.title === cert.title) return prev;
      const dir = prev.index === -1 || index >= prev.index ? 1 : -1;
      soundEngine.playProjectWipe(index);
      return { cert, index, direction: dir };
    });
  };

  const handleCredentialClick = (
    e: React.MouseEvent,
    cert: Certification,
    idx = 0
  ) => {
    e.stopPropagation();
    e.preventDefault();
    soundEngine.playButtonPress(idx);

    if (cert.link && cert.link !== "#") {
      window.open(cert.link, "_blank", "noopener,noreferrer");
      return;
    }

    toast.success("Coming Soon :)", {
      description: "Credential verification link will be available soon!",
      duration: 3000,
      style: {
        borderRadius: "4px",
        background: "#141213",
        border: "1px solid hsl(43 100% 50% / 0.45)",
        color: "#ffffff",
      },
    });
  };

  return (
    <section id="certifications" className="relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
              [ 06 / Credentials ]
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
              Certifications &amp;{" "}
              <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
                courses
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {issuers.map((issuer, idx) => {
              const isActive = activeIssuer === issuer;
              return (
                <button
                  key={issuer}
                  onClick={() => {
                    setActiveIssuer(issuer);
                    soundEngine.playButtonPress(idx);
                  }}
                  onMouseEnter={() => soundEngine.playNavTick(idx)}
                  className={`px-3.5 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-[0.15em] border transition-colors duration-250 ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-foreground/40"
                  }`}
                >
                  {issuer}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Certifications Full-Bleed Rows (matching ProjectsSection) */}
      <div
        className="w-full border-t border-border/80"
        onMouseLeave={() =>
          setHoveredState({ cert: null, index: -1, direction: 1 })
        }
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((cert, i) => {
            const isHovered = hoveredState.cert?.title === cert.title;
            const isDimmed = hoveredState.cert !== null && !isHovered;

            return (
              <motion.article
                key={cert.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: isDimmed ? 0.45 : 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => handleRowEnter(cert, i)}
                onClick={(e) => handleCredentialClick(e, cert, i)}
                data-cursor-label="CREDENTIAL"
                className="group relative border-b border-border/80 overflow-hidden cursor-pointer transition-opacity duration-300"
              >
                {/* Full-bleed Amber Wipe Fill on Desktop Hover */}
                <div
                  aria-hidden="true"
                  className={`hidden lg:block absolute inset-0 bg-primary origin-left transition-transform duration-500 ease-dk-ease ${
                    isHovered ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center transition-transform duration-500 ease-dk-ease lg:group-hover:translate-x-2">
                  <div className="lg:col-span-5 flex items-baseline gap-4 md:gap-6">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] transition-colors duration-300 ${
                        isHovered
                          ? "lg:text-primary-foreground/80 text-primary"
                          : "text-primary"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <span
                        className={`block font-mono text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors duration-300 ${
                          isHovered
                            ? "lg:text-primary-foreground/70 text-muted-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        [ {cert.issuer} • {cert.date} ]
                      </span>
                      <h3
                        className={`font-display text-3xl md:text-5xl font-extrabold uppercase italic tracking-tight transition-colors duration-300 ${
                          isHovered
                            ? "lg:text-primary-foreground text-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <p
                    className={`lg:col-span-3 text-sm leading-relaxed transition-colors duration-300 ${
                      isHovered
                        ? "lg:text-primary-foreground/85 text-muted-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {cert.description}
                  </p>

                  <div className="lg:col-span-2 flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded-sm font-mono text-[10px] uppercase tracking-wider border transition-colors duration-300 ${
                          isHovered
                            ? "lg:border-primary-foreground/30 lg:text-primary-foreground lg:bg-primary-foreground/10 border-border text-foreground/80 bg-secondary/70"
                            : "border-border text-foreground/80 bg-secondary/60"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="lg:col-span-2 flex items-center lg:justify-end gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleCredentialClick(e, cert, i)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider border transition-colors duration-300 ${
                        isHovered
                          ? "lg:border-primary-foreground lg:bg-primary-foreground lg:text-primary border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Verify</span>
                    </button>
                    <ArrowUpRight
                      className={`hidden lg:block w-5 h-5 ml-1 transition-transform duration-300 ${
                        isHovered
                          ? "text-primary-foreground translate-x-0.5 -translate-y-0.5"
                          : "text-muted-foreground"
                      }`}
                    />
                  </div>

                  <div className="lg:hidden mt-2 overflow-hidden rounded-sm border border-border aspect-[16/9]">
                    <CertificatePreviewStage cert={cert} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Directional Slide-Stacking Credential Preview Follower */}
      <div
        ref={followerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[330px] rounded-sm overflow-hidden border border-primary/60 bg-card shadow-[0_24px_60px_rgba(0,0,0,0.72)] transition-all duration-300 ease-dk-ease ${
          hoveredState.cert ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
        style={{ willChange: "transform" }}
      >
        <div className="relative aspect-[16/10] bg-black overflow-hidden">
          <AnimatePresence initial={false} custom={hoveredState.direction}>
            {hoveredState.cert && (
              <motion.div
                key={hoveredState.cert.title}
                custom={hoveredState.direction}
                initial={{ y: hoveredState.direction > 0 ? "100%" : "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: hoveredState.direction > 0 ? "-100%" : "100%" }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <CertificatePreviewStage cert={hoveredState.cert} />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          {hoveredState.cert && (
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                [ 0{hoveredState.index + 1} • {hoveredState.cert.issuer} ]
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-sm bg-primary text-primary-foreground font-semibold">
                Credential
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Relevant Courses Marquee (unchanged) */}
      <div className="max-w-7xl mx-auto px-6">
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

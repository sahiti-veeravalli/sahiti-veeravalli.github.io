import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

type Project = {
  title: string;
  category: string;
  group: "featured" | "other";
  description: string;
  image: string;
  tags: string[];
  liveLink: string;
  githubLink: string;
};

const projects: Project[] = [
  {
    title: "Pulse Dashboard",
    category: "Web App",
    group: "featured",
    description: "Real-time analytics dashboard with live data visualization and dark mode interface.",
    image: project1,
    tags: ["React", "D3.js", "Node.js"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "Luxe Commerce",
    category: "E-Commerce",
    group: "featured",
    description: "Premium fashion e-commerce platform with AI-powered recommendations.",
    image: project2,
    tags: ["Next.js", "Stripe", "Prisma"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "TradeFlow",
    category: "FinTech",
    group: "featured",
    description: "Advanced trading platform with real-time market data and portfolio tracking.",
    image: project3,
    tags: ["TypeScript", "WebSocket", "Charts"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "ConnectHub",
    category: "Social Platform",
    group: "other",
    description: "Modern social networking app with real-time messaging and content sharing.",
    image: project4,
    tags: ["React Native", "Firebase", "GraphQL"],
    liveLink: "#",
    githubLink: "#",
  },
];

const ProjectsSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const followerRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [hoveredState, setHoveredState] = useState<{
    project: Project | null;
    index: number;
    displayIndex: number;
    direction: number;
  }>({ project: null, index: -1, displayIndex: 0, direction: 1 });

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const filteredFeatured = useMemo(
    () => filtered.filter((p) => p.group === "featured"),
    [filtered]
  );

  const filteredOther = useMemo(
    () => filtered.filter((p) => p.group === "other"),
    [filtered]
  );

  // Smooth cursor-following thumbnail preview (desktop)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;

    let rafId = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX + 28;
      ty = Math.min(Math.max(e.clientY - 120, 80), window.innerHeight - 250);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const handleRowEnter = (project: Project, index: number, displayIndex: number) => {
    setHoveredState((prev) => {
      if (prev.project?.title === project.title) return prev;
      const dir = prev.index === -1 || index >= prev.index ? 1 : -1;
      soundEngine.playProjectWipe(index);
      return { project, index, displayIndex, direction: dir };
    });
  };

  const handleComingSoon = (e: React.MouseEvent, idx = 0) => {
    e.stopPropagation();
    e.preventDefault();
    soundEngine.playButtonPress(idx);
    toast.success("Coming Soon :)", {
      description: "This project details will be available soon!",
      duration: 3000,
      style: {
        borderRadius: "4px",
        background: "#141213",
        border: "1px solid hsl(43 100% 50% / 0.45)",
        color: "#ffffff",
      },
    });
  };

  const renderProjectRow = (project: Project, trackIndex: number, displayIndex: number) => {
    const isHovered = hoveredState.project?.title === project.title;
    const isDimmed = hoveredState.project !== null && !isHovered;

    return (
      <motion.article
        key={project.title}
        layout
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: isDimmed ? 0.45 : 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => handleRowEnter(project, trackIndex, displayIndex)}
        onClick={(e) => handleComingSoon(e, trackIndex)}
        data-cursor-label="VIEW PROJECT"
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
                isHovered ? "lg:text-primary-foreground/80 text-primary" : "text-primary"
              }`}
            >
              0{displayIndex + 1}
            </span>
            <div>
              <span
                className={`block font-mono text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors duration-300 ${
                  isHovered
                    ? "lg:text-primary-foreground/70 text-muted-foreground"
                    : "text-muted-foreground"
                }`}
              >
                [ {project.category} ]
              </span>
              <h3
                className={`font-display text-3xl md:text-5xl font-extrabold uppercase italic tracking-tight transition-colors duration-300 ${
                  isHovered ? "lg:text-primary-foreground text-foreground" : "text-foreground"
                }`}
              >
                {project.title}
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
            {project.description}
          </p>

          <div className="lg:col-span-2 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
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
              onClick={(e) => handleComingSoon(e, trackIndex)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider border transition-colors duration-300 ${
                isHovered
                  ? "lg:border-primary-foreground lg:bg-primary-foreground lg:text-primary border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              <ExternalLink className="w-3 h-3" />
              <span>Demo</span>
            </button>
            <button
              type="button"
              onClick={(e) => handleComingSoon(e, trackIndex)}
              aria-label={`${project.title} GitHub`}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-sm border transition-colors duration-300 ${
                isHovered
                  ? "lg:border-primary-foreground/40 lg:text-primary-foreground hover:lg:bg-primary-foreground/15 border-border text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/50"
              }`}
            >
              <Github className="w-3.5 h-3.5" />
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
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section id="projects" className="relative">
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
              [ 02 / Portfolio ]
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
              Selected{" "}
              <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
                works
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat, idx) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    soundEngine.playButtonPress(idx);
                  }}
                  onMouseEnter={() => soundEngine.playNavTick(idx)}
                  className={`px-3.5 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-[0.15em] border transition-colors duration-250 ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-foreground/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {filteredFeatured.length > 0 && (
        <div
          className="w-full border-t border-border/80"
          onMouseLeave={() =>
            setHoveredState({ project: null, index: -1, displayIndex: 0, direction: 1 })
          }
        >
          <AnimatePresence mode="popLayout">
            {filteredFeatured.map((project, i) => renderProjectRow(project, i, i))}
          </AnimatePresence>
        </div>
      )}

      {filteredOther.length > 0 && (
        <div className={filteredFeatured.length > 0 ? "mt-16" : ""}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between mb-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              [ Other Projects ]
            </h3>
            <span className="font-mono text-[11px] text-primary">
              0{filteredOther.length} {filteredOther.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          <div
            className="w-full border-t border-border/80"
            onMouseLeave={() =>
              setHoveredState({ project: null, index: -1, displayIndex: 0, direction: 1 })
            }
          >
            <AnimatePresence mode="popLayout">
              {filteredOther.map((project, i) =>
                renderProjectRow(project, filteredFeatured.length + i, i)
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Directional Slide-Stacking Preview Follower (dkton.at 49255.js) */}
      <div
        ref={followerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[330px] rounded-sm overflow-hidden border border-primary/60 bg-card shadow-[0_24px_60px_rgba(0,0,0,0.72)] transition-all duration-300 ease-dk-ease ${
          hoveredState.project ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
        style={{ willChange: "transform" }}
      >
        <div className="relative aspect-[16/10] bg-black overflow-hidden">
          <AnimatePresence initial={false} custom={hoveredState.direction}>
            {hoveredState.project && (
              <motion.img
                key={hoveredState.project.title}
                src={hoveredState.project.image}
                alt={hoveredState.project.title}
                custom={hoveredState.direction}
                initial={{ y: hoveredState.direction > 0 ? "100%" : "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: hoveredState.direction > 0 ? "-100%" : "100%" }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          {hoveredState.project && (
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                [ 0{hoveredState.displayIndex + 1} • {hoveredState.project.category} ]
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-sm bg-primary text-primary-foreground font-semibold">
                Preview
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

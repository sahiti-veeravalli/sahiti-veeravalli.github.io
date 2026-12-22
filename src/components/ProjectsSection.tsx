import {
  motion,
  useInView,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState, useMemo, useEffect, RefObject } from "react";
import { toast } from "sonner";
import { ArrowUpRight, ArrowRight, Github, ExternalLink } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import projectDisputeShield from "@/assets/project-disputeshield.png";
import projectFinClear from "@/assets/project-finclear.png";
import projectTinyAI from "@/assets/project-tinyai.png";
import project4 from "@/assets/project-4.jpg";

type CardSurface = "light" | "dark" | "stone";

type Project = {
  title: string;
  category: string;
  group: "featured" | "other";
  subtitle?: string;
  description: string;
  image: string;
  imageClassName?: string;
  tags: string[];
  metricValue?: string;
  metricLabel?: string;
  surface?: CardSurface;
  liveLink: string;
  githubLink: string;
};

const projects: Project[] = [
  {
    title: "Disputr AI",
    category: "FinTech",
    group: "featured",
    subtitle: "AI-powered chargeback defense & evidence intelligence",
    description:
      "Investigates payment chargebacks, ranks merchant evidence with rule-engine and explainable ML scoring, flags gaps, and builds review-ready defense packets.",
    image: projectDisputeShield,
    imageClassName: "object-center",
    tags: ["Java 21", "Spring Boot", "React", "TypeScript", "Docker"],
    metricValue: "83.3%",
    metricLabel: "ML recall on synthetic dispute cases",
    surface: "light",
    liveLink: "https://dispute-sheild.vercel.app",
    githubLink: "https://github.com/sahiti-veeravalli/DisputeSheild",
  },
  {
    title: "FinClear",
    category: "FinTech",
    group: "featured",
    subtitle: "CashOps command center for modern payments",
    description:
      "Centralizes reconciliation exceptions, enforces idempotent payments with pessimistic locking, and records every action in a ledger, audit log, and outbox.",
    image: projectFinClear,
    imageClassName: "object-top",
    tags: ["Java 17", "Spring Boot", "React", "MySQL", "Kafka"],
    metricValue: "ACID",
    metricLabel: "idempotent, locked double-entry ledger",
    surface: "dark",
    liveLink: "https://fin-clear-eta.vercel.app",
    githubLink: "https://github.com/sahiti-veeravalli/FinClear",
  },
  {
    title: "TinyAI",
    category: "AI Research",
    group: "featured",
    subtitle: "Quantization, pruning & distillation for edge ML",
    description:
      "Compresses tabular PyTorch and scikit-learn models via distillation, pruning, and INT8 quantization into verified ONNX edge packages with FastAPI inference.",
    image: projectTinyAI,
    imageClassName: "object-left-top",
    tags: ["Python", "Next.js", "PyTorch", "ONNX", "FastAPI"],
    metricValue: "48.5×",
    metricLabel: "raw size reduction vs B0 teacher",
    surface: "stone",
    liveLink: "https://tiny-ai-alpha.vercel.app/",
    githubLink: "https://github.com/sahiti-veeravalli/TinyAI",
  },
  {
    title: "ConnectHub",
    category: "Social Platform",
    group: "other",
    description:
      "Modern social networking app with real-time messaging and content sharing.",
    image: project4,
    tags: ["React Native", "Firebase", "GraphQL"],
    liveLink: "#",
    githubLink: "#",
  },
];

const SURFACE_STYLES: Record<
  CardSurface,
  {
    card: string;
    muted: string;
    body: string;
    tag: string;
    divider: string;
    cta: string;
    ctaCircle: string;
    githubBtn: string;
    metric: string;
  }
> = {
  light: {
    card: "bg-white text-[#0e0e0e] border-[#0e0e0e]/10",
    muted: "text-[#67635c]",
    body: "text-[#2a2927]",
    tag: "border-[#0e0e0e]/22 text-[#0e0e0e]",
    divider: "border-[#0e0e0e]/12",
    cta: "bg-[#0e0e0e] text-white hover:bg-[#2a2927]",
    ctaCircle: "bg-white text-[#0e0e0e]",
    githubBtn:
      "border-[#0e0e0e]/20 text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white",
    metric: "text-[#5c021e]",
  },
  dark: {
    card: "bg-[#1a1a1c] text-white border-white/15",
    muted: "text-white/65",
    body: "text-white/75",
    tag: "border-white/25 text-white",
    divider: "border-white/15",
    cta: "bg-white text-[#0e0e0e] hover:bg-white/90",
    ctaCircle: "bg-[#0e0e0e] text-white",
    githubBtn:
      "border-white/25 text-white hover:bg-white hover:text-[#0e0e0e]",
    metric: "text-[#c92a5b]",
  },
  stone: {
    card: "bg-[#ece9e3] text-[#0e0e0e] border-[#0e0e0e]/12",
    muted: "text-[#67635c]",
    body: "text-[#2a2927]",
    tag: "border-[#0e0e0e]/22 text-[#0e0e0e]",
    divider: "border-[#0e0e0e]/12",
    cta: "bg-[#0e0e0e] text-white hover:bg-[#2a2927]",
    ctaCircle: "bg-white text-[#0e0e0e]",
    githubBtn:
      "border-[#0e0e0e]/20 text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white",
    metric: "text-[#5c021e]",
  },
};

interface FeaturedWorkCardProps {
  project: Project;
  index: number;
  total: number;
  cardRef: (el: HTMLDivElement | null) => void;
  nextCardRef?: RefObject<HTMLDivElement | null>;
  onAction: (e: React.MouseEvent, idx?: number) => void;
}

const FeaturedWorkCard = ({
  project,
  index,
  total,
  cardRef,
  nextCardRef,
  onAction,
}: FeaturedWorkCardProps) => {
  const surface = SURFACE_STYLES[project.surface ?? "light"];
  const fallbackTargetRef = useRef<HTMLDivElement>(null);
  const scrollTarget = nextCardRef ?? fallbackTargetRef;

  const { scrollYProgress } = useScroll({
    target: scrollTarget,
    offset: ["start end", "start 96px"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, nextCardRef ? 0.93 : 1]);
  const dimOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    [0, nextCardRef ? 0.48 : 0]
  );

  const hasLiveLink = Boolean(project.liveLink && project.liveLink !== "#");
  const hasGithubLink = Boolean(project.githubLink && project.githubLink !== "#");

  const handleCardClick = (e: React.MouseEvent) => {
    if (hasLiveLink) {
      e.stopPropagation();
      soundEngine.playButtonPress(index);
      window.open(project.liveLink, "_blank", "noopener,noreferrer");
      return;
    }
    if (hasGithubLink) {
      e.stopPropagation();
      soundEngine.playButtonPress(index);
      window.open(project.githubLink, "_blank", "noopener,noreferrer");
      return;
    }
    onAction(e, index);
  };

  return (
    <div
      ref={(el) => {
        fallbackTargetRef.current = el;
        cardRef(el);
      }}
      className="relative lg:sticky lg:top-24"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ scale, willChange: "transform" }}
        onClick={handleCardClick}
        data-cursor-label="VIEW PROJECT"
        className={`group relative rounded-[20px] border overflow-hidden cursor-pointer shadow-[0_24px_60px_rgba(0,0,0,0.45)] origin-top ${surface.card}`}
      >
        {/* Scroll-stacking dim overlay when covered by next card */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="hidden lg:block pointer-events-none absolute inset-0 bg-black z-20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[430px] lg:min-h-[470px]">
          {/* Left Content Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
            {/* Top Meta Row */}
            <div
              className={`flex items-center justify-between font-mono text-xs tracking-tight tabular-nums ${surface.muted}`}
            >
              <span>
                0{index + 1} / 0{total}
              </span>
              <span>{project.category}</span>
            </div>

            {/* Middle Title, Subtitle, Description, Pill Tags */}
            <div>
              <h3 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.05em] leading-[0.92]">
                {project.title}
              </h3>

              {project.subtitle && (
                <p className={`font-mono text-xs mt-3.5 ${surface.muted}`}>
                  {project.subtitle}
                </p>
              )}

              <p
                className={`font-sans text-[15px] sm:text-base leading-[1.45] tracking-[-0.015em] mt-4 max-w-[36ch] ${surface.body}`}
              >
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-2 mt-5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className={`px-3 py-1.5 rounded-full font-sans text-xs font-medium leading-none border ${surface.tag}`}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Metric + CTA Footer */}
            <div
              className={`pt-5 border-t flex flex-wrap items-end justify-between gap-4 ${surface.divider}`}
            >
              <div>
                <div className={`font-sans text-4xl sm:text-[3rem] font-bold tracking-[-0.06em] leading-[0.85] tabular-nums ${surface.metric}`}>
                  {project.metricValue}
                </div>
                <p className={`font-mono text-xs mt-2 ${surface.muted}`}>
                  {project.metricLabel}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {hasLiveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playButtonPress(index);
                    }}
                    className={`h-[42px] pl-[18px] pr-[6px] rounded-full inline-flex items-center gap-3 font-sans text-[13.5px] font-semibold tracking-[-0.014em] transition-colors duration-200 ${surface.cta}`}
                  >
                    <span>View project</span>
                    <span
                      className={`relative w-[30px] h-[30px] rounded-full flex items-center justify-center overflow-hidden ${surface.ctaCircle}`}
                    >
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-dk-ease group-hover:translate-x-5" />
                      <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-5 transition-transform duration-300 ease-dk-ease group-hover:translate-x-0" />
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => onAction(e, index)}
                    className={`h-[42px] pl-[18px] pr-[6px] rounded-full inline-flex items-center gap-3 font-sans text-[13.5px] font-semibold tracking-[-0.014em] transition-colors duration-200 ${surface.cta}`}
                  >
                    <span>View project</span>
                    <span
                      className={`relative w-[30px] h-[30px] rounded-full flex items-center justify-center overflow-hidden ${surface.ctaCircle}`}
                    >
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-dk-ease group-hover:translate-x-5" />
                      <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-5 transition-transform duration-300 ease-dk-ease group-hover:translate-x-0" />
                    </span>
                  </button>
                )}
                {hasGithubLink ? (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playButtonPress(index);
                    }}
                    aria-label={`${project.title} GitHub`}
                    className={`w-[42px] h-[42px] rounded-full border inline-flex items-center justify-center transition-colors duration-200 ${surface.githubBtn}`}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => onAction(e, index)}
                    aria-label={`${project.title} GitHub`}
                    className={`w-[42px] h-[42px] rounded-full border inline-flex items-center justify-center transition-colors duration-200 ${surface.githubBtn}`}
                  >
                    <Github className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Inset Media Column (compact ~50% width) */}
          <div className="lg:col-span-6 p-3 sm:p-3.5 lg:p-4 lg:pl-0 flex">
            <div className="relative w-full min-h-[240px] lg:min-h-full rounded-[12px] overflow-hidden bg-black/10">
              <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover ${project.imageClassName ?? "object-center"} transition-transform duration-700 ease-dk-ease group-hover:scale-[1.03]`}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const ProjectsSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const followerRef = useRef<HTMLDivElement>(null);

  const cardSlotRefs = useRef<Array<RefObject<HTMLDivElement | null>>>([]);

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

  // Ensure a stable RefObject per featured slot
  if (cardSlotRefs.current.length !== filteredFeatured.length) {
    cardSlotRefs.current = filteredFeatured.map(
      (_, idx) => cardSlotRefs.current[idx] ?? { current: null }
    );
  }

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

  // Smooth cursor-following thumbnail preview (desktop, only active while Other Projects row is hovered)
  useEffect(() => {
    if (typeof window === "undefined" || !hoveredState.project) return;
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
  }, [hoveredState.project]);

  const handleRowEnter = (
    project: Project,
    index: number,
    displayIndex: number
  ) => {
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
        border: "1px solid hsl(341 96% 28% / 0.65)",
        color: "#ffffff",
      },
    });
  };

  const renderOtherProjectRow = (
    project: Project,
    trackIndex: number,
    displayIndex: number
  ) => {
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
          className={`hidden lg:block absolute inset-0 bg-primary origin-left transition-transform duration-500 ease-dk-ease ${isHovered ? "scale-x-100" : "scale-x-0"
            }`}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center transition-transform duration-500 ease-dk-ease lg:group-hover:translate-x-2">
          <div className="lg:col-span-5 flex items-baseline gap-4 md:gap-6">
            <span
              className={`font-mono text-xs tracking-[0.2em] transition-colors duration-300 ${isHovered
                ? "lg:text-primary-foreground/80 text-primary"
                : "text-primary"
                }`}
            >
              0{displayIndex + 1}
            </span>
            <div>
              <span
                className={`block font-mono text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors duration-300 ${isHovered
                  ? "lg:text-primary-foreground/70 text-muted-foreground"
                  : "text-muted-foreground"
                  }`}
              >
                [ {project.category} ]
              </span>
              <h3
                className={`font-display text-3xl md:text-5xl font-extrabold uppercase italic tracking-tight transition-colors duration-300 ${isHovered
                  ? "lg:text-primary-foreground text-foreground"
                  : "text-foreground"
                  }`}
              >
                {project.title}
              </h3>
            </div>
          </div>

          <p
            className={`lg:col-span-3 text-sm leading-relaxed transition-colors duration-300 ${isHovered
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
                className={`px-2.5 py-1 rounded-sm font-mono text-[10px] uppercase tracking-wider border transition-colors duration-300 ${isHovered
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
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider border transition-colors duration-300 ${isHovered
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
              className={`inline-flex items-center justify-center w-8 h-8 rounded-sm border transition-colors duration-300 ${isHovered
                ? "lg:border-primary-foreground/40 lg:text-primary-foreground hover:lg:bg-primary-foreground/15 border-border text-foreground"
                : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/50"
                }`}
            >
              <Github className="w-3.5 h-3.5" />
            </button>
            <ArrowUpRight
              className={`hidden lg:block w-5 h-5 ml-1 transition-transform duration-300 ${isHovered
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
                  className={`px-3.5 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-[0.15em] border transition-colors duration-250 ${isActive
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

      {/* Selected Works Sticky-Stacking Cards (ashishtewari.in style) */}
      {filteredFeatured.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 space-y-6 lg:space-y-8">
          <AnimatePresence>
            {filteredFeatured.map((project, i) => (
              <FeaturedWorkCard
                key={project.title}
                project={project}
                index={i}
                total={filteredFeatured.length}
                cardRef={(el) => {
                  if (cardSlotRefs.current[i]) {
                    (
                      cardSlotRefs.current[i] as {
                        current: HTMLDivElement | null;
                      }
                    ).current = el;
                  }
                }}
                nextCardRef={
                  i < filteredFeatured.length - 1
                    ? cardSlotRefs.current[i + 1]
                    : undefined
                }
                onAction={handleComingSoon}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Other Projects Section (kept unchanged) */}
      {filteredOther.length > 0 && (
        <div className={filteredFeatured.length > 0 ? "mt-20" : ""}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between mb-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              [ Other Projects ]
            </h3>
            <span className="font-mono text-[11px] text-primary">
              0{filteredOther.length}{" "}
              {filteredOther.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          <div
            className="w-full border-t border-border/80"
            onMouseLeave={() =>
              setHoveredState({
                project: null,
                index: -1,
                displayIndex: 0,
                direction: 1,
              })
            }
          >
            <AnimatePresence mode="popLayout">
              {filteredOther.map((project, i) =>
                renderOtherProjectRow(project, filteredFeatured.length + i, i)
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Directional Slide-Stacking Preview Follower (for Other Projects) */}
      <div
        ref={followerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden lg:block w-[330px] rounded-sm overflow-hidden border border-primary/60 bg-card shadow-[0_24px_60px_rgba(0,0,0,0.72)] transition-all duration-300 ease-dk-ease ${hoveredState.project ? "opacity-100 scale-100" : "opacity-0 scale-90"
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

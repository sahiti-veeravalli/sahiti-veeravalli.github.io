import { useEffect, useRef, useState } from "react";

const CursorGlow = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let isVisible = false;
    let lastLabel: string | null = null;
    let lastActive = false;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const settled = Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25;

      currentX = settled ? targetX : currentX + dx * 0.24;
      currentY = settled ? targetY : currentY + dy * 0.24;

      if (chipRef.current) {
        chipRef.current.style.transform = `translate3d(${currentX + 18}px, ${currentY + 18}px, 0)`;
      }
      if (ambientRef.current) {
        ambientRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      if (settled) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      if (!isVisible) {
        isVisible = true;
        currentX = targetX;
        currentY = targetY;
        setVisible(true);
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor-label]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button']");

      const nextLabel = cursorTarget?.getAttribute("data-cursor-label") ?? null;
      const nextActive = Boolean(interactive || cursorTarget);
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActive(nextActive);
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={ambientRef}
        className="pointer-events-none fixed top-0 left-0 z-10 w-[340px] h-[340px] rounded-full opacity-45 hidden md:block"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary) / 0.11) 0%, hsl(var(--primary) / 0.03) 40%, transparent 70%)",
          willChange: "transform",
        }}
      />

      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block rounded-full border transition-[width,height,border-color,background-color] duration-150 ${
          pressed
            ? "w-2.5 h-2.5 border-primary bg-primary"
            : active
              ? "w-4 h-4 border-primary bg-primary/25"
              : "w-3 h-3 border-foreground/75 bg-transparent"
        }`}
        style={{ willChange: "transform" }}
      />

      <div
        ref={chipRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999] hidden md:flex items-center px-2.5 py-1 rounded-sm bg-primary text-primary-foreground font-mono text-[10px] font-semibold uppercase tracking-[0.16em] shadow-lg transition-opacity duration-150 ${
          label ? "opacity-100" : "opacity-0"
        }`}
        style={{ willChange: "transform" }}
      >
        {label}
      </div>
    </>
  );
};

export default CursorGlow;

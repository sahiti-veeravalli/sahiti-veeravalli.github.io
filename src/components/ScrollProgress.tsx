import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-primary"
      style={{
        scaleX: scrollYProgress,
        boxShadow: "0 0 12px hsl(var(--primary) / 0.55)",
        willChange: "transform",
      }}
    />
  );
};

export default ScrollProgress;

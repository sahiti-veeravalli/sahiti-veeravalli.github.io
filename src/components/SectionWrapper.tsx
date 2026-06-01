import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
}

const SectionWrapper = ({ children, className = "" }: SectionWrapperProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, skewY: 5 }}
      animate={inView ? { opacity: 1, y: 0, skewY: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 overflow-hidden ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-16 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-16 right-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
      <div className="relative">{children}</div>
    </motion.div>
  );
};

export default SectionWrapper;

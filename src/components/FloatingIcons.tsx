import { motion } from "framer-motion";
import {
  SiMongodb, SiHtml5, SiCss, SiGit, SiGithub
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const iconData = [
  { Icon: SiHtml5, color: "#E34F26" },
  { Icon: SiCss, color: "#1572B6" },
  { Icon: FaJava, color: "#ED8B00" },
  { Icon: SiGit, color: "#F05032" },
  { Icon: SiGithub, color: "#aaa" },
  { Icon: SiHtml5, color: "#E34F26" },
  { Icon: SiGit, color: "#F05032" },
  { Icon: FaJava, color: "#ED8B00" },
  { Icon: SiGithub, color: "#aaa" },
  { Icon: SiCss, color: "#1572B6" },
  { Icon: SiGit, color: "#F05032" },
  { Icon: FaJava, color: "#ED8B00" },
  { Icon: SiHtml5, color: "#E34F26" },
  { Icon: SiGithub, color: "#aaa" },
  { Icon: SiCss, color: "#1572B6" },
  { Icon: FaJava, color: "#ED8B00" },
  { Icon: SiGit, color: "#F05032" },
  { Icon: SiHtml5, color: "#E34F26" },
  { Icon: SiGithub, color: "#aaa" },
  { Icon: SiCss, color: "#1572B6" },
  { Icon: FaJava, color: "#ED8B00" },
];

const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
};

const avoidCenterRegion = (value: number) => {
  if (value < 35) return value;
  if (value > 65) return value;
  return value < 50 ? Math.max(0, value - 25) : Math.min(100, value + 25);
};

const getIconPosition = (index: number) => {
  const side = index % 2 === 0 ? "left" : "right";
  const slot = Math.floor(index / 2);
  const slotsPerSide = Math.ceil(iconData.length / 2);
  const verticalStep = 88 / slotsPerSide;
  const topBase = 6 + verticalStep / 2 + slot * verticalStep;
  const top = Math.min(94, Math.max(6, topBase + (seededRandom(index * 7 + 2) - 0.5) * 6));
  const leftCenter = side === "left" ? 10 : 90;
  const left = side === "left"
    ? Math.min(24, Math.max(4, leftCenter + (seededRandom(index * 5 + 3) - 0.5) * 6))
    : Math.min(96, Math.max(76, leftCenter + (seededRandom(index * 5 + 3) - 0.5) * 6));

  return { left, top };
};

const FloatingIcons = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {iconData.map(({ Icon, color }, i) => {
        const { left, top } = getIconPosition(i);
        const size = 20 + seededRandom(i * 11 + 3) * 16;
        const duration = 18 + seededRandom(i * 13 + 4) * 30;
        const delay = seededRandom(i * 17 + 5) * 10;
        const rotStart = (seededRandom(i * 19 + 6) - 0.5) * 40;
        const rotEnd = rotStart + (seededRandom(i * 31 + 9) - 0.5) * 60;
        const xDrift = (seededRandom(i * 23 + 7) - 0.5) * 60;
        const yDrift = (seededRandom(i * 29 + 8) - 0.5) * 60;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              fontSize: size,
              color,
              opacity: 0.28,
              willChange: "transform",
            }}
            animate={{
              x: [0, xDrift, -xDrift * 0.5, 0],
              y: [0, yDrift, -yDrift * 0.7, 0],
              rotate: [rotStart, rotEnd, rotStart],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingIcons;

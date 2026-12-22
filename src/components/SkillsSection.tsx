import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { soundEngine } from "@/lib/soundEngine";
import {
  Palette,
  Settings,
  Wrench,
  Brain,
  Code2,
  Box,
  Database,
  TerminalSquare,
  Network,
  Languages as LanguagesIcon,
  Cloud,
} from "lucide-react";

type Skill = { name: string; logo: string; logoClassName?: string };
type Category = {
  index: string;
  title: string;
  icon: typeof Palette;
  skills: Skill[];
};

const categories: Category[] = [
  {
    index: "01",
    title: "Languages",
    icon: LanguagesIcon,
    skills: [
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "Go", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    index: "02",
    title: "Frontend",
    icon: Palette,
    skills: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    ],
  },
  {
    index: "03",
    title: "Backend",
    icon: Settings,
    skills: [
      { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
      { name: "REST APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "JSON", logo: "https://api.iconify.design/vscode-icons/file-type-json.svg" },
    ],
  },
  {
    index: "04",
    title: "Databases & Cloud",
    icon: Cloud,
    skills: [
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "AWS (EC2)", logo: "https://api.iconify.design/fa6-brands/aws.svg?color=%23ff9900" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    ],
  },
  {
    index: "05",
    title: "Dev Tools",
    icon: Wrench,
    skills: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      {
        name: "GitHub",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        logoClassName: "invert [.light_&]:invert-0",
      },
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "Jenkins", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" },
      { name: "Jira", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    ],
  },
];

const fundamentals = [
  { name: "DSA", icon: Code2 },
  { name: "OOP", icon: Box },
  { name: "DBMS", icon: Database },
  { name: "Operating Systems", icon: TerminalSquare },
  { name: "Computer Networks", icon: Network },
];

const SkillsSection = () => {
  const headRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
              [ 03 / Expertise ]
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em]">
              Skills &amp;{" "}
              <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
                stack
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            06 Core Capabilities
          </p>
        </motion.div>

        {/* 6-Cell Architectural Hairline Bento Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-border/80 rounded-sm overflow-hidden bg-border/50 gap-[1px]">
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.06 * idx }}
                onMouseEnter={() => soundEngine.playCardNote(idx)}
                className="group bg-card p-6 md:p-8 flex flex-col justify-between hover:bg-secondary/45 transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-primary tracking-[0.18em]">
                        {category.index}
                      </span>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-foreground group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                    </div>
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-border/80 bg-background/60 hover:border-primary/70 transition-colors"
                      >
                        <img
                          src={skill.logo}
                          alt={skill.name}
                          className={`w-4 h-4 object-contain ${skill.logoClassName ?? ""}`}
                          loading="lazy"
                        />
                        <span className="font-mono text-xs text-foreground/90">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* 6th Cell: Core CS Fundamentals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="group bg-card p-6 md:p-8 flex flex-col justify-between hover:bg-secondary/45 transition-colors duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] text-primary tracking-[0.18em]">
                    06
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-foreground group-hover:text-primary transition-colors">
                    CS Fundamentals
                  </h3>
                </div>
                <Brain className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>

              <div className="flex flex-wrap gap-2">
                {fundamentals.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-border/80 bg-background/60 hover:border-primary/70 transition-colors"
                    >
                      <ItemIcon className="w-3.5 h-3.5 text-primary" />
                      <span className="font-mono text-xs text-foreground/90">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

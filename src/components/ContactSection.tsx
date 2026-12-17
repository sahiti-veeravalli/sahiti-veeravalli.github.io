import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Copy, Check, ArrowUpRight } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";

type Social = {
  index: string;
  label: string;
  href: string;
  username: string;
  copyValue: string;
  icon: React.ReactNode;
};

const socials: Social[] = [
  {
    index: "01",
    label: "GitHub",
    href: "https://github.com/sahiti-veeravalli",
    username: "@sahiti-veeravalli",
    copyValue: "https://github.com/sahiti-veeravalli",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    index: "02",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sahiti-veeravalli/",
    username: "in/sahiti-veeravalli",
    copyValue: "https://www.linkedin.com/in/sahiti-veeravalli/",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#0A66C2">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    index: "03",
    label: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=sahithi.veeravalli19@gmail.com&su=${encodeURIComponent(
      "Interested in working together?"
    )}&body=${encodeURIComponent(
      `Hi Sahiti,

I came across your portfolio and would like to connect.

My details:

• Name:
• Company / Organization:
• Role:
• Reason for reaching out:

Additional message:
(You can include any relevant information here.)

Looking forward to connecting.

Best regards,
[Your Name]
`
    )}`,
    username: "sahithi.veeravalli19@gmail.com",
    copyValue: "sahithi.veeravalli19@gmail.com",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-1.819V7.73L12 14.91l-8.545-7.18v13.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
        <path fill="#34A853" d="M3.455 21.003h-1.82A1.636 1.636 0 010 19.367V7.73l3.455 2.59z" />
        <path fill="#FBBC04" d="M24 5.457v2.273l-3.455 2.59V4.64l1.528-1.146C23.69 2.28 24 3.434 24 5.457z" />
        <path fill="#EA4335" d="M20.545 4.64v5.68L12 14.91 3.455 7.73v-3.09L12 11.82z" />
      </svg>
    ),
  },
];

const ContactCard = ({ social, delay }: { social: Social; delay: number }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    soundEngine.playButtonPress(3);
    try {
      await navigator.clipboard.writeText(social.copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      void error;
    }
  };

  return (
    <motion.a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.55 }}
      onMouseEnter={() => soundEngine.playButtonHover(parseInt(social.index, 10))}
      onClick={() => soundEngine.playButtonPress(parseInt(social.index, 10))}
      data-cursor-label="CONNECT"
      className="group bg-card p-6 md:p-8 flex flex-col justify-between min-h-[190px] hover:bg-secondary/50 transition-colors duration-300"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-primary tracking-[0.2em]">
          [ {social.index} ]
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${social.label}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-border bg-background/60 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-primary" />
                <span className="text-primary">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
          <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-sm border border-border bg-background/70 flex items-center justify-center shrink-0 text-foreground">
          {social.icon}
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">
            {social.label}
          </h3>
          <p className="font-mono text-xs text-muted-foreground truncate mt-0.5">
            {social.username}
          </p>
        </div>
      </div>
    </motion.a>
  );
};

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
              [ 08 / Get in Touch ]
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-8xl font-extrabold uppercase leading-[0.88] tracking-[-0.025em]">
              Let&apos;s create{" "}
              <span className="font-serif-accent italic font-normal lowercase text-primary tracking-normal">
                something amazing
              </span>
            </h2>
          </div>

          <p className="text-muted-foreground text-base md:text-lg max-w-sm leading-relaxed">
            Have a project in mind, an internship or role, or just want to chat? Reach out on any of these.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-border/80 rounded-sm overflow-hidden bg-border/50 gap-[1px]">
          {socials.map((s, idx) => (
            <ContactCard key={s.label} social={s} delay={0.1 + idx * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

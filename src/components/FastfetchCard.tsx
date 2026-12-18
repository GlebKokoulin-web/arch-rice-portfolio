import { motion } from "motion/react";
import { Mail, ArrowUpRight, Terminal } from "lucide-react";
import { PROFILE_DATA } from "../data/portfolio";

interface FastfetchCardProps {
  isFocused: boolean;
  onFocus: () => void;
  themeName: string;
}

export function FastfetchCard({
  isFocused,
  onFocus,
  themeName,
}: FastfetchCardProps) {
  const paletteDots = [
    "var(--accent-mauve)",
    "var(--accent-lavender)",
    "var(--accent-blue)",
    "var(--accent-green)",
    "var(--accent-yellow)",
    "var(--accent-peach)",
    "var(--text-primary)",
  ];

  return (
    <motion.article
      layout
      onClick={onFocus}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`group relative cursor-pointer rounded-2xl border bg-[var(--bg-mantle)]/85 p-6 backdrop-blur-xl transition-colors duration-300 ${
        isFocused
          ? "border-[var(--border-active)] shadow-[0_0_25px_-5px_rgba(180,190,254,0.18)]"
          : "border-[var(--border-subtle)] hover:border-[var(--border-active)]/50"
      }`}
    >
      {/* Header Bar */}
      <div className="mb-5 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-2 text-[var(--text-muted)]">
          <Terminal size={13} className="text-[var(--accent-lavender)]" />
          <span className="text-[var(--accent-lavender)]">fastfetch</span>
          <span>/</span>
          <span>developer profile</span>
        </div>

        {isFocused && (
          <div className="flex items-center gap-1.5 text-[10px] tracking-wider text-[var(--accent-green)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
            <span>FOCUSED</span>
          </div>
        )}
      </div>

      {/* Title & Subtitle */}
      <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
        {PROFILE_DATA.title}
      </h2>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        {PROFILE_DATA.subtitle}
      </p>

      {/* Main Content: Crest + Specs */}
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        {/* Stylized Arch Crest Box */}
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/90 shadow-inner">
          <div
            className="absolute inset-3 rounded-lg opacity-20 blur-md"
            style={{ background: "var(--accent-lavender)" }}
          />
          <svg
            width="52"
            height="52"
            viewBox="0 0 24 24"
            fill="none"
            className="relative z-10 text-[var(--accent-lavender)] transition-transform duration-300 group-hover:scale-105"
          >
            <path
              d="M12 2L22 20H17.8L12 9.5L6.2 20H2L12 2Z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="currentColor"
              fillOpacity="0.15"
            />
            <path d="M12 13L15.5 19.5H8.5L12 13Z" fill="currentColor" />
          </svg>
        </div>

        {/* Key-Value Specs */}
        <div className="flex-1 space-y-2 font-mono text-xs">
          {PROFILE_DATA.specs.map((item) => (
            <div key={item.key} className="flex items-baseline gap-3">
              <span className="w-16 shrink-0 text-[var(--text-muted)]">
                {item.key}:
              </span>
              <span className="text-[var(--text-primary)]">{item.value}</span>
            </div>
          ))}

          {/* Backend Roadmap Progress Bar */}
          <div className="flex items-center gap-3 pt-1">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-crust)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${PROFILE_DATA.roadmapProgress}%` }}
                transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--accent-mauve), var(--accent-lavender))",
                }}
              />
            </div>
            <span className="text-[11px] text-[var(--text-muted)]">
              {PROFILE_DATA.roadmapProgress}%
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={PROFILE_DATA.links.email}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-lavender)] px-4 py-2 text-xs font-semibold text-[var(--bg-base)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Mail size={14} />
          <span>Contact Me</span>
        </a>

        <a
          href={PROFILE_DATA.links.github}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-crust)]/90 px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-active)]"
        >
          <span>GitHub</span>
          <ArrowUpRight size={14} className="text-[var(--text-muted)]" />
        </a>
      </div>

      {/* Bottom Terminal Color Swatches */}
      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)]/60 pt-4">
        <div className="flex items-center gap-1.5">
          {paletteDots.map((color, idx) => (
            <span
              key={idx}
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
          {themeName}
        </span>
      </div>
    </motion.article>
  );
}

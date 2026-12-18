import { motion } from "motion/react";
import { Folder, ArrowUpRight } from "lucide-react";
import { TECH_STACK } from "../data/portfolio";

interface TechStackCardProps {
  isFocused: boolean;
  onFocus: () => void;
}

export function TechStackCard({ isFocused, onFocus }: TechStackCardProps) {
  return (
    <motion.article
      layout
      onClick={onFocus}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08 }}
      className={`cursor-pointer rounded-2xl border bg-[var(--bg-mantle)]/85 p-6 backdrop-blur-xl transition-colors duration-300 ${
        isFocused
          ? "border-[var(--border-active)] shadow-[0_0_25px_-5px_rgba(180,190,254,0.18)]"
          : "border-[var(--border-subtle)] hover:border-[var(--border-active)]/50"
      }`}
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <Folder size={13} className="text-[var(--accent-blue)]" />
          <span className="text-[var(--text-secondary)]">~/.config</span>
          <span>/</span>
          <span>tooling</span>
        </div>
        <span>02</span>
      </div>

      <h3 className="text-xl font-bold text-[var(--text-primary)]">
        Tech Stack & Dotfiles
      </h3>

      {/* Grouped Tech Pills */}
      <div className="mt-5 space-y-3.5">
        {TECH_STACK.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <span className="w-28 shrink-0 font-mono text-xs text-[var(--text-muted)]">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <span
                  key={tech.name}
                  style={{ color: tech.color }}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-crust)]/90 px-2.5 py-1 font-mono text-xs transition-transform hover:-translate-y-0.5"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Link */}
      <div className="mt-6">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:text-[var(--accent-lavender)]"
        >
          <span>View dotfiles</span>
          <ArrowUpRight size={13} />
        </a>
      </div>
    </motion.article>
  );
}

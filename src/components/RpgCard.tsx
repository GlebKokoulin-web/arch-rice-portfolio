import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import imgRpg from "../assets/img/rpg.svg";

interface RpgCardProps {
  isFocused: boolean;
  onFocus: () => void;
  onExploreLab: () => void;
}

export function RpgCard({ isFocused, onFocus, onExploreLab }: RpgCardProps) {
  return (
    <motion.article
      layout
      onClick={onFocus}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.12 }}
      className={`group cursor-pointer rounded-2xl border bg-[var(--bg-mantle)]/85 p-6 backdrop-blur-xl transition-colors duration-300 ${
        isFocused
          ? "border-[var(--accent-peach)] shadow-[0_0_25px_-5px_rgba(250,179,135,0.18)]"
          : "border-[var(--border-subtle)] hover:border-[var(--accent-peach)]/50"
      }`}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
        {/* Left Text Column */}
        <div className="md:col-span-7">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs">
            <span className="font-semibold text-[var(--accent-peach)]">
              03 / RPG LAB
            </span>
            <span className="text-[var(--text-muted)]">•</span>
            <span className="tracking-wider text-[var(--text-muted)] uppercase">
              In Development
            </span>
          </div>

          <h3
            className="text-xl leading-relaxed tracking-wide text-[var(--accent-peach)] sm:text-2xl"
            style={{ fontFamily: "var(--font-pixel)" }}
          >
            Emberwild
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            A browser RPG experiment in tile maps, turn-based combat, and tiny
            worlds.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Canvas API", "TypeScript"].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--accent-peach)]/30 bg-[var(--accent-peach)]/10 px-2.5 py-1 font-mono text-xs text-[var(--accent-peach)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onExploreLab();
            }}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-peach)]"
          >
            <span>Explore the lab</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Right Pixel Art Campfire Scene */}
        <div className="md:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#191528]">
            {/* Campfire Scene */}

            <img src={imgRpg} alt="image Rpg" />

            {/* Warm Campfire Ambient Glow */}
            <div
              className="pointer-events-none absolute bottom-2 left-1/2 h-16 w-24 -translate-x-1/2 rounded-full opacity-35 blur-xl transition-opacity duration-300 group-hover:opacity-60"
              style={{ background: "var(--accent-peach)" }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

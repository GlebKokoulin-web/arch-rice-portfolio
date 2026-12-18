import { motion } from "motion/react";
import { Briefcase, ArrowUpRight, Zap } from "lucide-react";

interface CommercialCardProps {
  isFocused: boolean;
  onFocus: () => void;
  onOpenCaseStudy: () => void;
}

export function CommercialCard({
  isFocused,
  onFocus,
  onOpenCaseStudy,
}: CommercialCardProps) {
  return (
    <motion.article
      layout
      onClick={onFocus}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className={`group cursor-pointer rounded-2xl border bg-[var(--bg-mantle)]/85 p-6 backdrop-blur-xl transition-colors duration-300 ${
        isFocused
          ? "border-[var(--border-active)] shadow-[0_0_25px_-5px_rgba(180,190,254,0.18)]"
          : "border-[var(--border-subtle)] hover:border-[var(--border-active)]/50"
      }`}
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between font-mono text-xs">
        <div className="flex items-center gap-2 text-[var(--text-muted)]">
          <Briefcase size={13} className="text-[var(--accent-blue)]" />
          <span className="font-semibold text-[var(--accent-blue)]">02</span>
          <span>/</span>
          <span className="tracking-wider uppercase">Featured Commercial</span>
        </div>

        <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-crust)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
          SAMPLE PROJECT
        </span>
      </div>

      {/* Embedded Dashboard Preview Mockup */}
      <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/95 transition-transform duration-300 group-hover:border-[var(--border-active)]/40">
        {/* Mini Browser Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)]/70 bg-[var(--bg-crust)]/60 px-3.5 py-2 font-mono text-[10px] text-[var(--text-muted)]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-red)]/80" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-yellow)]/80" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-green)]/80" />
            <span className="ml-2 text-[var(--text-secondary)]">
              relay.app / overview
            </span>
          </div>
          <span className="hidden sm:inline">DEMO WORKSPACE</span>
        </div>

        {/* Mini App Body */}
        <div className="grid grid-cols-12 gap-3 p-3.5 text-xs">
          {/* Mini Sidebar */}
          <div className="col-span-4 hidden border-r border-[var(--border-subtle)]/50 pr-3 sm:block">
            <div className="mb-3 flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
              <Zap size={12} className="text-[var(--accent-lavender)]" />
              <span>relay</span>
            </div>
            <div className="mb-1.5 font-mono text-[9px] text-[var(--text-muted)]">
              WORKSPACE
            </div>
            <ul className="space-y-1 text-[11px]">
              <li className="rounded bg-[var(--bg-crust)] px-2 py-1 font-medium text-[var(--accent-lavender)]">
                • Overview
              </li>
              <li className="px-2 py-1 text-[var(--text-muted)]">• Orders</li>
              <li className="px-2 py-1 text-[var(--text-muted)]">
                • Customers
              </li>
              <li className="px-2 py-1 text-[var(--text-muted)]">• Settings</li>
            </ul>
          </div>

          {/* Mini Metrics & Chart */}
          <div className="col-span-12 sm:col-span-8">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-semibold text-[var(--text-primary)]">
                Store overview
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                Last 30 days ⌄
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[var(--border-subtle)]/70 bg-[var(--bg-mantle)] p-2">
                <div className="text-[10px] text-[var(--text-muted)]">
                  Revenue
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    $48,260
                  </span>
                  <span className="font-mono text-[9px] text-[var(--accent-green)]">
                    +12.4%
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)]/70 bg-[var(--bg-mantle)] p-2">
                <div className="text-[10px] text-[var(--text-muted)]">
                  Orders
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    1,482
                  </span>
                  <span className="font-mono text-[9px] text-[var(--accent-green)]">
                    +8.2%
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)]/70 bg-[var(--bg-mantle)] p-2">
                <div className="text-[10px] text-[var(--text-muted)]">
                  Conversion
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    3.8%
                  </span>
                  <span className="font-mono text-[9px] text-[var(--accent-lavender)]">
                    +0.6 pp
                  </span>
                </div>
              </div>
            </div>

            {/* SVG Smooth Area Chart */}
            <div className="mt-2.5 rounded-lg border border-[var(--border-subtle)]/70 bg-[var(--bg-mantle)] p-2.5">
              <div className="mb-1 flex items-center justify-between text-[10px]">
                <span className="text-[var(--text-secondary)]">
                  Revenue over time
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] text-[var(--accent-lavender)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lavender)]" />
                  Revenue
                </span>
              </div>
              <svg
                viewBox="0 0 320 56"
                className="h-12 w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--accent-lavender)"
                      stopOpacity="0.35"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--accent-lavender)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M0 42 Q 40 20, 80 32 T 160 24 T 240 16 T 320 10 L 320 56 L 0 56 Z"
                  fill="url(#chartGrad)"
                />
                <path
                  d="M0 42 Q 40 20, 80 32 T 160 24 T 240 16 T 320 10"
                  fill="none"
                  stroke="var(--accent-lavender)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Project Info */}
      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">
            Relay Commerce
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            An analytics dashboard for tracking sales, orders, and conversion.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["React", "TypeScript", "Tailwind"].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-crust)] px-2.5 py-1 font-mono text-xs text-[var(--accent-blue)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenCaseStudy();
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-crust)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--accent-lavender)]"
        >
          <span>Case study</span>
          <ArrowUpRight size={14} />
        </button>
      </div>
    </motion.article>
  );
}

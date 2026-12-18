import { motion } from "motion/react";
import { Moon, Sparkles } from "lucide-react";
import {
  WORKSPACES,
  type WorkspaceId,
  type ThemeMode,
} from "../data/portfolio";

interface WaybarProps {
  activeWorkspace: WorkspaceId;
  onSelectWorkspace: (id: WorkspaceId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function Waybar({
  activeWorkspace,
  onSelectWorkspace,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: WaybarProps) {
  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
      <div className="flex h-12 items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-mantle)]/80 px-4 shadow-lg backdrop-blur-xl">
        {/* Left: Arch Triangle Logo + Hostname */}
        <button
          onClick={() => onSelectWorkspace("overview")}
          className="flex items-center gap-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-opacity hover:opacity-80"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[var(--accent-lavender)]"
          >
            <path
              d="M12 3L21 20H17.2L12 10.2L6.8 20H3L12 3Z"
              fill="currentColor"
            />
          </svg>
          <span>gleb@arch</span>
        </button>

        {/* Center: Hyprland Workspaces */}
        <nav
          className="hidden items-center gap-1 sm:flex"
          aria-label="Workspaces"
        >
          {WORKSPACES.map((ws) => {
            const isActive = activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="waybar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-[var(--border-active)]/40 bg-[var(--bg-crust)]"
                  />
                )}
                <span className="relative z-10">
                  {ws.number}: {ws.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Ctrl+K, Theme Switcher, Status */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-crust)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
            title="Open Command Palette"
          >
            Ctrl + K
          </button>

          <button
            onClick={onToggleTheme}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-crust)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--accent-mauve)]"
            title={`Theme: ${theme === "catppuccin" ? "Catppuccin Mocha" : "Tokyo Night"}`}
          >
            {theme === "catppuccin" ? (
              <Moon size={13} />
            ) : (
              <Sparkles size={13} />
            )}
          </button>

          <div className="hidden items-center gap-2 rounded-full border border-[var(--accent-green)]/30 bg-[var(--accent-green)]/10 px-3 py-1 font-mono text-[11px] text-[var(--accent-green)] md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-green)]" />
            <span>Open to work</span>
          </div>
        </div>
      </div>
    </header>
  );
}

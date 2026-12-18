import { useEffect, useState } from 'react';
import { Waybar } from './components/Waybar';
import { FastfetchCard } from './components/FastfetchCard';
import { TechStackCard } from './components/TechStackCard';
import { CommercialCard } from './components/CommercialCard';
import { RpgCard } from './components/RpgCard';
import type { ThemeMode, WorkspaceId } from './data/portfolio';

type FocusedWindow = 'fastfetch' | 'stack' | 'commercial' | 'rpg';

export function App() {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceId>('overview');
  const [theme, setTheme] = useState<ThemeMode>('catppuccin');
  const [focusedWindow, setFocusedWindow] = useState<FocusedWindow>('fastfetch');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Переключение воркспейсов автоматически подсвечивает нужное окно
  const handleSelectWorkspace = (id: WorkspaceId) => {
    setActiveWorkspace(id);
    if (id === 'overview') setFocusedWindow('fastfetch');
    if (id === 'commercial') setFocusedWindow('commercial');
    if (id === 'rpg-lab') setFocusedWindow('rpg');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
      if (
        document.activeElement?.tagName !== 'INPUT' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        if (e.key === '1') handleSelectWorkspace('overview');
        if (e.key === '2') handleSelectWorkspace('commercial');
        if (e.key === '3') handleSelectWorkspace('rpg-lab');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'catppuccin' ? 'tokyo' : 'catppuccin'));
  };

  const themeDisplayName =
    theme === 'catppuccin' ? 'CATPPUCCIN / MOCHA' : 'TOKYO / NIGHT';

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden pb-8">
      {/* Ambient Radial Glow */}
      <div
        className="pointer-events-none fixed -top-40 left-1/4 h-[500px] w-[500px] rounded-full opacity-15 blur-[140px]"
        style={{ background: 'var(--accent-mauve)' }}
      />
      <div
        className="pointer-events-none fixed top-1/3 right-1/4 h-[450px] w-[450px] rounded-full opacity-10 blur-[140px]"
        style={{ background: 'var(--accent-blue)' }}
      />

      <div>
        <Waybar
          activeWorkspace={activeWorkspace}
          onSelectWorkspace={handleSelectWorkspace}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
        />

        <main className="mx-auto mt-10 max-w-6xl px-4">
          {/* Hero Header */}
          <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent-mauve)]">&gt;_</span>
                <span className="text-[var(--text-primary)]">~/portfolio</span>
                <span>/</span>
                <span>
                  {activeWorkspace === 'overview' && '01 OVERVIEW'}
                  {activeWorkspace === 'commercial' && '02 COMMERCIAL'}
                  {activeWorkspace === 'rpg-lab' && '03 RPG LAB'}
                </span>
              </div>

              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
                <span className="text-[var(--text-primary)]">Gleb</span>
                <span className="text-[var(--accent-mauve)]">.sh</span>
              </h1>

              <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
                I build frontend interfaces and experiment with small web games.
              </p>
            </div>

            <div className="hidden text-right font-mono text-[11px] leading-relaxed text-[var(--text-muted)] sm:block">
              <div>
                SYS <span className="mx-1">/</span>{' '}
                <span className="text-[var(--text-secondary)]">ARCH LINUX</span>
              </div>
              <div>
                WM <span className="mx-1">/</span>{' '}
                <span className="text-[var(--text-secondary)]">HYPRLAND</span>
              </div>
            </div>
          </section>

          {/* Main Hyprland Bento Grid */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column (5 cols on desktop) */}
            {(activeWorkspace === 'overview' || activeWorkspace === 'commercial') && (
              <div
                className={`flex flex-col gap-6 ${
                  activeWorkspace === 'overview'
                    ? 'lg:col-span-5'
                    : 'lg:col-span-5'
                }`}
              >
                <FastfetchCard
                  isFocused={focusedWindow === 'fastfetch'}
                  onFocus={() => setFocusedWindow('fastfetch')}
                  themeName={themeDisplayName}
                />
                {activeWorkspace === 'overview' && (
                  <TechStackCard
                    isFocused={focusedWindow === 'stack'}
                    onFocus={() => setFocusedWindow('stack')}
                  />
                )}
              </div>
            )}

            {/* Right Column (7 cols on desktop, full width on rpg-lab) */}
            <div
              className={`flex flex-col gap-6 ${
                activeWorkspace === 'rpg-lab' ? 'lg:col-span-12' : 'lg:col-span-7'
              }`}
            >
              {(activeWorkspace === 'overview' ||
                activeWorkspace === 'commercial') && (
                <CommercialCard
                  isFocused={focusedWindow === 'commercial'}
                  onFocus={() => setFocusedWindow('commercial')}
                  onOpenCaseStudy={() => handleSelectWorkspace('commercial')}
                />
              )}

              {(activeWorkspace === 'overview' ||
                activeWorkspace === 'rpg-lab') && (
                <RpgCard
                  isFocused={focusedWindow === 'rpg'}
                  onFocus={() => setFocusedWindow('rpg')}
                  onExploreLab={() => handleSelectWorkspace('rpg-lab')}
                />
              )}
            </div>
          </section>
        </main>
      </div>

      {/* Minimal System Footer */}
      <footer className="mx-auto mt-14 w-full max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[var(--border-subtle)]/60 pt-5 font-mono text-xs text-[var(--text-muted)] sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-[var(--accent-mauve)]">&gt;_</span>
            <span className="font-semibold text-[var(--text-primary)]">
              gleb.sh
            </span>
            <span>/</span>
            <span>developer portfolio</span>
          </div>

          <div className="text-[11px] tracking-wider uppercase">
            {theme.toUpperCase()} {theme === 'catppuccin' ? 'MOCHA' : ''} •
            WAYBAR INSPIRED
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;


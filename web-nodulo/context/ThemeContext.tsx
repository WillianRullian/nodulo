"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, ChevronDown, Moon, Palette, Sun } from "lucide-react";

export type AppTheme = "light" | "dark";
export type DesignPalette = "editorial" | "swiss" | "botanica";

export type DesignPaletteMeta = {
  id: DesignPalette;
  name: string;
  shortName: string;
  tagline: string;
  typography: string;
  swatches: {
    light: [string, string, string];
    dark: [string, string, string];
  };
};

export const DESIGN_PALETTES: readonly DesignPaletteMeta[] = [
  {
    id: "editorial",
    name: "Caderno Editorial",
    shortName: "Editorial",
    tagline: "Papel marfim quente, terracota e tinta prussiana para leitura longa.",
    typography: "Newsreader · Plus Jakarta Sans",
    swatches: {
      light: ["#FAF8F4", "#A63D2B", "#1E4463"],
      dark: ["#161513", "#E57A63", "#7EB2DB"],
    },
  },
  {
    id: "swiss",
    name: "Laboratório Suíço",
    shortName: "Suíço",
    tagline: "Precisão técnica, grade nítida de 1px, azul cobalto e ocre.",
    typography: "IBM Plex Sans · IBM Plex Mono",
    swatches: {
      light: ["#F6F7F8", "#1D4ED8", "#925605"],
      dark: ["#13161A", "#60A5FA", "#E6A84C"],
    },
  },
  {
    id: "botanica",
    name: "Botânica Mineral",
    shortName: "Botânica",
    tagline: "Evolução orgânica do NÓDULO em pinho mineral e cobre oxidado.",
    typography: "Fraunces · DM Sans",
    swatches: {
      light: ["#F5F4F0", "#235347", "#9A5B3A"],
      dark: ["#141816", "#76B8A3", "#DE9670"],
    },
  },
] as const;

type ThemeContextValue = {
  theme: AppTheme;
  setTheme: (next: AppTheme) => void;
  toggleTheme: () => void;
  palette: DesignPalette;
  setPalette: (next: DesignPalette) => void;
};

const THEME_STORAGE_KEY = "nodulo:chat-theme:v1";
const PALETTE_STORAGE_KEY = "nodulo:design-palette:v1";
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const ThemeContext = createContext<ThemeContextValue | null>(null);

function isValidTheme(value: string | null): value is AppTheme {
  return value === "light" || value === "dark";
}

function isValidPalette(value: string | null): value is DesignPalette {
  return value === "editorial" || value === "swiss" || value === "botanica";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<AppTheme>("light");
  const [palette, setPaletteState] = useState<DesignPalette>("botanica");
  const [ready, setReady] = useState(false);

  useIsomorphicLayoutEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidTheme(savedTheme)) {
        document.documentElement.dataset.theme = savedTheme;
        document.documentElement.style.colorScheme = savedTheme;
        setThemeState(savedTheme);
      } else {
        document.documentElement.dataset.theme = "light";
        document.documentElement.style.colorScheme = "light";
      }

      const savedPalette = localStorage.getItem(PALETTE_STORAGE_KEY);
      if (isValidPalette(savedPalette)) {
        document.documentElement.dataset.palette = savedPalette;
        setPaletteState(savedPalette);
      } else {
        document.documentElement.dataset.palette = "botanica";
      }
    } catch {
      // Keeps defaults when storage is unavailable.
    }
    setReady(true);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Preference remains active for this session.
    }
  }, [ready, theme]);

  useIsomorphicLayoutEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.palette = palette;
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, palette);
    } catch {
      // Preference remains active for this session.
    }
  }, [ready, palette]);

  const setTheme = useCallback((next: AppTheme) => setThemeState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((current) => (current === "dark" ? "light" : "dark")),
    [],
  );
  const setPalette = useCallback((next: DesignPalette) => setPaletteState(next), []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, palette, setPalette }),
    [palette, setPalette, setTheme, theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useAppTheme precisa ser utilizado dentro de ThemeProvider.");
  return value;
}

export function ThemeToggleButton({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useAppTheme();
  const nextLabel = theme === "dark" ? "claro" : "escuro";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`global-theme-toggle ${className}`.trim()}
      aria-label={`Ativar modo ${nextLabel}`}
      title={`Ativar modo ${nextLabel}`}
    >
      {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}

export function ThemePaletteSelector({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { palette, setPalette, theme } = useAppTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeMeta = DESIGN_PALETTES.find((item) => item.id === palette) ?? DESIGN_PALETTES[2];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`palette-selector ${className}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={`palette-selector-trigger ${compact ? "palette-selector-trigger-compact" : ""}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tema visual: ${activeMeta.name}. Clique para alternar`}
        title={`Tema visual: ${activeMeta.name}`}
      >
        <Palette size={15} aria-hidden="true" className="text-fg-secondary shrink-0" />
        <span
          className="palette-dot"
          style={{ backgroundColor: activeMeta.swatches[theme][1] }}
          aria-hidden="true"
        />
        <span className={compact ? "hidden sm:inline" : "inline"}>{activeMeta.shortName}</span>
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={`text-fg-muted transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div role="menu" aria-label="Escolher tema visual" className="palette-selector-menu">
          <div className="palette-selector-heading">Tema visual</div>
          {DESIGN_PALETTES.map((item) => {
            const isActive = item.id === palette;
            const swatches = item.swatches[theme];
            return (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => {
                  setPalette(item.id);
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`palette-selector-option ${isActive ? "palette-selector-option-active" : ""}`}
              >
                <span className="palette-swatch-strip" aria-hidden="true">
                  {swatches.map((hex) => (
                    <span
                      key={hex}
                      className="palette-swatch-chip"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-[13px] font-medium text-fg leading-snug">
                    {item.name}
                  </span>
                  <span className="block text-[11px] text-fg-muted leading-snug truncate">
                    {item.typography}
                  </span>
                </span>
                {isActive && (
                  <Check size={15} aria-hidden="true" className="text-accent shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AppearanceControls() {
  const { palette, setPalette, theme, setTheme } = useAppTheme();

  return (
    <section
      aria-labelledby="appearance-heading"
      className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5 sm:p-6 shadow-[var(--shadow-card)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <h2 id="appearance-heading" className="font-display text-lg font-semibold text-fg">
            Aparência e tema visual
          </h2>
          <p className="mt-1 text-xs leading-5 text-fg-secondary">
            Escolha a identidade tipográfica e cromática do NÓDULO e o modo de iluminação. Sua preferência é salva neste navegador.
          </p>
        </div>
        <div
          role="group"
          aria-label="Modo de iluminação"
          className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle p-1 text-xs"
        >
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-pressed={theme === "light"}
            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 font-medium transition-colors duration-150 ${
              theme === "light"
                ? "bg-surface text-fg shadow-xs"
                : "text-fg-secondary hover:text-fg"
            }`}
          >
            <Sun size={14} aria-hidden="true" />
            Claro
          </button>
          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-pressed={theme === "dark"}
            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 font-medium transition-colors duration-150 ${
              theme === "dark"
                ? "bg-surface text-fg shadow-xs"
                : "text-fg-secondary hover:text-fg"
            }`}
          >
            <Moon size={14} aria-hidden="true" />
            Escuro
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {DESIGN_PALETTES.map((item) => {
          const isActive = item.id === palette;
          const swatches = item.swatches[theme];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPalette(item.id)}
              aria-pressed={isActive}
              className={`group flex flex-col gap-3 rounded-[var(--radius-md)] border p-4 text-left transition-colors duration-150 ${
                isActive
                  ? "border-accent bg-accent-soft/45"
                  : "border-border-subtle bg-subtle/40 hover:border-border-strong hover:bg-subtle/80"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {swatches.map((hex) => (
                    <span
                      key={hex}
                      className="size-5 rounded-[var(--radius-sm)] border border-border-subtle"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                {isActive ? (
                  <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-fg">
                    <Check size={12} aria-hidden="true" />
                    Ativo
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-fg-muted">Selecionar</span>
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-fg">{item.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-fg-muted">{item.typography}</div>
                <p className="mt-2 text-xs leading-5 text-fg-secondary">{item.tagline}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

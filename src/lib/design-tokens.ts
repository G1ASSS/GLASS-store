/**
 * G1ASS Store — Design System Tokens
 * Theme: Luxury Minimalist, Obsidian & Glass (Glassmorphism)
 * Primary: Deep Dark Mode | Secondary: Elegant Light Mode
 */

export const colors = {
  /* ── Obsidian Dark Palette ── */
  obsidian: {
    950: "#030304",
    900: "#09090b",
    850: "#0c0c0f",
    800: "#111114",
    700: "#18181b",
    600: "#27272a",
    500: "#3f3f46",
    400: "#52525b",
    300: "#71717a",
    200: "#a1a1aa",
    100: "#d4d4d8",
    50: "#f4f4f5",
  },

  /* ── Glass Accent Palette ── */
  glass: {
    white: "rgba(255, 255, 255, 0.06)",
    whiteMd: "rgba(255, 255, 255, 0.10)",
    whiteLg: "rgba(255, 255, 255, 0.15)",
    whiteXl: "rgba(255, 255, 255, 0.20)",
    border: "rgba(255, 255, 255, 0.08)",
    borderHover: "rgba(255, 255, 255, 0.15)",
    borderActive: "rgba(255, 255, 255, 0.22)",
  },

  /* ── Brand Accent ── */
  brand: {
    primary: "#c8a97e",       // Warm gold
    primaryLight: "#dfc5a4",
    primaryDark: "#a88a5e",
    secondary: "#7dd3fc",     // Ice blue
    secondaryDark: "#38bdf8",
    accent: "#f0abfc",        // Soft violet
  },

  /* ── Semantic ── */
  semantic: {
    success: "#4ade80",
    warning: "#fbbf24",
    error: "#f87171",
    info: "#60a5fa",
  },

  /* ── Elegant Light Mode ── */
  light: {
    bg: "#fafafa",
    surface: "#ffffff",
    surfaceElevated: "#f5f5f5",
    text: "#09090b",
    textMuted: "#71717a",
    border: "rgba(0, 0, 0, 0.06)",
    borderHover: "rgba(0, 0, 0, 0.12)",
    glassBg: "rgba(255, 255, 255, 0.70)",
    glassBorder: "rgba(0, 0, 0, 0.06)",
  },
} as const;

export const glassmorphism = {
  /** Standard glass panel */
  panel: {
    background: "rgba(255, 255, 255, 0.05)",
    backdropBlur: "blur(24px)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "24px",
  },
  /** Elevated glass card */
  card: {
    background: "rgba(255, 255, 255, 0.07)",
    backdropBlur: "blur(32px)",
    border: "1px solid rgba(255, 255, 255, 0.10)",
    borderRadius: "20px",
  },
  /** Navigation bar glass */
  nav: {
    background: "rgba(12, 12, 15, 0.72)",
    backdropBlur: "blur(40px) saturate(180%)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "28px",
  },
  /** Light mode glass */
  light: {
    background: "rgba(255, 255, 255, 0.60)",
    backdropBlur: "blur(24px)",
    border: "1px solid rgba(0, 0, 0, 0.06)",
    borderRadius: "24px",
  },
} as const;

export const typography = {
  fontFamily: {
    sans: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'Geist Mono', 'SF Mono', 'Fira Code', monospace",
    display: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  /** Font sizes: [fontSize, lineHeight] */
  scale: {
    "display-2xl": ["4.5rem", "1.1"],
    "display-xl": ["3.75rem", "1.1"],
    "display-lg": ["3rem", "1.15"],
    "display-md": ["2.25rem", "1.2"],
    "display-sm": ["1.875rem", "1.25"],
    "heading-lg": ["1.5rem", "1.35"],
    "heading-md": ["1.25rem", "1.4"],
    "heading-sm": ["1.125rem", "1.45"],
    "body-lg": ["1.125rem", "1.6"],
    "body-md": ["1rem", "1.6"],
    "body-sm": ["0.875rem", "1.5"],
    caption: ["0.75rem", "1.4"],
    overline: ["0.6875rem", "1.3"],
  },
  letterSpacing: {
    tighter: "-0.04em",
    tight: "-0.02em",
    normal: "0",
    wide: "0.04em",
    wider: "0.08em",
    widest: "0.16em",
  },
} as const;

export const spacing = {
  page: {
    mobile: "1rem",
    tablet: "2rem",
    desktop: "4rem",
  },
  section: {
    sm: "3rem",
    md: "5rem",
    lg: "8rem",
  },
} as const;

export const shadows = {
  glass: "0 8px 32px rgba(0, 0, 0, 0.37)",
  glassLight: "0 8px 32px rgba(0, 0, 0, 0.08)",
  elevated: "0 24px 48px -12px rgba(0, 0, 0, 0.50)",
  glow: {
    gold: "0 0 60px rgba(200, 169, 126, 0.15)",
    blue: "0 0 60px rgba(125, 211, 252, 0.12)",
    violet: "0 0 60px rgba(240, 171, 252, 0.10)",
  },
} as const;

export const animation = {
  duration: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
    glacial: "800ms",
  },
  easing: {
    default: "cubic-bezier(0.4, 0, 0.2, 1)",
    smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
    bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    spring: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
} as const;

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

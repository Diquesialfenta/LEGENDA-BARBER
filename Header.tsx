@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;500;600;700;800;900&family=Inter:wght@200;300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-serif: "Cinzel", Georgia, serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  /* Premium High-Contrast Monochromatic palette - Swiss & Brutalist Luxury tones */
  --color-brand-black: #050505;
  --color-brand-dark: #0c0c0c;
  --color-brand-gray: #161616;
  --color-brand-light-gray: #2e2e2e;
  --color-brand-silver: #8e8e8e;
  --color-brand-white: #ffffff;
}

/* Custom premium scrollbar styling in pure dark */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

::-webkit-scrollbar-track {
  background: #050505;
}

::-webkit-scrollbar-thumb {
  background: #111111;
  border: 1px solid #222222;
}

::-webkit-scrollbar-thumb:hover {
  background: #ffffff;
}

/* Monochromatic custom properties */
.mono-text-gradient {
  background: linear-gradient(180deg, #ffffff 20%, #bfbfbf 60%, #737373 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.mono-border {
  border-color: rgba(255, 255, 255, 0.08);
}

.mono-border-glow {
  box-shadow: 0 0 40px rgba(255, 255, 255, 0.015);
}

/* Premium Noise Grain Overlay for texture */
.noise-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  content: "";
  opacity: 0.025;
  z-index: 9999;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

/* Luxury Card Corners & Hair-thin Borders */
.luxury-corner-border {
  position: relative;
}
.luxury-corner-border::before, .luxury-corner-border::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  border-color: rgba(255, 255, 255, 0.3);
  border-style: solid;
  pointer-events: none;
  transition: all 0.3s ease;
}
.luxury-corner-border::before {
  top: -1px;
  left: -1px;
  border-width: 1px 0 0 1px;
}
.luxury-corner-border::after {
  bottom: -1px;
  right: -1px;
  border-width: 0 1px 1px 0;
}
.luxury-corner-border:hover::before {
  width: 14px;
  height: 14px;
  border-color: #ffffff;
}
.luxury-corner-border:hover::after {
  width: 14px;
  height: 14px;
  border-color: #ffffff;
}

/* Line patterns */
.luxury-line-pattern {
  background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Base custom interactive states */
html {
  scroll-behavior: smooth;
  background-color: #050505;
  color: #eeeeee;
  letter-spacing: -0.015em;
}

body {
  overflow-x: hidden;
  font-family: var(--font-sans);
  background-color: #050505;
}

/* Subtle smooth background transition hover effect */
.hover-bg-transition {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Extra sharp button style */
.btn-editorial {
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
.btn-editorial::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
  transition: all 0.6s ease;
}
.btn-editorial:hover::before {
  left: 100%;
}

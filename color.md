@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  /* Steel Blue theme — cool neutral ramp + blue accent, blended together */
  --color-ink-50: #f4f7fa;
  --color-ink-100: #e6ecf2;
  --color-ink-200: #cbd7e2;
  --color-ink-300: #a7b9c9;
  --color-ink-400: #7c93a8;
  --color-ink-500: #5c7488;
  --color-ink-600: #465a6c;
  --color-ink-700: #364656;
  --color-ink-800: #232f3b;
  --color-ink-900: #151d26;
  --color-ink-950: #0a0f15;

  --color-copper-50: #eef4f9;
  --color-copper-100: #d7e6f1;
  --color-copper-200: #aecbe1;
  --color-copper-300: #82adcf;
  --color-copper-400: #5a90ba;
  --color-copper-500: #3373a6;
  --color-copper-600: #295c86;
  --color-copper-700: #204768;
  --color-copper-800: #17334b;
  --color-copper-900: #0f2131;
  --color-copper-950: #08131d;

  --color-signal-green-50: #eef8f2;
  --color-signal-green-100: #d7efe1;
  --color-signal-green-200: #addfc3;
  --color-signal-green-300: #82cca5;
  --color-signal-green-400: #6bbf8e;
  --color-signal-green-500: #4a9b6e;
  --color-signal-green-600: #3a7d57;
  --color-signal-green-700: #2c5f42;
  --color-signal-green-800: #1f452f;
  --color-signal-green-900: #142e1f;
  --color-signal-green-950: #0b1a12;

  --color-signal-red-50: #fbeeec;
  --color-signal-red-100: #f6d7d1;
  --color-signal-red-200: #e9ac9e;
  --color-signal-red-300: #dc816d;
  --color-signal-red-400: #cd5c47;
  --color-signal-red-500: #b4483a;
  --color-signal-red-600: #94382d;
  --color-signal-red-700: #742b22;
  --color-signal-red-800: #521e18;
  --color-signal-red-900: #34130f;
  --color-signal-red-950: #1d0a08;

  --font-display: 'JetBrains Mono', ui-monospace, monospace;
  --font-body: 'Inter', ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-family: var(--font-body);
  }

  h1, h2, h3, .font-display {
    font-family: var(--font-display);
    letter-spacing: -0.01em;
  }

  ::selection {
    background-color: rgba(51, 115, 166, 0.25);
    color: inherit;
  }
}

/* Steel Blue — subtle grid texture on the dark background */
html.dark {
  background-image:
    radial-gradient(at 50% 0%, rgba(51, 115, 166, 0.08) 0px, transparent 50%),
    linear-gradient(to right, rgba(130, 173, 207, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(130, 173, 207, 0.03) 1px, transparent 1px);
  background-size: 100% 100%, 32px 32px, 32px 32px;
}
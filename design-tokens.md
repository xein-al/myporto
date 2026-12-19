# Design Tokens — Portfolio xein

> Single source of truth untuk design system. `tokens.css` di-generate dari dokumen ini.
> Referensi: Emerald theme CoWork Space (#007838, #f9fafc, #ffffff, #e2e4e4, #0b0b0f, #64646a, nav #181818/#0ea16b, logo #00a05c).
> Constraint: **Light mode only** (`color-scheme: light`), WCAG AA compliant.

---

## 1. Warna

### 1.1 Primitive (Raw Values)

```css
/* Emerald Green Scale */
--color-emerald-50:  #ecfdf5;
--color-emerald-100: #d1fae5;
--color-emerald-200: #a7f3d0;
--color-emerald-300: #6ee7b7;
--color-emerald-400: #34d399;
--color-emerald-500: #007838;   /* Brand primary (CoWork reference) */
--color-emerald-500-alt: #0ea16b; /* Nav accent (CoWork reference) */
--color-emerald-600: #047857;
--color-emerald-700: #007838;   /* Brand primary (CoWork reference) */
--color-emerald-800: #065f46;
--color-emerald-900: #064e3b;
--color-emerald-950: #022c22;
--color-logo: #00a05c;           /* Logo mark */

/* Neutral Scale */
--color-neutral-0:   #ffffff;
--color-neutral-50:  #f9fafc;
--color-neutral-100: #f5f5f5;
--color-neutral-200: #e2e4e4;
--color-neutral-300: #d4d4d4;
--color-neutral-400: #a3a3a3;
--color-neutral-500: #737373;
--color-neutral-600: #64646a;   /* Muted text (CoWork reference) */
--color-neutral-700: #404040;
--color-neutral-800: #262626;
--color-neutral-900: #171717;
--color-neutral-950: #0a0a0a;
--color-text-primary: #0b0b0f;  /* Near black (CoWork reference) */
--color-nav-ink: #181818;       /* Nav active bg (CoWork reference) */

/* Semantic Accent */
--color-red-500:    #ef4444;
--color-red-600:    #dc2626;
--color-amber-500:  #f59e0b;
--color-amber-600:  #d97706;
--color-blue-500:   #3b82f6;
--color-blue-600:   #2563eb;
--color-purple-500: #a855f7;
--color-purple-600: #9333ea;
```

### 1.2 Semantic (Usage-Oriented)

```css
/* === Background Layer === */
--color-bg-base:          var(--color-neutral-50);      /* #f9fafc - page background */
--color-bg-surface:       var(--color-neutral-0);       /* #ffffff - card, panel, modal */
--color-bg-surface-hover: var(--color-neutral-100);     /* hover state */
--color-bg-elevated:      var(--color-neutral-0);       /* dropdown, tooltip */
--color-bg-code:          rgba(11, 11, 15, 0.045);      /* code block bg (soft, non-intrusive) */
--color-bg-code-inline:   var(--color-neutral-100);     /* inline code bg */

/* === Border Layer === */
--color-border-subtle:  var(--color-neutral-200);       /* #e2e4e4 - default border */
--color-border-default: var(--color-neutral-300);       /* input, card border */
--color-border-strong:  var(--color-neutral-400);       /* focus ring, divider */
--color-border-focus:   var(--color-emerald-600);       /* focus-visible outline */
--color-code-border:    rgba(11, 11, 15, 0.10);         /* code block border */

/* === Text Layer === */
--color-text-primary:    #0b0b0f;                       /* heading, body */
--color-text-secondary:  var(--color-neutral-600);       /* #64646a - meta, caption */
--color-text-muted:      var(--color-neutral-500);       /* placeholder, disabled */
--color-text-inverse:    var(--color-neutral-0);         /* on dark/primary bg */
--color-text-link:       var(--color-emerald-700);       /* link default */
--color-text-link-hover: var(--color-emerald-800);       /* link hover */

/* === Brand / Action Layer === */
--color-primary:         #007838;                       /* CTA, link, focus ring */
--color-primary-hover:   #006b31;                       /* darker */
--color-primary-active:  #005c2a;                       /* pressed */
--color-primary-subtle:  var(--color-emerald-50);        /* badge/tag bg */
--color-primary-text:    var(--color-emerald-700);       /* text on subtle bg */
--color-primary-border:  var(--color-emerald-200);       /* border on subtle bg */
--color-logo:            #00a05c;                       /* logo mark */
--color-nav-active-bg:   var(--color-nav-ink);           /* nav active bg */
--color-nav-active-accent: var(--color-emerald-500-alt); /* nav active accent */

/* === State Layer === */
--color-success:        var(--color-emerald-600);
--color-success-bg:     var(--color-emerald-50);
--color-success-border: var(--color-emerald-200);
--color-warning:        var(--color-amber-600);
--color-warning-bg:     #fffbeb;
--color-warning-border: #fde68a;
--color-error:          var(--color-red-600);
--color-error-bg:       #fef2f2;
--color-error-border:   #fecaca;
--color-info:           var(--color-blue-600);
--color-info-bg:        #eff6ff;
--color-info-border:    #bfdbfe;

/* === Code / Syntax (Shiki Theme Override) === */
--color-code-fg:          #0b0b0f;      /* code text */
--color-code-comment:     var(--color-neutral-500);
--color-code-keyword:     #7c3aed;      /* purple */
--color-code-function:    #2563eb;      /* blue */
--color-code-string:      #059669;      /* emerald */
--color-code-number:      #dc2626;      /* red */
--color-code-type:        #9333ea;      /* purple */
--color-code-operator:    #374151;      /* gray-700 */
--color-code-punctuation: #6b7280;      /* gray-500 */
--color-code-selection:   rgba(0, 120, 56, 0.18);
```

### 1.3 Kontras (WCAG AA — verified)

| Kombinasi | Rasio | Status |
|---|---|---|
| `--color-text-primary` (#0b0b0f) di `--color-bg-base` (#f9fafc) | ≈ 18.81:1 | AAA pass |
| `--color-primary` (#007838) di `--color-surface` (#ffffff) | ≈ 5.61:1 | AA pass (normal text) |
| `--color-text-secondary` (#64646a) di `--color-bg-base` (#f9fafc) | ≈ 5.63:1 | AA pass (normal text) |

> Catatan: primary #007838 di background #f9fafc perlu re-verify saat pakai untuk body text panjang (bisa < 4.5:1). Untuk large text / link ok.

---

## 2. Spacing

**Base unit: 0.25rem (4px)**

```css
--space-0:     0;
--space-1:     0.25rem;  /* 4px */
--space-2:     0.5rem;   /* 8px */
--space-3:     0.75rem;  /* 12px */
--space-4:     1rem;     /* 16px */
--space-5:     1.25rem;  /* 20px */
--space-6:     1.5rem;   /* 24px */
--space-8:     2rem;     /* 32px */
--space-10:    2.5rem;   /* 40px */
--space-12:    3rem;     /* 48px */
--space-16:    4rem;     /* 64px */
--space-20:    5rem;     /* 80px */
```

### Semantic Spacing
```css
--space-xs:    var(--space-1);
--space-sm:    var(--space-2);
--space-md:    var(--space-4);
--space-lg:    var(--space-6);
--space-xl:    var(--space-8);
--space-2xl:   var(--space-12);
--space-3xl:   var(--space-16);

/* Layout specific */
--space-section-y:     var(--space-16);  /* section vertical padding */
--space-section-x:     var(--space-4);   /* section horizontal (mobile) */
--space-section-x-lg:  var(--space-8);   /* section horizontal (desktop) */
--space-container-gap: var(--space-8);   /* grid gap */
--space-card-padding:  var(--space-6);   /* card internal padding */
```

---

## 3. Typography

### 3.1 Font Families
```css
--font-sans:    ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", sans-serif;
--font-mono:    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--font-heading: var(--font-sans);
```

### 3.2 Font Size Scale
```css
--text-xs:   0.75rem;     /* 12px - caption, badge */
--text-sm:   0.875rem;    /* 14px - meta, small body */
--text-base: 1rem;        /* 16px - body default */
--text-lg:   1.125rem;    /* 18px - large body, lead */
--text-xl:   1.25rem;     /* 20px - small heading */
--text-2xl:  1.5rem;      /* 24px - H3 */
--text-3xl:  1.875rem;    /* 30px - H2 */
--text-4xl:  2.25rem;     /* 36px - H1 mobile */
--text-5xl:  3rem;        /* 48px - H1 desktop */
--text-6xl:  3.75rem;     /* 60px - Hero display */
```

### 3.3 Font Weights
```css
--font-weight-normal:   400;
--font-weight-medium:   500;
--font-weight-semibold: 600;
--font-weight-bold:     700;
--font-weight-extrabold: 800;
```

### 3.4 Line Heights
```css
--leading-tight:   1.1;
--leading-snug:    1.375;
--leading-normal:  1.5;
--leading-relaxed: 1.6;
--leading-code:    1.7;
```

### 3.5 Letter Spacing
```css
--tracking-tighter: -0.02em;
--tracking-tight:   -0.01em;
--tracking-normal:  0em;
--tracking-wide:    0.02em;
--tracking-wider:   0.04em;
--tracking-widest:  0.1em;
```

### 3.6 Semantic Typography
```css
/* Display / Hero */
--font-display:        var(--font-heading);
--font-display-size:   var(--text-6xl);
--font-display-weight: var(--font-weight-extrabold);
--font-display-leading: var(--leading-tight);
--font-display-tracking: var(--tracking-tighter);

/* H1 */
--font-h1:        var(--font-heading);
--font-h1-size:   var(--text-4xl);
--font-h1-weight: var(--font-weight-bold);
--font-h1-leading: var(--leading-tight);

/* H2 */
--font-h2:        var(--font-heading);
--font-h2-size:   var(--text-3xl);
--font-h2-weight: var(--font-weight-bold);
--font-h2-leading: var(--leading-tight);

/* H3 */
--font-h3:        var(--font-heading);
--font-h3-size:   var(--text-2xl);
--font-h3-weight: var(--font-weight-semibold);
--font-h3-leading: var(--leading-snug);

/* Body */
--font-body:        var(--font-sans);
--font-body-size:   var(--text-base);
--font-body-weight: var(--font-weight-normal);
--font-body-leading: var(--leading-normal);

/* Body Large (lead) */
--font-body-lg:       var(--font-sans);
--font-body-lg-size:  var(--text-lg);
--font-body-lg-weight: var(--font-weight-normal);
--font-body-lg-leading: var(--leading-relaxed);

/* Small / Meta */
--font-small:        var(--font-sans);
--font-small-size:   var(--text-sm);
--font-small-weight: var(--font-weight-normal);
--font-small-leading: var(--leading-normal);

/* Caption / Badge */
--font-caption:        var(--font-sans);
--font-caption-size:   var(--text-xs);
--font-caption-weight: var(--font-weight-medium);
--font-caption-leading: var(--leading-normal);
--font-caption-tracking: var(--tracking-wide);

/* Code Inline */
--font-code:        var(--font-mono);
--font-code-size:   0.9em;            /* relative to parent */
--font-code-weight: var(--font-weight-normal);
```

---

## 4. Border Radius
```css
--radius-none:   0;
--radius-sm:     0.125rem;  /* 2px - badge, inline code */
--radius-md:     0.375rem;  /* 6px - input, button sm */
--radius-lg:     0.5rem;    /* 8px - button, card */
--radius-xl:     0.75rem;   /* 12px - modal, panel lg */
--radius-2xl:    1rem;      /* 16px */
--radius-full:   9999px;    /* pill, avatar, badge */

/* Semantic Radius */
--radius-button:   var(--radius-lg);
--radius-button-sm: var(--radius-md);
--radius-input:    var(--radius-md);
--radius-card:     var(--radius-lg);
--radius-badge:    var(--radius-full);
--radius-modal:    var(--radius-xl);
--radius-code:     var(--radius-sm);
```

---

## 5. Border Width
```css
--border-width-1: 1px;
--border-width-2: 2px;
--border-width-0: 0;
```

---

## 6. Shadow
```css
--shadow-1:        0 1px 2px rgb(0 0 0 / 0.06);
--shadow-sm:      0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md:      0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg:      0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl:      0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-2xl:     0 25px 50px -12px rgb(0 0 0 / 0.25);

/* Colored shadows */
--shadow-primary:       0 4px 14px 0 rgb(0 120 56 / 0.25);
--shadow-primary-lg:    0 10px 30px 0 rgb(0 120 56 / 0.3);

/* Semantic Shadows */
--shadow-card:       var(--shadow-sm);
--shadow-card-hover: var(--shadow-md);
--shadow-elevated:   var(--shadow-lg);        /* dropdown, modal */
--shadow-focus:      0 0 0 4px rgba(0, 120, 56, 0.22);
--shadow-focus-error: 0 0 0 4px var(--color-error-bg);
```

---

## 7. Transition & Motion
```css
--duration-75:   75ms;
--duration-100:  100ms;
--duration-150:  150ms;
--duration-200:  200ms;
--duration-300:  300ms;
--duration-500:  500ms;

--ease-out:      cubic-bezier(0, 0, 0.2, 1);
--ease-in-out:   cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);
--motion-reduce-duration: 1ms;
```

### Semantic Transitions
```css
--transition-fast:   var(--duration-100) var(--ease-out);
--transition-normal: var(--duration-150) var(--ease-out);
--transition-slow:   var(--duration-300) var(--ease-in-out);

/* Specific */
--transition-color:      var(--transition-fast);
--transition-transform:  var(--transition-normal);
--transition-shadow:     var(--transition-normal);
--transition-opacity:    var(--duration-100) linear;
--transition-all:        var(--transition-normal);
```

---

## 8. Breakpoints (Mobile-First)
```css
--bp-sm:   40rem;    /* 640px */
--bp-md:   48rem;    /* 768px */
--bp-lg:   64rem;    /* 1024px */
--bp-xl:   80rem;    /* 1280px */
--bp-2xl:  96rem;    /* 1536px */
--bp-stack-900: 56.25rem; /* 900px - layout stack (CoWork reference) */
```

### Container
```css
--container-max: 80rem;      /* 1280px */
--container-content: 65rem;  /* readability max for body/README */
```

---

## 9. Layout Tokens

### Header / Nav
```css
--header-height:      4rem;       /* 64px */
--header-height-sm:   3.5rem;     /* 56px mobile */
--header-bg:          var(--color-bg-surface);
--header-border:      var(--color-border-subtle);
--header-shadow:      var(--shadow-1);
--header-padding-x:   var(--space-4);
--header-padding-x-lg: var(--space-8);
```

### Sidebar (Projects Filter)
```css
--sidebar-width:             18rem;   /* 288px desktop */
--sidebar-width-collapsed:   5rem;    /* 80px icon only */
--sidebar-bg:                var(--color-bg-surface);
--sidebar-border:            var(--color-border-subtle);
--sidebar-padding:           var(--space-6);
--sidebar-gap:               var(--space-4);
```

### Card (Project Card)
```css
--card-bg:           var(--color-bg-surface);
--card-border:       var(--color-border-subtle);
--card-radius:       var(--radius-card);
--card-padding:      var(--space-card-padding);
--card-gap:          var(--space-4);
--card-shadow:       var(--shadow-card);
--card-shadow-hover: var(--shadow-card-hover);
--card-transition:   var(--transition-all);
--card-radius-hover: var(--radius-lg);
```

### Button
```css
--btn-height-sm:    2rem;        /* 32px */
--btn-height-md:    2.5rem;      /* 40px */
--btn-height-lg:    3rem;        /* 48px */
--btn-padding-x-sm: var(--space-3);
--btn-padding-x-md: var(--space-4);
--btn-padding-x-lg: var(--space-6);
--btn-font-size-sm: var(--text-sm);
--btn-font-size-md: var(--text-base);
--btn-font-size-lg: var(--text-lg);
--btn-radius:       var(--radius-button);
--btn-radius-sm:    var(--radius-button-sm);
--btn-font-weight:  var(--font-weight-semibold);
--btn-transition:   var(--transition-fast);
--btn-focus-ring:   var(--shadow-focus);
```

### Input / Form
```css
--input-height:        2.5rem;     /* 40px */
--input-height-sm:     2rem;       /* 32px */
--input-padding-x:     var(--space-3);
--input-font-size:     var(--text-base);
--input-bg:            var(--color-bg-surface);
--input-border:        var(--color-border-default);
--input-border-hover:  var(--color-border-strong);
--input-border-focus:  var(--color-border-focus);
--input-radius:        var(--radius-input);
--input-placeholder:   var(--color-text-muted);
--input-transition:    var(--transition-fast);
--input-focus-ring:    var(--shadow-focus);
```

### Tag / Badge
```css
--badge-height:        1.5rem;     /* 24px */
--badge-padding-x:     var(--space-2);
--badge-gap:           var(--space-1);
--badge-font-size:     var(--text-xs);
--badge-font-weight:   var(--font-weight-medium);
--badge-radius:        var(--radius-badge);
--badge-bg:            var(--color-primary-subtle);
--badge-text:          var(--color-primary-text);
--badge-border:        var(--color-primary-border);
```

### Code / Readme
```css
--code-inline-bg:      var(--color-bg-code-inline);
--code-inline-radius:  var(--radius-code);
--code-inline-padding-x: var(--space-1);
--code-inline-padding-y: var(--space-0.5);
--code-block-bg:       var(--color-bg-code);
--code-block-border:   var(--color-code-border);
--code-block-radius:   var(--radius-md);
--code-block-padding:  var(--space-4);
--code-block-font-size: var(--text-sm);
--code-block-leading:  var(--leading-code);
```

---

## 10. Z-Index
```css
--z-0:          0;
--z-10:         10;
--z-20:         20;   /* dropdown ringan */
--z-30:         30;   /* sticky header */
--z-40:         40;   /* overlay */
--z-50:         50;   /* tooltip */
--z-modal:      1000; /* modal dialog */
--z-toast:      1100; /* toast/notification */
```

### Semantic Z-Index
```css
--z-header:          var(--z-30);
--z-drawer:          var(--z-40);
--z-drawer-overlay:  var(--z-20);
--z-modal-backdrop:  var(--z-modal);
--z-modal:           var(--z-modal);
--z-popover:         var(--z-50);
--z-tooltip:         var(--z-50);
--z-toast:           var(--z-toast);
```

---

## 11. Accessibility Tokens
```css
--focus-ring-width:     2px;
--focus-ring-offset:    2px;
--focus-ring-color:     var(--color-emerald-500);
--focus-ring:           var(--focus-ring-width) solid var(--focus-ring-color);
--focus-ring-offset-shadow: 0 0 0 2px var(--color-bg-surface);

--skip-link-bg:         var(--color-primary);
--skip-link-color:      var(--color-text-inverse);
--skip-link-padding:    var(--space-3) var(--space-4);

--hc-border-width:      3px;   /* high contrast mode */
--motion-reduce-duration: var(--motion-reduce-duration);
```

---

## 12. Print Tokens
```css
--print-bg:       #ffffff;
--print-text:     #000000;
--print-link:     #000000;
--print-border:   #cccccc;
--print-shadow:   none;
```

---

## 13. Usage: CSS Custom Properties

Import di `global.css`:
```css
@import './tokens.css';
```

Contoh component:
```css
.project-card {
  background: var(--card-bg);
  border: var(--border-width-1) solid var(--card-border);
  border-radius: var(--card-radius);
  padding: var(--card-padding);
  box-shadow: var(--card-shadow);
  transition: box-shadow var(--card-transition);
}
.project-card:hover {
  box-shadow: var(--card-shadow-hover);
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--btn-radius);
  padding: 0 var(--btn-padding-x-md);
  min-height: var(--btn-height-md);
  font-size: var(--btn-font-size-md);
  font-weight: var(--btn-font-weight);
  transition: background var(--btn-transition), box-shadow var(--btn-transition);
}
.btn-primary:hover {
  background: var(--color-primary-hover);
}
.btn-primary:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-ring-offset);
  box-shadow: var(--btn-focus-ring);
}
```

---

## 14. Komponen Kunci (Mapping Ringkas)

| Komponen | Latar | Teks | Border | Radius | Shadow |
|---|---|---|---|---|---|
| Button Primary | `--color-primary` | `--color-text-inverse` | — | `--btn-radius` | `--shadow-1` |
| Button Secondary | `--color-bg-surface` | `--color-text-primary` | `--color-border-default` | `--btn-radius` | `--shadow-1` |
| Button Ghost | transparent | `--color-text-primary` | — | `--btn-radius` | — |
| Input | `--input-bg` | `--color-text-primary` | `--input-border` | `--input-radius` | — |
| Card | `--card-bg` | — | `--card-border` | `--card-radius` | `--card-shadow` |
| Badge | `--badge-bg` | `--badge-text` | `--badge-border` | `--badge-radius` | — |
| Code Inline | `--code-inline-bg` | `--color-code-fg` | — | `--code-inline-radius` | — |
| Code Block | `--code-block-bg` | `--color-code-fg` | `--code-block-border` | `--code-block-radius` | — |
| Nav Active | `--color-nav-active-bg` | `--color-nav-active-accent` | — | — | — |
| Logo | — | `--color-logo` | — | — | — |

---

## 15. Token Generation Script

```typescript
// scripts/generate-tokens.ts
// Parse design-tokens.md (extract ```css blocks, remove duplicate raw values),
// merge primitive + semantic, emit :root { ... } to src/styles/tokens.css.
// Run: npm run tokens:generate (prebuild)
```

```json
// package.json scripts
{
  "prebuild": "tsx scripts/generate-tokens.ts",
  "tokens:generate": "tsx scripts/generate-tokens.ts"
}
```

Catatan: `design-tokens.md` dijadikan dokumen reference; `tokens.css` di-generate & committed ke repo agar build GitHub Actions tidak butuh langkah tambahan. Atau jalankan di prebuild — pilih satu, jangan duplikasi manual.
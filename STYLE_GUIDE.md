# Sinyar — High Standard Hospitality Style Guide

## Brand Colors

### Primary Palette
- **Navy Blue**: `hsl(215 85% 25%)` - Primary brand color for CTAs, headers
- **Navy Light**: `hsl(215 75% 35%)` - Accents, hover states
- **Boat Brown**: `hsl(25 35% 45%)` - Secondary brand color
- **Boat Brown Light**: `hsl(25 45% 60%)` - Secondary accents

### Neutral Palette
- **Grey Light**: `hsl(210 15% 90%)` - Muted backgrounds
- **Grey Medium**: `hsl(210 10% 65%)` - Muted text
- **Grey Dark**: `hsl(210 20% 35%)` - Body text

### Special
- **Footer Background**: `#172938` / `hsl(207 42% 15%)` - Exact footer color

## Typography

### Fonts
- **Display Font**: Playfair Display (Google Fonts) - For all headings (H1-H6)
- **Body Font**: Cambria, Georgia, serif - For body text and paragraphs
- **Arabic Font**: Cairo (Google Fonts) - For Arabic content

### Usage
- H1: 3xl-6xl (responsive), font-bold
- H2: 3xl-4xl, font-bold
- H3: 2xl, font-semibold
- Body: base size, font-body

## Components

### Button Variants
- **Primary**: Navy blue background, white text - Main CTAs
- **Secondary**: Boat brown background, white text - Secondary actions
- **Outline**: Border style - Alternative actions

### Spacing Scale
- Container: `mx-auto px-4`
- Section padding: `py-16 lg:py-24`
- Card gaps: `gap-6 lg:gap-8`

## Accessibility

### WCAG AA Compliance
- All text meets minimum contrast ratios against backgrounds
- Interactive elements: 44×44px minimum touch target
- Keyboard navigation: Visible focus states on all interactive elements
- ARIA attributes: Proper labeling for screen readers

### Semantic HTML
- Use `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` appropriately
- All images have descriptive alt text
- Form inputs have associated labels

## Responsive Breakpoints

- Mobile: < 768px (stacked layouts, hamburger nav)
- Tablet: 768px - 1024px (2-column layouts)
- Desktop: > 1024px (full layouts, 8-column grid)

## Image Specifications

### Current Images (Generated Placeholders)
Replace these with real content:

#### Hero Slides (1600×900px)
- `hero-1.jpg` - Elegant hospitality lobby
- `hero-2.jpg` - Beachfront dining at sunset
- `hero-3.jpg` - Refined event space

#### Event Images (800×600px)
- `event-1.jpg` - Training session
- `event-2.jpg` - Networking event

#### Gallery Images (1200×800px)
- `gallery-1.jpg` - Table setting detail
- `gallery-2.jpg` - Team photo

#### Update Cards (800×600px)
- `update-1.jpg` - News/update graphic

### Logo
- **File**: `sinyar-logo.png`
- **Minimum Size**: 120px width
- **Clearspace**: Maintain adequate space around logo
- **Usage**: Do not modify, distort, or apply filters

## Animation & Transitions

### CSS Custom Properties
- `--transition-smooth`: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- `--shadow-elegant`: `0 10px 30px -10px hsl(215 85% 25% / 0.2)`
- `--shadow-soft`: `0 4px 12px hsl(215 85% 25% / 0.08)`

### Animations
- `fade-in`: 0.6s ease-out - Element entrance
- `slide-up`: 0.6s ease-out - Upward reveal
- `float`: 3s ease-in-out infinite - Subtle floating effect

## SEO Metadata

### Current Settings
- **Title**: Sinyar — High Standard Hospitality
- **Meta Description**: Experience refined, nautical-inspired hospitality with Sinyar. Discover our corporate events, training programs, and commitment to excellence in hospitality standards.
- **Keywords**: hospitality, corporate events, training, nautical theme, high standards

## Content Guidelines

### Voice & Tone
- **Refined**: Professional and sophisticated
- **Confident**: Authoritative but approachable
- **Nautical-Inspired**: Subtle maritime references

### Content Length
- Headlines: 6-9 words maximum
- Subheadlines: 12-18 words maximum
- Body paragraphs: 40-50 words maximum (1-3 short sentences)
- Button CTAs: Single phrase (2-4 words)

## Performance Optimization

- All images use `loading="lazy"` except first hero image
- Hero uses `loading="eager"` for LCP optimization
- Navbar uses backdrop-blur for smooth sticky behavior
- CSS transitions use GPU-accelerated properties

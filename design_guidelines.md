# Free Fire Player Info Website - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern gaming UIs (Free Fire, Valorant, League of Legends) with emphasis on neon aesthetics, cyber themes, and premium gaming interfaces. The design combines high-energy visual elements with functional clarity for stat tracking.

## Core Design Elements

### Typography
- **Primary Font**: Orbitron (Google Fonts) - Headers, player stats, numbers
  - Display/H1: 700 weight, 48-64px
  - H2/Stats: 600 weight, 32-40px
  - H3/Labels: 500 weight, 24-28px
- **Secondary Font**: Rajdhani (Google Fonts) - Body text, descriptions
  - Body: 500 weight, 16-18px
  - Small text: 400 weight, 14px
- **Accent Font**: Bebas Neue - Large impact text (optional touches)

### Layout System
- **Spacing**: Tailwind units of 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, etc.)
- **Container**: max-w-7xl for main content, max-w-2xl for search section
- **Grid**: Single column mobile, 2-3 column desktop for stats cards
- **Viewport**: Hero section at 60-70vh, natural height for content sections

### Visual Treatment

**Neon Gaming Theme**:
- Glowing borders using box-shadow with cyan/magenta/yellow accent colors
- Gradient backgrounds (dark purple → dark blue → black transitions)
- Frosted glass effects (backdrop-blur) for cards and containers
- Pulsing glow animations on interactive elements
- Sharp, angular card designs with subtle beveled edges

**Key Visual Elements**:
- Background: Dark gradient (near-black to deep purple/blue) with animated grid pattern or hexagon overlay
- Cards: Semi-transparent with glowing borders (2-3px), backdrop-blur-md
- Buttons: Gradient fills with glowing hover states, transform scale on hover
- Input fields: Glowing focus states with neon border transitions

## Component Library

### Hero Section (50-60vh)
- Centered layout with animated title "FREE FIRE PLAYER STATS"
- Subtitle with typing animation effect
- Glowing decorative elements (corner accents, scan lines)
- Particle effects or animated background pattern (subtle)

### Search Section
- Centered max-w-2xl container
- Large input field (h-14 to h-16) with glowing border on focus
- Placeholder: "Enter Player UID..."
- "Get Info" button: Full gradient, glow effect, slight lift on hover
- Both elements with rounded-lg corners

### Stats Display Grid
- 2-column mobile, 3-column desktop grid layout
- Each stat card:
  - Semi-transparent background with backdrop-blur
  - Glowing border (subtle gradient)
  - Icon at top (use gaming-themed icons from Heroicons or Font Awesome)
  - Large number/stat value (Orbitron font)
  - Label below in smaller text
  - Hover: Intensify glow, slight scale transform

### Player Profile Card
- Prominent placement (full-width or hero position)
- Profile image: Circular or hexagonal with glowing border
- Player name: Large, bold Orbitron font
- Level badge: Pill-shaped with gradient fill
- Country flag: Small icon next to name
- Card background: Gradient with subtle pattern overlay

### Loading Animation
- Gaming-style spinner (rotating hexagon or target reticle)
- Pulsing glow effect
- "Loading Player Data..." text with dot animation
- Full-screen overlay with dark semi-transparent background

### Error Display
- Centered card with warning icon (glowing red/orange)
- Clear error message in readable font
- "Try Again" button below
- Shake animation on appearance

### Social Links Section
- Horizontal row of icon buttons (5 platforms)
- Each icon: Circle or hexagon container, glowing border
- Hover: Scale up, intensify glow, slight rotation
- Icons from Font Awesome (brands)
- Spacing: gap-4 to gap-6 between icons

### Footer
- Simple centered text
- "Created by VINX & MXT" in Rajdhani font
- Subtle glow effect on text
- Minimal padding (py-8)

## Animations (Strategic Use)

**Essential Animations**:
- Button hover: Scale (1.05), glow intensify (0.2s ease)
- Card entrance: Fade up from bottom with stagger (0.3s delay between)
- Input focus: Border glow expansion (0.2s ease)
- Loading spinner: Continuous rotation (2s linear infinite)
- Error message: Shake animation (0.5s)

**Subtle Enhancements**:
- Background grid: Slow drift/pulse (optional)
- Stats numbers: Count-up animation on load
- Glowing borders: Subtle pulse (2-3s cycle)

## Responsive Behavior
- **Mobile (< 768px)**: Single column, full-width cards, stacked social icons if needed
- **Tablet (768-1024px)**: 2-column stats grid, optimized spacing
- **Desktop (> 1024px)**: 3-column stats grid, wider containers, enhanced animations

## Accessibility
- High contrast text on dark backgrounds
- Focus states with visible glowing borders
- Button states clearly differentiated
- ARIA labels for icon-only buttons
- Keyboard navigation support

## Images
**Background**: Dark gaming-themed abstract pattern or hexagonal grid (can be CSS-generated or subtle image overlay)
**Hero**: No large hero image - focus on animated text and neon effects
**Profile**: Player avatar from API response (circular/hexagonal frame with glowing border)

## Critical Implementation Notes
- All glowing effects use box-shadow with neon color values
- Maintain fast load times - optimize animations for performance
- Ensure text readability against dark backgrounds (sufficient contrast)
- API error states handled gracefully with clear user feedback
- Mobile-first approach with progressive enhancement
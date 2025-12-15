# Design Guidelines: Premium Tactical Outdoor Brand

## Design Approach
**Reference-Based Approach** - Drawing inspiration from Arc'teryx LEAF/PRO, Crye Precision, and Veilance to create a premium tactical brand website with dark industrial aesthetic and professional polish.

## Core Design Principles
- **Elite Positioning**: Every element communicates precision, performance, and uncompromising quality
- **Technical Restraint**: Minimal animations, maximum impact through typography and imagery
- **Purposeful Hierarchy**: Clear information architecture reflecting military/tactical efficiency

## Typography

**Primary Font**: Inter or Roboto (via Google Fonts CDN)
- Hero Headlines: 48-72px, font-weight 700, uppercase, letter-spacing 0.05em
- Section Titles: 32-40px, font-weight 600, uppercase
- Product Names: 18-20px, font-weight 600, uppercase
- Technical Specs: 14px, font-weight 500, monospace feel
- Body Text: 16px, font-weight 400, line-height 1.6

**Secondary Font**: Roboto Mono (for technical specifications)

## Layout System

**Spacing Units**: Tailwind primitives - primarily 4, 8, 12, 16, 24, 32 for consistent rhythm
- Section padding: py-24 (desktop), py-16 (mobile)
- Container max-width: max-w-7xl
- Grid gaps: gap-8 (desktop), gap-6 (mobile)

## Component Library

### Navigation
- Fixed header with dark background (bg-black/95 backdrop-blur)
- Logo left, minimal navigation links right
- Subtle underline on hover
- Mobile: Hamburger menu with slide-in overlay

### Hero Section
- Full viewport height (min-h-screen) with large background image
- Centered content with powerful headline
- Subtle gradient overlay for text legibility
- Single primary CTA button
- Minimal scroll indicator

### Product Grid
- 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- Product cards: Image with subtle hover scale (1.02), product name, key tech spec, price
- Monochromatic product photography on neutral backgrounds
- Minimal borders, focus on whitespace

### Technology Pages
- Split layout: Tech name/description on left, detailed specs on right
- Technical diagrams or material close-ups
- Bullet points for key features
- Dark cards with subtle borders

### Contact Form
- Single column, full-width inputs
- Dark input backgrounds with light text
- Minimal labels, placeholder text style
- Large submit button

### Buttons
- Primary: Solid with uppercase text, px-8 py-4
- Background blur when over images
- No custom hover states (rely on component defaults)

## Color Palette

**Do not implement these colors yet - reference only:**
- Base: Matte Black (#0A0A0A)
- Accent 1: Ranger Green (muted olive)
- Accent 2: Wolf Grey (cool grey)
- Text: Off-white (#F5F5F5)
- Borders: Dark grey (rgba(255,255,255,0.1))

## Images

**Hero Section**: 
- Large, dramatic image of tactical gear in use (mountain environment, low-light conditions)
- Professional outdoor photography with moody, cinematic feel
- Subtle vignette effect for depth

**Product Images**:
- Clean product shots on neutral/dark backgrounds
- High-resolution, consistent lighting
- Multiple angles for product detail pages
- Technical detail close-ups showing materials/construction

**Technology Section**:
- Material texture close-ups (GORE-TEX membrane, Cordura weave)
- Technical diagrams or cutaway illustrations
- Environmental testing imagery (rain, snow, extreme conditions)

## Page Structure

### Homepage
1. Hero: Full-screen with headline "Uncompromising Performance. Precision Engineered." + primary CTA
2. Featured Products: 3-column grid, 6-9 products
3. Technology Overview: 2-column split showcasing core materials
4. Brand Statement: Full-width section with mission statement
5. Newsletter/Contact: Simple email capture or contact CTA

### Product Listing
- Filter sidebar (categories, materials, use-case)
- Grid view with sorting options
- Technical spec badges on cards

### Product Detail
- Large image gallery (left), product info (right)
- Technical specifications table
- Material breakdown section
- Related products carousel

### Technology Page
- Hero with tech name
- Detailed explanation sections
- Visual demonstrations
- Products using this technology

### Contact
- Simple form: Name, Email, Message, Interest Area
- Minimal design, dark theme
- Company contact info sidebar

## Accessibility
- High contrast ratios for dark theme (WCAG AA minimum)
- Semantic HTML throughout
- Keyboard navigation support
- Alt text for all product imagery

## Animations
**Minimal and purposeful only:**
- Subtle image scale on product hover (scale-105)
- Smooth page transitions
- Fade-in on scroll for sections (use sparingly)
- No loading spinners or complex animations

## Icons
Use Heroicons (outline style) via CDN for:
- Navigation menu
- Technical specification indicators
- Contact form fields
- Social links if needed
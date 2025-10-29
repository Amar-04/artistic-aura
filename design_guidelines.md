# Artistic Aura Tattoo Studio - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium creative studio websites (Awwwards-style minimalism, Apple's restraint, and studio portfolio aesthetics) to create an elegant, artistic experience that builds trust and drives bookings.

## Core Design Principles
- **Minimalist Elegance**: Clean layouts with strategic use of white space to let content breathe
- **Visual Focus**: Each section directs attention to a single focal point or CTA
- **Artistic Edge**: Slightly bold, contemporary feel that reflects tattoo artistry
- **Premium Quality**: Design that conveys professionalism and trustworthiness

## Typography System

**Heading Hierarchy**:
- H1: Bold, modern sans-serif (e.g., "Inter Bold", "Montserrat Bold") - 3xl to 6xl scale
- H2: Same bold sans-serif - 2xl to 4xl scale  
- H3: Same family - xl to 2xl scale
- Tagline/Hero text: Extra bold weight, tracking-tight for impact

**Body Text**:
- Primary: Clean, minimal serif (e.g., "Crimson Text", "Lora") OR elegant sans-serif (e.g., "Inter Regular")
- Secondary/UI: Same sans-serif as headings in regular weight
- Line height: relaxed (1.7-1.8) for readability

**Font Pairing**: Maximum 2 font families - one bold sans-serif for headings/UI, one elegant serif or sans-serif for body content

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-8 to gap-12
- Content margins: mb-6 to mb-12

**Container Strategy**:
- Full-width sections with inner max-w-7xl
- Content sections: max-w-6xl centered
- Text-heavy areas: max-w-4xl for optimal reading

**Grid System**:
- Tattoos Gallery: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Artists Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Never force 100vh heights - let content flow naturally

## Page-Specific Layouts

### Home Page
**Hero Section** (70-80vh):
- Large hero image showcasing striking tattoo photography (full-width, high-impact)
- Centered content overlay with tagline "Ink Your Aura"
- Primary CTA "Book a Session" with blurred background (backdrop-blur-md)
- Minimal navigation bar (fixed, subtle)

**About Section**:
- Two-column layout (lg:grid-cols-2) with image + text
- Concise studio story (3-4 paragraphs max)
- Secondary CTA linking to Artists page

**Featured Work Preview**:
- 3-column grid showing category highlights
- Hover overlay with category name + "Explore" link
- Links to full Tattoos page

**Quick Contact/CTA**:
- Full-width section with strong visual hierarchy
- "Ready to start your journey?" headline
- Dual CTAs: "Book Consultation" + "View Gallery"

### Tattoos Page
**Category Navigation**:
- Horizontal pill-style filters (Blackwork, Realism, Minimal, Abstract, All)
- Sticky positioning on scroll

**Gallery Grid**:
- Masonry or uniform grid layout (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- High-quality tattoo images with consistent aspect ratios
- Hover state: subtle overlay with "View Details" text
- Each category shows 12-16 pieces minimum

**Individual Category Sections**:
- Category header with description
- "View More" CTA at section end
- Gallery items link to larger modal/lightbox view

### Artists Page
**Artist Grid**:
- 2-3 column layout with generous spacing (gap-12)
- Each card contains:
  - Professional portrait photo (square aspect ratio)
  - Artist name (bold, prominent)
  - Specialty tags (e.g., "Blackwork Specialist")
  - 2-3 sentence bio
  - "Book with [Name]" CTA button
  - Optional: Small portfolio preview (2-3 thumbnail images)

**Layout Style**: Cards with subtle borders, not heavy shadows - maintain minimalist feel

### Contact Page
**Two-Column Layout** (lg:grid-cols-2):

**Left Column** - Contact Form:
- Name, Email, Phone fields
- Service dropdown (Consultation, New Tattoo, Touch-up, etc.)
- Message textarea
- "Send Message" submit button
- Form validation states

**Right Column** - Studio Information:
- Embedded map (Google Maps iframe)
- Studio address
- Phone number (clickable tel: link)
- Email (clickable mailto: link)
- Business hours
- Social media links (Instagram essential for tattoo studios)

**Bottom CTA**: "Prefer to book directly?" with "Schedule Appointment" button

## Component Library

### Navigation
- Fixed header with logo left, menu items right
- Hamburger menu on mobile (slides in from right)
- Menu items: Home, Tattoos, Artists, Contact, Book Now (highlighted)

### Buttons
Primary (Book/CTA): Solid background, hover scale (scale-105)
Secondary (Explore/Learn More): Outlined style, hover fill transition
All buttons: Rounded corners (rounded-lg), generous padding (px-8 py-3)

### Cards
- Minimal borders (border border-current/10)
- No heavy shadows - use subtle elevation if needed
- Hover: translate-y-[-4px] transition

### Image Treatments
- Tattoo gallery images: aspect-square or aspect-[4/5]
- Artist portraits: aspect-square
- Hero images: Full-width, aspect-[21/9] on desktop
- All images: object-cover for consistent cropping

### Forms
- Input fields: border-b-2 style (underline) OR subtle border with rounded-md
- Focus states: border highlight, no heavy shadows
- Consistent padding: px-4 py-3
- Label positioning: floating labels OR top-aligned

## Animation Strategy

**Use Sparingly - Purposeful Motion Only**:

**Scroll Animations**:
- Fade-in on scroll for section entries (opacity 0 → 1)
- Subtle parallax on hero image (slower scroll speed)
- Stagger gallery item reveals (delay increments)

**Hover Interactions**:
- Image scale on gallery items (scale-105)
- Button scale and opacity shifts
- Artist card lift (translate-y-[-4px])

**Page Transitions**:
- Smooth scroll behavior (scroll-smooth)
- Navigation menu slide-in animation

**Critical**: Animations should enhance, not distract. Total animation duration: 300-600ms. Use ease-in-out timing.

## Images

### Required Images:

**Hero Section**: 
- Large, striking tattoo photograph showcasing detailed artwork (forearm piece, back piece, or artistic close-up)
- High contrast, professionally lit
- Dimensions: ~1920x1080, optimized for web

**About Section**:
- Studio interior or artist at work (candid, authentic)
- ~800x1000 vertical orientation

**Tattoos Gallery**:
- 40-50 high-quality tattoo photographs across categories
- Each ~800x800, square crops
- Diverse styles representing all categories

**Artists Page**:
- 3-6 professional headshots (square format, consistent lighting/background)
- Each ~600x600
- 9-18 artist portfolio pieces (3 per artist)

**Contact Page**:
- Optional: Studio exterior or welcoming interior shot

## SEO & Performance

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Heading hierarchy: Single H1 per page, proper H2-H6 nesting
- Image alt text: Descriptive for all images ("Detailed blackwork sleeve tattoo by Artist Name")
- Meta descriptions: 150-160 characters per page
- Lazy loading for gallery images
- Optimized image formats (WebP with fallbacks)

## Mobile-First Responsive Breakpoints

- Base (mobile): Single column, stack all layouts
- md (768px): Two-column grids where appropriate
- lg (1024px): Full multi-column layouts, desktop navigation
- xl (1280px+): Maximum widths enforced, enhanced spacing

**Mobile Priorities**:
- Larger tap targets (min 44x44px)
- Simplified navigation (hamburger menu)
- Reduced animation complexity
- Optimized image sizes

---

**Final Note**: This design balances artistic expression with commercial functionality. Every element serves to build trust, showcase artistry, and guide users toward booking consultations. The minimalist aesthetic lets the tattoo work speak for itself while maintaining a premium, professional studio presence.
# Project Features & Implementation Details

## Technical Stack

### Core Technologies
- **Next.js 15** - Latest version with App Router
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - 40+ pre-built components
- **GSAP** - Professional animations
- **next-themes** - Dark mode implementation

### Key Libraries
- `gsap` - Animation library
- `lucide-react` - Icon system
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - Utility class management

## Pages Overview

### 1. Home Page (/)
**Sections:**
- Hero with animated stats
- Trusted companies logos
- Features grid (8 features)
- How it works (3 steps)
- Testimonials carousel (6 testimonials)
- Pricing preview (3 plans)
- CTA section

**Animations:**
- Page load animations (fade + slide)
- Scroll-triggered animations
- Stagger effects on cards
- Stats counter animation

### 2. Features Page (/features)
- Tabbed interface (All, Collaboration, Security, Productivity)
- 8 detailed feature cards
- Icon integration
- Call-to-action for demo

### 3. Pricing Page (/pricing)
- 3 pricing tiers
- Feature comparison
- FAQ accordion (5 questions)
- Enterprise contact option

### 4. About Page (/about)
- Company stats
- Company story
- Core values (4 values)
- Team section (4 members)
- Join team CTA

### 5. Contact Page (/contact)
- Contact form (Name, Email, Company, Message)
- Contact information cards
- Office location
- Enterprise sales CTA

### 6. Blog Page (/blog)
- Blog post grid
- Post cards with images
- Author information
- Category badges
- Read time indicators

### 7. Dashboard Page (/dashboard)
- Stats overview (4 metrics)
- Project cards with progress bars
- Activity timeline
- Performance charts (tabs)
- Team member indicators

## Components Architecture

### Layout Components
- **Navbar** - Fixed header with scroll effect, dark mode toggle, mobile menu
- **Footer** - Multi-column footer with links and social icons

### Section Components
All sections use GSAP for scroll-triggered animations:
- `hero.tsx` - Main hero section
- `trusted-by.tsx` - Company logos
- `features-grid.tsx` - Feature cards
- `how-it-works.tsx` - Step-by-step process
- `testimonials.tsx` - Customer reviews
- `pricing-preview.tsx` - Pricing cards
- `cta.tsx` - Call-to-action section

### UI Components (shadcn/ui)
All components are from shadcn/ui library:
- Button (5 variants)
- Card
- Badge
- Tabs
- Accordion
- Input & Textarea
- Dialog
- Dropdown Menu
- Tooltip
- And 30+ more

## Animation System

### GSAP Implementation

**Page Load Animations:**
```typescript
gsap.from('.hero-title', {
  y: 50,
  opacity: 0,
  duration: 0.8,
});
```

**Scroll Trigger:**
```typescript
gsap.from('.feature-card', {
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
  },
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.1,
});
```

**Stagger Effects:**
Used throughout for cards, stats, and list items to create sequential animations.

## Dark Mode

### Implementation
- Uses `next-themes` provider
- System preference detection
- Theme toggle in navbar
- CSS variables for colors
- Smooth transitions

### Usage
```typescript
const { theme, setTheme } = useTheme();
```

## Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Grid System
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3-4 columns

## Data Structure

### Mock Data Files

**pricing.ts** - 3 pricing plans with:
- Name, description, price
- Features list
- CTA button text
- Highlighted flag

**features.ts** - 8 features with:
- Title, description
- Icon (Lucide React)
- Unique ID

**testimonials.ts** - 6 testimonials with:
- Name, role, company
- Content, rating
- Avatar image URL

**blog.ts** - 6 blog posts with:
- Title, excerpt, content
- Author info with avatar
- Category, publish date
- Read time, featured image

**companies.ts** - 6 company logos

## SEO Optimization

### Metadata
Each page includes:
```typescript
export const metadata: Metadata = {
  title: 'Page Title - Nexus',
  description: 'Page description...',
};
```

### Open Graph
- Title, description, type
- Image (1200x630)
- Twitter Card support

### Semantic HTML
- Proper heading hierarchy (h1, h2, h3)
- Semantic elements (header, nav, main, footer)
- ARIA labels where needed

## Performance

### Optimizations
- Static page generation
- Image optimization
- Code splitting by route
- CSS purging
- Tree shaking

### Build Output
- All pages static (○)
- Total First Load JS: ~79.3 kB
- Individual pages: 53-175 KB

## Customization Guide

### Change Brand Colors
Edit `app/globals.css`:
```css
--primary: 222.2 47.4% 11.2%;
--primary-foreground: 210 40% 98%;
```

### Update Company Name
Files to update:
- `components/layout/navbar.tsx` (line 42)
- `components/layout/footer.tsx` (line 67)
- `app/layout.tsx` (metadata)

### Modify Content
All content data in `data/` directory:
- Edit arrays to add/remove items
- Update text, prices, features
- Replace image URLs

### Add New Pages
1. Create `app/page-name/page.tsx`
2. Add to navigation in `navbar.tsx`
3. Add metadata for SEO
4. Link from footer if needed

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Type checking
npm run typecheck

# Linting
npm run lint
```

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## File Size Analysis

### Pages
- Home: 53.3 kB
- Features: 712 B
- Pricing: 5.31 kB
- About: 138 B
- Contact: 4.11 kB
- Blog: 175 B
- Dashboard: 4.52 kB

### Shared Chunks
- Total: 79.3 kB
- Includes React, Next.js, and common components

## Best Practices Implemented

1. **Component Separation** - Server vs Client components
2. **Type Safety** - Full TypeScript coverage
3. **Accessibility** - ARIA labels, keyboard navigation
4. **Performance** - Code splitting, lazy loading
5. **SEO** - Metadata, semantic HTML
6. **Design System** - Consistent spacing, colors, typography
7. **Responsive** - Mobile-first approach
8. **Dark Mode** - System preference support
9. **Animations** - Smooth, performant GSAP animations
10. **Clean Code** - Modular, reusable components

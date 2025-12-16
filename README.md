# Nexus - Modern SaaS Marketing Website

A production-ready, high-conversion SaaS marketing website built with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, and GSAP animations.

## Features

- **Next.js 15 App Router** - Modern React framework with server and client components
- **TypeScript** - Type-safe code throughout the application
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **shadcn/ui** - Beautiful, accessible UI components
- **GSAP Animations** - Professional scroll-triggered and page load animations
- **Dark Mode** - Full dark mode support with next-themes
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **SEO Optimized** - Proper metadata, Open Graph, and Twitter cards
- **Production Ready** - Clean folder structure and best practices

## Pages

1. **Home (/)** - Hero, features, testimonials, pricing preview, CTA
2. **Features (/features)** - Detailed feature showcase with tabs
3. **Pricing (/pricing)** - Pricing plans with FAQ accordion
4. **About (/about)** - Company story, values, team, and stats
5. **Contact (/contact)** - Contact form with company information
6. **Blog (/blog)** - Blog posts grid with mock data
7. **Dashboard (/dashboard)** - Dashboard UI (no authentication)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── (routes)/          # Page routes
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/
│   ├── layout/            # Layout components (Navbar, Footer)
│   ├── providers/         # Theme provider
│   ├── sections/          # Home page sections
│   └── ui/                # shadcn/ui components
├── data/                  # Mock data (pricing, blog, features, etc.)
├── lib/                   # Utility functions
└── styles/                # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## Key Technologies

### Core Stack
- **Next.js 15** - React framework with App Router
- **TypeScript** - Static type checking
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Component library

### Animations
- **GSAP** - Professional animations library
- **ScrollTrigger** - Scroll-based animations

### UI Components Used
- Button
- Card
- Badge
- Dialog
- Tabs
- Accordion
- Input
- Textarea
- and more...

### Theme
- **next-themes** - Dark mode support with system detection

## Animations

The project includes several GSAP animations:

- **Hero Section** - Fade and slide animations on page load
- **Scroll Triggers** - Elements animate as you scroll
- **Stagger Effects** - Cards and elements animate in sequence
- **Smooth Transitions** - Professional page transitions

## Customization

### Branding

Update the brand name "Nexus" in:
- `components/layout/navbar.tsx`
- `components/layout/footer.tsx`
- `app/layout.tsx` (metadata)

### Colors

Edit the color scheme in:
- `app/globals.css` (CSS variables)
- `tailwind.config.ts` (Tailwind configuration)

### Content

Mock data is stored in the `data/` directory:
- `data/pricing.ts` - Pricing plans
- `data/features.ts` - Feature list
- `data/testimonials.ts` - Customer testimonials
- `data/blog.ts` - Blog posts
- `data/companies.ts` - Trusted companies

## Performance

- All pages are statically generated where possible
- Images are lazy-loaded
- Animations use GPU-accelerated transforms
- Code is split by route automatically

## SEO

Each page includes:
- Unique title and description
- Open Graph meta tags
- Twitter Card meta tags
- Semantic HTML structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please contact: hello@nexus.com

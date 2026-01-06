# 🎨 Framer-Style Landing Page

A premium, production-ready landing page with **Framer-inspired design aesthetics** built using **Next.js**, **GSAP**, and **TailwindCSS**. Features sophisticated animations, clean minimalist design, and modern UI patterns.

## ✨ Features

- **🎭 Framer-Style Animations**: Professional GSAP-powered animations including:
  - Staggered word animations with 3D perspective
  - Smooth scroll-triggered reveals
  - Spring-like transitions and hover effects
  - Parallax scrolling effects
  - Scale and fade animations with back easing

- **🎨 Modern Framer Design**:
  - Clean white background with strategic color accents
  - Beautiful gradient text effects
  - Bento grid layout for features
  - Glass-morphism navigation bar with backdrop blur
  - Professional typography and spacing
  - Mock browser window showcase
  - Responsive layout (mobile to desktop)

- **⚡ Performance**:
  - Server-side rendering with Next.js
  - Optimized GSAP animations (60fps)
  - Fast page loads
  - Smooth scrolling experience

## 🛠️ Tech Stack

- **Frontend**: Next.js 14.2.3 (React 18)
- **Animations**: GSAP 3.12.5 + ScrollTrigger
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React

## 📦 Installation

The project is already set up and running! Dependencies are installed via Yarn.

### Available Scripts

```bash
# Development server (with hot reload)
yarn dev

# Build for production
yarn build

# Start production server
yarn start
```

## 🎯 Key Sections

1. **Navigation Bar**
   - Fixed header with backdrop blur
   - Clean navigation links
   - Call-to-action buttons

2. **Hero Section**
   - Large animated headline with staggered word reveals
   - Gradient accent on "Ship"
   - Badge with tech stack indicator
   - Dual CTA buttons
   - Mock browser window with parallax effect

3. **Features Grid**
   - 4 feature cards with icons
   - Scroll-triggered animations
   - Hover effects with shadow transitions
   - Clean card design with blue accents

4. **Bento Grid Section**
   - Modern bento-style layout
   - Mixed card sizes for visual interest
   - Large gradient card for primary feature
   - Small cards for secondary features
   - Export code card with dark background

5. **Stats Section**
   - 3 key metrics with gradient text
   - Scale animation on scroll
   - Professional presentation

6. **Testimonial**
   - 5-star rating display
   - Large quote format
   - Customer avatar and details
   - Subtle gradient background

7. **CTA Section**
   - Dark background for contrast
   - Large headline
   - Dual action buttons
   - Trust indicators with checkmarks

8. **Footer**
   - Multi-column layout
   - Product, Company, Resources sections
   - Social proof and branding

## 🎬 GSAP Animations (Framer-Style)

The project implements Framer-inspired animation patterns using GSAP:

- **Staggered Animations**: Word-by-word reveals with timing offsets
- **3D Transforms**: rotationX with perspective for depth
- **ScrollTrigger**: Animations triggered at precise scroll positions
- **Spring-like Easing**: back.out and power3/power4 for natural motion
- **Scale Animations**: Growth effects for emphasis
- **Opacity Fades**: Smooth visibility transitions
- **Parallax Effects**: Different scroll speeds for hero elements
- **Hover Interactions**: Smooth transitions on card hovers

## 🎨 Design System

**Colors:**
- Primary: Blue (#2563EB)
- Accent: Purple to Pink gradients
- Background: Clean white (#FFFFFF)
- Text: Gray scale (900, 600, 400)
- Dark sections: Gray 900 (#111827)

**Typography:**
- Large headlines: 6xl to 8xl (72px - 96px)
- Body text: xl to 2xl (20px - 24px)
- Clean sans-serif font stack
- Medium to bold weights

**Spacing:**
- Generous whitespace throughout
- Section padding: 24-32 (96px - 128px)
- Card padding: 8-12 (32px - 48px)

**Effects:**
- Backdrop blur for navigation
- Subtle shadows and borders
- Rounded corners (lg, xl, 2xl, 3xl, full)
- Gradient text with bg-clip-text

## 📱 Responsive Design

The landing page is fully responsive and works perfectly on:
- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (320px - 767px)

## 🔧 API Endpoints

### Health Check
```
GET /api/health
```
Returns the API status and timestamp.

### Example POST
```
POST /api
Body: { "key": "value" }
```
Echoes back the received data.

## 🚀 Deployment

The application is configured to run on port 3000 and is ready for production deployment.

## 📝 File Structure

```
/app
├── app/
│   ├── page.js              # Main landing page with GSAP animations
│   ├── layout.js            # Root layout with metadata
│   ├── globals.css          # Global styles
│   └── api/
│       └── [[...path]]/
│           └── route.js     # API routes
├── components/ui/           # shadcn/ui components
├── lib/                     # Utility functions
└── package.json            # Dependencies including GSAP
```

## 🎓 Learning Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## 🌟 Highlights

- **Smooth 60fps animations** powered by GSAP's performance-optimized engine
- **3D perspective transforms** for depth and immersion
- **Scroll-triggered reveals** that engage users as they explore
- **Interactive hover effects** for enhanced user engagement
- **Beautiful gradient aesthetics** with modern color schemes

---

**Built with ❤️ using Next.js, GSAP & TailwindCSS**

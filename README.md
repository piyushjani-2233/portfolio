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

## 🎬 GSAP Animations

The project uses several GSAP techniques:

- **ScrollTrigger**: Animations triggered by scroll position
- **3D Transforms**: rotationX, rotationY with perspective
- **Parallax**: Different scroll speeds for depth
- **Yoyo Effects**: Repeating back-and-forth animations
- **Ease Functions**: power4.out, back.out for smooth motion

## 🎨 Color Scheme

- Primary: Purple (#A855F7 - #EC4899)
- Background: Dark slate gradient
- Accents: Blue, pink, cyan
- Text: White with gray variations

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

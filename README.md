# 🚀 3D Landing Page

A stunning, modern 3D landing page built with **Next.js**, **GSAP (GreenSock Animation Platform)**, and **TailwindCSS**. Features smooth scroll-triggered animations, parallax effects, and interactive 3D card transformations.

## ✨ Features

- **🎭 3D Animations**: Smooth GSAP-powered animations including:
  - 3D text entrance effects with perspective transforms
  - Scroll-triggered card reveals with 3D rotation
  - Parallax scrolling effects
  - Interactive hover animations with 3D tilt
  - Floating background elements

- **🎨 Modern Design**:
  - Beautiful gradient backgrounds
  - Glass-morphism effects on cards
  - Responsive layout (mobile to desktop)
  - Smooth transitions and hover states

- **⚡ Performance**:
  - Server-side rendering with Next.js
  - Optimized animations with GSAP
  - Fast page loads
  - Smooth 60fps animations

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

1. **Hero Section**
   - Large animated title with 3D entrance
   - Gradient text effects
   - Floating background elements
   - Call-to-action button with scale animation

2. **Features Section**
   - 6 feature cards with icons
   - Scroll-triggered 3D reveals
   - Hover effects with rotation
   - Glass-morphism styling

3. **Stats Section**
   - Performance metrics
   - Parallax scroll effect
   - Gradient text

4. **CTA Section**
   - Final call-to-action
   - Multiple button options
   - Smooth animations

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

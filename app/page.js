'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Code, Rocket, Sparkles, Zap, Globe, Box } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function LandingPage() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const floatingRef = useRef(null)
  const featuresRef = useRef(null)
  const cardsRef = useRef([])
  const statsRef = useRef(null)

  useEffect(() => {
    // Hero animations
    const ctx = gsap.context(() => {
      // Title animation - 3D entrance
      gsap.from(titleRef.current, {
        duration: 1.2,
        y: 100,
        opacity: 0,
        rotationX: -90,
        transformPerspective: 1000,
        ease: 'power4.out',
      })

      // Subtitle animation - fade and slide
      gsap.from(subtitleRef.current, {
        duration: 1,
        y: 50,
        opacity: 0,
        delay: 0.3,
        ease: 'power3.out',
      })

      // CTA button animation - scale and fade
      gsap.from(ctaRef.current, {
        duration: 0.8,
        scale: 0,
        opacity: 0,
        delay: 0.6,
        ease: 'back.out(1.7)',
      })

      // Floating animation for decorative elements
      gsap.to(floatingRef.current, {
        y: -30,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Feature cards - 3D scroll animations
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            y: 100,
            opacity: 0,
            rotationY: 45,
            transformPerspective: 1000,
          })
        }
      })

      // Stats section parallax
      if (statsRef.current) {
        gsap.to(statsRef.current, {
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
          y: -100,
        })
      }

      // Parallax effect for hero background
      gsap.to(heroRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 200,
        opacity: 0.5,
      })
    })

    return () => ctx.revert()
  }, [])

  const features = [
    {
      icon: <Code className="w-10 h-10" />,
      title: 'Modern Development',
      description: 'Built with Next.js, React, and the latest web technologies for optimal performance.',
    },
    {
      icon: <Rocket className="w-10 h-10" />,
      title: 'Lightning Fast',
      description: 'Optimized for speed with server-side rendering and static site generation.',
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Beautiful Animations',
      description: 'Smooth 3D animations powered by GSAP for an immersive user experience.',
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'High Performance',
      description: 'Optimized bundle size and lazy loading for instant page loads.',
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: 'Responsive Design',
      description: 'Perfectly adapts to any screen size from mobile to desktop.',
    },
    {
      icon: <Box className="w-10 h-10" />,
      title: '3D Experience',
      description: 'Immersive 3D effects that bring your content to life.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div ref={floatingRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-2xl"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1
            ref={titleRef}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
            style={{ transformStyle: 'preserve-3d' }}
          >
            3D Landing Page
          </h1>
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto"
          >
            Experience the future of web design with stunning 3D animations,
            smooth scrolling effects, and cutting-edge technology
          </p>
          <div ref={ctaRef}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to create stunning web experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, {
                    rotationY: 10,
                    rotationX: -10,
                    duration: 0.3,
                    transformPerspective: 1000,
                  })
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, {
                    rotationY: 0,
                    rotationX: 0,
                    duration: 0.3,
                  })
                }}
              >
                <Card className="p-8 bg-gradient-to-br from-slate-900/80 to-purple-900/50 border-purple-500/30 backdrop-blur-sm h-full transition-all duration-300 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/20">
                  <div className="text-purple-400 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <h3 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                99%
              </h3>
              <p className="text-xl text-gray-400">Performance Score</p>
            </div>
            <div className="p-8">
              <h3 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                50+
              </h3>
              <p className="text-xl text-gray-400">Components</p>
            </div>
            <div className="p-8">
              <h3 className="text-6xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                24/7
              </h3>
              <p className="text-xl text-gray-400">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Ready to Start?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of developers creating amazing web experiences with modern tools
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
            >
              Start Building
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-purple-500/50 text-white hover:bg-purple-500/10 px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
            >
              View Docs
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 3D Landing Page. Built with Next.js, GSAP & TailwindCSS.</p>
        </div>
      </footer>
    </div>
  )
}
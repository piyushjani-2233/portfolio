'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight, Sparkles, Zap, Layout, Code2, Rocket, Star, Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function LandingPage() {
  const heroRef = useRef(null)
  const navRef = useRef(null)
  const headingRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaGroupRef = useRef(null)
  const heroImageRef = useRef(null)
  const featuresRef = useRef([])
  const bentoRef = useRef([])
  const testimonialRef = useRef(null)
  const statsRef = useRef([])
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navigation fade in
      gsap.from(navRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      // Hero heading - stagger word animation
      const words = headingRef.current.querySelectorAll('.word')
      gsap.from(words, {
        y: 100,
        opacity: 0,
        rotationX: -90,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power4.out',
        transformOrigin: '50% 100%',
      })

      // Subtitle fade up
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: 'power3.out',
      })

      // CTA buttons stagger
      gsap.from(ctaGroupRef.current.children, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.7,
        ease: 'power3.out',
      })

      // Hero image animation
      gsap.from(heroImageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        delay: 0.9,
        ease: 'power3.out',
      })

      // Features scroll animation
      featuresRef.current.forEach((feature, i) => {
        if (feature) {
          gsap.from(feature, {
            scrollTrigger: {
              trigger: feature,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 1,
            },
            y: 60,
            opacity: 0,
            scale: 0.9,
          })
        }
      })

      // Bento grid stagger animation
      bentoRef.current.forEach((item, i) => {
        if (item) {
          gsap.from(item, {
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
          })
        }
      })

      // Stats counter animation
      statsRef.current.forEach((stat) => {
        if (stat) {
          gsap.from(stat, {
            scrollTrigger: {
              trigger: stat,
              start: 'top 80%',
            },
            scale: 0.5,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(1.7)',
          })
        }
      })

      // Testimonial reveal
      if (testimonialRef.current) {
        gsap.from(testimonialRef.current, {
          scrollTrigger: {
            trigger: testimonialRef.current,
            start: 'top 75%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        })
      }
    })

    return () => ctx.revert()
  }, [])

  const features = [
    { icon: <Layout className="w-6 h-6" />, title: 'Responsive Design', desc: 'Perfectly adapts to any screen' },
    { icon: <Code2 className="w-6 h-6" />, title: 'Clean Code', desc: 'Built with best practices' },
    { icon: <Zap className="w-6 h-6" />, title: 'Lightning Fast', desc: 'Optimized performance' },
    { icon: <Sparkles className="w-6 h-6" />, title: 'Beautiful UI', desc: 'Modern design system' },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
            <span className="font-semibold text-lg">Framer</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">About</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-sm">Sign in</Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-full px-5">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-8">
              <Star className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Built with Next.js, GSAP & TailwindCSS</span>
            </div>
            
            <h1 ref={headingRef} className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="word inline-block" style={{perspective: '1000px'}}>Design.</span>{' '}
              <span className="word inline-block" style={{perspective: '1000px'}}>Build.</span>{' '}
              <span className="word inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent" style={{perspective: '1000px'}}>Ship.</span>
            </h1>
            
            <p ref={subtitleRef} className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Create stunning, interactive websites with smooth animations and modern design. No coding required.
            </p>
            
            <div ref={ctaGroupRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 text-base font-medium group">
                Start for free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base font-medium border-2">
                View showcase
              </Button>
            </div>
          </div>

          {/* Hero Visual */}
          <div 
            ref={heroImageRef}
            className="relative max-w-6xl mx-auto"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-purple-50">
              {/* Mock Browser Window */}
              <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-gray-100 rounded-lg px-32 py-1.5 text-xs text-gray-500">framer.design</div>
                </div>
              </div>
              
              {/* Mock Content */}
              <div className="p-12 space-y-8">
                <div className="grid grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded-full w-3/4 mb-3"></div>
                      <div className="h-3 bg-gray-100 rounded-full w-full mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded-full w-2/3"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full blur-2xl opacity-60"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything you need</h2>
            <p className="text-xl text-gray-600">Powerful features for modern web development</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                ref={el => featuresRef.current[i] = el}
                className="group cursor-pointer"
              >
                <Card className="p-8 bg-white hover:shadow-xl transition-all duration-300 border-gray-200 h-full">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ship faster than ever</h2>
            <p className="text-xl text-gray-600">Everything you need in one place</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Large card */}
            <div ref={el => bentoRef.current[0] = el} className="md:col-span-2 md:row-span-2">
              <Card className="p-12 h-full bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0 relative overflow-hidden">
                <div className="relative z-10">
                  <Rocket className="w-12 h-12 mb-4" />
                  <h3 className="text-3xl font-bold mb-4">Deploy instantly</h3>
                  <p className="text-blue-100 text-lg mb-6">Push to production with one click. No configuration needed.</p>
                  <Button className="bg-white text-blue-600 hover:bg-gray-100 rounded-full">
                    Learn more
                  </Button>
                </div>
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              </Card>
            </div>
            
            {/* Small cards */}
            <div ref={el => bentoRef.current[1] = el}>
              <Card className="p-8 h-full bg-gradient-to-br from-pink-50 to-purple-50 border-gray-200">
                <Sparkles className="w-10 h-10 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
                <p className="text-gray-600">Generate designs with AI</p>
              </Card>
            </div>
            
            <div ref={el => bentoRef.current[2] = el}>
              <Card className="p-8 h-full bg-gradient-to-br from-blue-50 to-cyan-50 border-gray-200">
                <Zap className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Real-time</h3>
                <p className="text-gray-600">See changes instantly</p>
              </Card>
            </div>
            
            <div ref={el => bentoRef.current[3] = el} className="md:col-span-1">
              <Card className="p-8 h-full bg-gray-900 text-white border-0">
                <Code2 className="w-10 h-10 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Export Code</h3>
                <p className="text-gray-400">Production-ready React code</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div ref={el => statsRef.current[0] = el}>
              <div className="text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">2M+</div>
              <p className="text-gray-600 text-lg">Active users worldwide</p>
            </div>
            <div ref={el => statsRef.current[1] = el}>
              <div className="text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">50K+</div>
              <p className="text-gray-600 text-lg">Projects deployed daily</p>
            </div>
            <div ref={el => statsRef.current[2] = el}>
              <div className="text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">99.9%</div>
              <p className="text-gray-600 text-lg">Uptime guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Card ref={testimonialRef} className="p-12 bg-gradient-to-br from-gray-50 to-blue-50 border-gray-200">
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium mb-6 leading-relaxed">
              "This is hands down the best tool I've used for building landing pages. The animations are buttery smooth and the design system is just chef's kiss."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600"></div>
              <div>
                <div className="font-semibold">Sarah Chen</div>
                <div className="text-gray-600">Product Designer at TechCorp</div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of creators building beautiful websites with Framer-like animations
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 text-base font-medium">
              Start for free
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base font-medium border-2 border-gray-700 text-white hover:bg-gray-800">
              Book a demo
            </Button>
          </div>
          
          <div className="mt-12 pt-12 border-t border-gray-800">
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
                <span className="font-semibold text-white">Framer</span>
              </div>
              <p className="text-sm">Design. Build. Ship.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-sm text-center">
            <p>© 2025 Framer-Style Landing. Built with Next.js, GSAP & TailwindCSS.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
import './globals.css'

export const metadata = {
  title: '3D Landing Page - Next.js + GSAP',
  description: 'A stunning 3D landing page built with Next.js, GSAP, and TailwindCSS',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
import React, { Suspense, lazy, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Play,
  Globe,
  Zap,
  Plus,
  ChevronRight,
  ChevronDown,
  X,
} from 'lucide-react'
import { ProjectsSection } from './ProjectsSection'
import heroWebp from './assets/hero.webp'

const LazyHero3DCanvas = lazy(() =>
  import('./Scene3D').then((m) => ({ default: m.Hero3DCanvas }))
)

const LazyMiniLiquidGlassPreview = lazy(() =>
  import('./Scene3D').then((m) => ({ default: m.MiniLiquidGlassPreview }))
)

function useIsClient() {
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])
  return isClient
}

// ============================================================================
// 1. HEADER & NAVIGATION (LINKS ALL SECTIONS SO NO ORPHAN SECTIONS EXIST)
// ============================================================================

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Lead Bio', href: '#author' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="ref-header">
      <div className="ref-header-inner">
        <div className="ref-header-left">
          <a href="#services" className="ref-header-pill">
            <span>Service</span>
            <Plus size={13} className="pill-icon" />
          </a>
          <span className="ref-pill-dots" aria-hidden="true">••</span>
          <a href="#projects" className="ref-header-pill">
            <span>Product</span>
            <span className="pill-arrow-hook" aria-hidden="true">↳</span>
          </a>
        </div>

        <div className="ref-header-center">
          <a href="/" className="ref-brand-logo">Degitex</a>
        </div>

        <div className="ref-header-right">
          <button
            type="button"
            className="ref-menu-btn"
            aria-label={menuOpen ? 'Close Menu' : 'Toggle Menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <div className="ref-menu-circle">
              {menuOpen ? (
                <X size={13} />
              ) : (
                <>
                  <span className="menu-line" />
                  <span className="menu-line" />
                </>
              )}
            </div>
          </button>
          <a href="#contact" className="ref-btn-contact">Contact Us</a>
        </div>
      </div>

      {menuOpen && (
        <nav className="ref-mobile-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ref-mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

// ============================================================================
// 2. BREADCRUMBS
// ============================================================================

function Breadcrumbs() {
  return (
    <nav aria-label="Breadcrumb" className="ref-breadcrumbs">
      <ol className="ref-breadcrumb-list">
        <li>
          <a href="/" className="ref-breadcrumb-link">Home</a>
        </li>
        <li aria-hidden="true" className="ref-breadcrumb-sep">
          <ChevronRight size={13} />
        </li>
        <li>
          <a href="#projects" className="ref-breadcrumb-link">Portfolio</a>
        </li>
        <li aria-hidden="true" className="ref-breadcrumb-sep">
          <ChevronRight size={13} />
        </li>
        <li>
          <a href="#services" className="ref-breadcrumb-link">Services</a>
        </li>
        <li aria-hidden="true" className="ref-breadcrumb-sep">
          <ChevronRight size={13} />
        </li>
        <li aria-current="page" className="ref-breadcrumb-current">
          Digital Engineering Studio
        </li>
      </ol>
    </nav>
  )
}

// ============================================================================
// 3. HERO SECTION (SINGLE H1 PER PAGE)
// ============================================================================

function HeroSection({ isClient }: { isClient: boolean }) {
  return (
    <section id="home" className="ref-hero-section">
      <div className="ref-hero-watermark" aria-hidden="true">INTELLIGENT</div>

      <div className="ref-hero-container">
        <div className="ref-hero-left">
          <div className="ref-badge-wrapper">
            <span className="ref-badge">Next-Level Digital Engineering</span>
          </div>
          <h1 className="ref-hero-title">Engineering Digital Experiences,</h1>
          <h2 className="ref-hero-subtitle">We Build Powerful Digital Products.</h2>
        </div>

        <div className="ref-hero-center">
          <div className="hero-3d-scene-container">
            <div className="hero-orb-radial-glow" />
            {isClient ? (
              <Suspense fallback={<div className="hero-orb-placeholder" aria-hidden="true" />}>
                <LazyHero3DCanvas />
              </Suspense>
            ) : (
              <div className="hero-orb-placeholder" aria-hidden="true" />
            )}
          </div>
        </div>

        <div className="ref-hero-right">
          <div className="ref-micro-cards-group">
            <div className="ref-micro-card">
              <span>Future-Ready Solutions</span>
              <ArrowUpRight size={14} className="micro-arrow" />
            </div>
            <div className="ref-micro-card">
              <span>24/7 Dedicated Support</span>
              <ArrowRight size={14} className="micro-arrow" />
            </div>
          </div>

          <p className="ref-hero-desc">
            We engineer bespoke web, mobile, and intelligent AI systems that automate tasks, accelerate delivery, and scale your business.
          </p>

          <div className="ref-hero-cta-row">
            <a href="#contact" className="ref-btn-get-started">Get Started</a>
            <a href="#projects" className="ref-btn-play-circle" aria-label="Explore Engineering Archive">
              <Play size={13} fill="#FFFFFF" color="#FFFFFF" className="play-triangle" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 4. RIGHT FLOATING PANELS
// ============================================================================

function RightFloatingPanels({ isClient }: { isClient: boolean }) {
  const serviceItems = [
    { text: 'Custom Architecture, Enterprise Solutions.' },
    { text: 'Intelligent Systems. Bespoke tools that fit your needs, integrate with systems.' },
    { text: 'Automated Operations. Accelerate operations, reduce overhead & elevate productivity.' },
  ]

  return (
    <aside className="ref-floating-right-rail" aria-label="Highlights">
      <div className="ref-floating-cards-stack">
        {serviceItems.map((item, idx) => (
          <div key={idx} className="ref-floating-card">
            <p className="ref-floating-card-text">{item.text}</p>
            <a href="#services" className="ref-floating-globe-btn" aria-label="Explore Service">
              <Globe size={14} />
            </a>
          </div>
        ))}
      </div>

      <div className="ref-floating-thumb-card">
        {isClient ? (
          <Suspense fallback={<div className="mini-3d-placeholder" aria-hidden="true" />}>
            <LazyMiniLiquidGlassPreview />
          </Suspense>
        ) : (
          <div className="mini-3d-placeholder" aria-hidden="true" />
        )}
      </div>

      <div className="ref-testimonial-card">
        <div className="ref-testimonial-avatar-box">
          <div className="ref-testimonial-liquid-art" />
        </div>
        <div className="ref-testimonial-info">
          <span className="ref-testimonial-name">Anna K.</span>
          <span className="ref-testimonial-role">Business Strategist</span>
        </div>
      </div>
    </aside>
  )
}

// ============================================================================
// 5. STATS STRIP
// ============================================================================

function StatsStrip() {
  return (
    <div className="ref-stats-strip-container">
      <div className="ref-stats-strip">
        <div className="ref-stats-group">
          <div className="ref-stat-block">
            <div className="ref-stat-val">125k+</div>
            <div className="ref-stat-lbl">Happy Client</div>
          </div>
          <a href="#contact" className="ref-btn-join-now">Join Now</a>
          <div className="ref-stat-block">
            <div className="ref-stat-val">95%</div>
            <div className="ref-stat-lbl">Growth</div>
          </div>
          <div className="ref-stat-block">
            <div className="ref-stat-val">25</div>
            <div className="ref-stat-lbl">Years</div>
          </div>
        </div>

        <div className="ref-stats-divider" />

        <div className="ref-trusted-group">
          <span className="ref-trusted-label">Trusted by.</span>
          <div className="ref-trusted-logos">
            <span className="ref-logo-item">Niscala.io</span>
            <span className="ref-logo-item font-serif tracking-wider">SAMTIV</span>
            <span className="ref-logo-item">✻ IEA.</span>
            <span className="ref-logo-item font-mono font-bold">|| BOKING</span>
            <span className="ref-logo-item">VERTEX</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// 6. ABOUT SECTION
// ============================================================================

function AboutSection({ isClient }: { isClient: boolean }) {
  return (
    <section id="about" className="ref-about-section">
      <div className="ref-about-container">
        <div className="ref-about-left">
          <div className="ref-about-visual-box">
            {isClient ? (
              <Suspense fallback={<div className="mini-3d-placeholder" aria-hidden="true" />}>
                <LazyMiniLiquidGlassPreview />
              </Suspense>
            ) : (
              <div className="mini-3d-placeholder" aria-hidden="true" />
            )}
            <div className="ref-about-overlay-card">
              <p className="ref-about-overlay-text">
                Leverage our engineering tools to automate repetitive tasks, reduce costs, and improve your bottom line seamlessly.
              </p>
              <a href="#services" className="ref-about-service-link">
                <span>Service</span>
                <div className="ref-circle-arrow-down">
                  <ArrowDown size={13} />
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="ref-about-right">
          <span className="ref-about-purple-tag">ABOUT US</span>
          <h2 className="ref-about-heading">
            Boost Efficiency, Maximize Profits with Smart Digital Solutions.
          </h2>
          <p className="ref-about-desc">
            Degitex brings together precision engineering, creative design, and advanced machine intelligence to architect modern digital solutions that elevate productivity and drive exponential growth.
          </p>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 7. SERVICES SECTION
// ============================================================================

function ServicesSection() {
  const services = [
    { id: '01', title: 'Custom Software Development', desc: 'Cloud-native distributed systems, microservices, and high-concurrency platforms.' },
    { id: '02', title: 'AI & Intelligent Automation', desc: 'Predictive ML pipelines, vector knowledge retrieval, and autonomous agents.' },
    { id: '03', title: 'Web & Mobile Applications', desc: 'Ultra-responsive digital products engineered with modern TypeScript frameworks.' },
    { id: '04', title: 'Product Design & 3D WebGL', desc: 'Scalable design systems, ergonomic UI patterns, and spatial interactive experiences.' },
    { id: '05', title: 'Cloud Architecture & Scaling', desc: 'Resilient cloud infrastructure, automated CI/CD pipelines, and 24/7 reliability.' },
  ]

  return (
    <section id="services" className="ref-services-section">
      <div className="ref-services-container">
        <div className="ref-services-header">
          <span className="ref-service-section-title">OUR SERVICE</span>
        </div>
        <div className="ref-services-list">
          {services.map((srv) => (
            <div key={srv.id} className="ref-service-row">
              <div className="ref-srv-left">
                <span className="ref-srv-num">{srv.id}</span>
                <h3 className="ref-srv-title">{srv.title}</h3>
              </div>
              <p className="ref-srv-desc">{srv.desc}</p>
              <div className="ref-srv-action">
                <a href="#contact" className="ref-srv-circle-btn" aria-label={`Inquire about ${srv.title}`}>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 8. AUTHOR / STUDIO LEAD BIO SECTION (WITH WEBP IMAGE + ALT + DIMENSIONS)
// ============================================================================

function AuthorBioSection() {
  return (
    <section id="author" className="ref-author-section">
      <div className="ref-author-container">
        <div className="ref-author-media">
          <img
            src={heroWebp}
            alt="Degitex Digital Engineering Studio architectural emblem"
            width={343}
            height={361}
            loading="lazy"
            decoding="async"
            className="ref-author-img"
          />
        </div>
        <div className="ref-author-content">
          <span className="ref-about-purple-tag">AUTHOR &amp; STUDIO LEAD</span>
          <h2 className="ref-author-heading">Degitex Engineering Team</h2>
          <p className="ref-author-role">Full-Stack Systems, AI &amp; Embedded Hardware Architects</p>
          <p className="ref-author-bio">
            Led by hands-on systems engineers and product designers, Degitex builds end-to-end software,
            computer vision pipelines, and connected IoT hardware. Every project in our 37+ build archive is
            designed for reliability, measurable performance, and clean maintainability.
          </p>
          <div className="ref-author-links">
            <a href="#projects" className="ref-author-link">Explore 37+ Builds</a>
            <a href="mailto:hello@degitex.com" className="ref-author-link">hello@degitex.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 9. FAQ SECTION (MATCHES FAQPAGE JSON-LD IN INDEX.HTML)
// ============================================================================

const FAQS = [
  {
    q: 'What services does Degitex provide?',
    a: 'Degitex engineers custom software and distributed web platforms, AI and intelligent automation pipelines, mobile applications, interactive 3D WebGL experiences, and resilient cloud architecture.',
  },
  {
    q: 'What types of projects has Degitex built?',
    a: 'Our engineering archive spans 37+ builds across AI and computer vision, full-stack software and web applications, IoT hardware systems, and robotics.',
  },
  {
    q: 'How can I start a project with Degitex?',
    a: 'You can reach our engineering team using the contact form on this page or by emailing hello@degitex.com. A senior engineer responds within 24 hours.',
  },
  {
    q: 'Does Degitex build both software and hardware/IoT prototypes?',
    a: 'Yes. Alongside web, mobile, and cloud software, Degitex develops embedded IoT systems, ESP32/microcontroller integrations, computer vision pipelines, and robotics prototypes.',
  },
]

function FaqSection() {
  return (
    <section id="faq" className="ref-faq-section">
      <div className="ref-faq-container">
        <div className="ref-faq-header">
          <span className="ref-about-purple-tag">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="ref-faq-heading">Answers Before We Build Together.</h2>
        </div>

        <div className="ref-faq-list">
          {FAQS.map((item) => (
            <details key={item.q} className="ref-faq-item">
              <summary className="ref-faq-question">
                <span>{item.q}</span>
                <ChevronDown size={18} className="ref-faq-chevron" aria-hidden="true" />
              </summary>
              <p className="ref-faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 10. CONTACT & FOOTER
// ============================================================================

function ContactAndFooter() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <footer id="contact" className="ref-footer-section">
      <div className="ref-footer-container">
        <div className="ref-contact-box">
          <span className="ref-about-purple-tag">CONTACT US</span>
          <h2 className="ref-contact-heading">Have an Idea? Let's Build It.</h2>

          {submitted ? (
            <div className="ref-contact-success">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>Message Sent!</h3>
              <p style={{ fontSize: '0.875rem', color: '#C9A5FF' }}>
                Thank you for reaching out. A senior engineer from Degitex will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="ref-contact-form">
              <div className="ref-form-row">
                <input type="text" placeholder="Full Name" required className="ref-input" aria-label="Full Name" />
                <input type="email" placeholder="Email Address" required className="ref-input" aria-label="Email Address" />
              </div>
              <div className="ref-form-row">
                <input type="text" placeholder="Company Name" className="ref-input" aria-label="Company Name" />
                <select defaultValue="" required className="ref-input ref-select" aria-label="Select Project Scope">
                  <option value="" disabled>Select Project Scope</option>
                  <option value="software">Custom Software &amp; Web</option>
                  <option value="ai">AI &amp; Automation</option>
                  <option value="mobile">Mobile App Development</option>
                  <option value="design">Product Design &amp; 3D</option>
                </select>
              </div>
              <textarea placeholder="Tell us about your project..." rows={3} required className="ref-input ref-textarea" aria-label="Project details" />
              <button type="submit" className="ref-btn-submit">
                <span>Send Message</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>

        <div className="ref-footer-bottom-grid">
          <div className="ref-meta-brand">
            <span className="ref-footer-logo">Degitex</span>
            <p className="ref-meta-text">Digital Engineering Studio</p>
          </div>

          <div className="ref-meta-col">
            <span className="ref-meta-title">Explore</span>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="ref-meta-link">
                {link.label}
              </a>
            ))}
          </div>

          <div className="ref-meta-col">
            <span className="ref-meta-title">Contact Us</span>
            <a href="tel:+19998887766" className="ref-meta-link">+1 (999) 888-77-66</a>
            <a href="mailto:hello@degitex.com" className="ref-meta-link">hello@degitex.com</a>
          </div>

          <div className="ref-meta-col ref-meta-lang-col">
            <div className="ref-meta-icons-row">
              <a href="/sitemap.xml" className="ref-meta-icon-btn" aria-label="Sitemap"><Globe size={16} /></a>
              <a href="#projects" className="ref-meta-icon-btn" aria-label="Projects"><Zap size={16} /></a>
            </div>
            <div className="ref-languages-row">
              <span className="ref-meta-title">Location</span>
              <p className="ref-meta-text">Technology Hub, Level 4</p>
            </div>
          </div>
        </div>

        <div className="ref-copyright-bar">
          <p>© {new Date().getFullYear()} Degitex. All rights reserved. Engineering Digital Experiences.</p>
        </div>
      </div>
    </footer>
  )
}

// ============================================================================
// 11. 404 PAGE (SINGLE H1)
// ============================================================================

function NotFoundPage() {
  return (
    <div className="ref-app-wrapper">
      <div className="ref-ambient-bg" />
      <Header />
      <main className="ref-main-content">
        <section className="ref-notfound-section">
          <span className="ref-about-purple-tag">ERROR 404</span>
          <h1 className="ref-notfound-title">Page Not Found</h1>
          <p className="ref-notfound-desc">
            The page you requested does not exist or has been moved. Return to the Degitex studio homepage to explore our 37+ builds and services.
          </p>
          <a href="/" className="ref-btn-get-started">Back to Home</a>
        </section>
      </main>
    </div>
  )
}

// ============================================================================
// MAIN APP ROOT
// ============================================================================

export function App({ pathname = '/' }: { pathname?: string }) {
  const isClient = useIsClient()
  const normalizedPath = pathname === '' ? '/' : pathname
  const isHome = normalizedPath === '/' || normalizedPath === '/index.html'

  if (!isHome) {
    return <NotFoundPage />
  }

  return (
    <div className="ref-app-wrapper">
      <div className="ref-ambient-bg" />
      <Header />
      <main className="ref-main-content">
        <Breadcrumbs />
        <div className="ref-hero-and-rails-wrapper">
          <HeroSection isClient={isClient} />
          <RightFloatingPanels isClient={isClient} />
        </div>
        <StatsStrip />
        <AboutSection isClient={isClient} />
        <ProjectsSection />
        <ServicesSection />
        <AuthorBioSection />
        <FaqSection />
        <ContactAndFooter />
      </main>
    </div>
  )
}

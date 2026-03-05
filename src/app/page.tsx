'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { FiArrowRight, FiTarget, FiCpu, FiBarChart2, FiAward, FiBook } from 'react-icons/fi';

export default function LandingPage() {
  return (
    <div className="page-wrapper">
      <Navbar />

      {/* Hero Section */}
      <section className="section hero-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div className="hero-particles">
          <div className="particle" style={{ top: '20%', left: '10%', width: '6px', height: '6px' }}></div>
          <div className="particle" style={{ top: '60%', left: '80%', width: '8px', height: '8px', animationDelay: '2s' }}></div>
          <div className="particle" style={{ top: '40%', left: '70%', width: '4px', height: '4px', animationDelay: '1s' }}></div>
          <div className="particle" style={{ top: '80%', left: '20%', width: '5px', height: '5px', animationDelay: '3.5s' }}></div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center animate-fade-in-up">
            <div className="badge badge-primary stagger-1" style={{ marginBottom: '1.5rem', padding: '0.5rem 1.25rem' }}>
              Future of Learning is Here
            </div>
            <h1 className="heading-xl stagger-2">
              Discover Your <span className="text-gradient">Future Career</span>
            </h1>
            <p className="text-secondary stagger-3" style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '1.5rem auto 2.5rem' }}>
              Explore careers, learn future skills, and train with AI before choosing your path.
              The ultimate AI Lab for students from Class 6–12.
            </p>
            <div className="flex justify-center gap-3 stagger-4">
              <Link href="/signup" className="btn btn-primary btn-lg">
                Try Simulation <FiArrowRight />
              </Link>
              <Link href="/login" className="btn btn-secondary btn-lg">
                Student Login
              </Link>
            </div>
            <div className="stagger-5" style={{ marginTop: '2rem' }}>
              <Link href="/partner" className="text-muted" style={{ fontSize: '0.9rem' }}>
                Are you a school looking for a partner? <span className="text-accent underline">Click here</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section" style={{ background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="heading-lg">Powerful Modules for <span className="text-gradient">Future Leaders</span></h2>
            <p className="text-secondary" style={{ marginTop: '1rem' }}>Everything you need to navigate your educational and career journey.</p>
          </div>

          <div className="grid grid-3">
            <div className="glass-card animate-slide-up stagger-1">
              <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-primary)', marginBottom: '1.5rem' }}>
                <FiTarget />
              </div>
              <h3 className="heading-sm">Career Simulation</h3>
              <p className="text-secondary" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                Step into the shoes of a Doctor, Engineer, or Entrepreneur. Solve real-world challenges and get evaluated by AI.
              </p>
            </div>

            <div className="glass-card animate-slide-up stagger-2">
              <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.15)', color: 'var(--accent-secondary)', marginBottom: '1.5rem' }}>
                <FiCpu />
              </div>
              <h3 className="heading-sm">AI Personal Tutor</h3>
              <p className="text-secondary" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                Your 24/7 learning companion. Simplifies complex concepts, generates quizzes, and helps with your homework.
              </p>
            </div>

            <div className="glass-card animate-slide-up stagger-3">
              <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-success)', marginBottom: '1.5rem' }}>
                <FiBarChart2 />
              </div>
              <h3 className="heading-sm">Skill Assessment</h3>
              <p className="text-secondary" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                Discover your hidden strengths. Comprehensive tests for logic, creativity, leadership, and analytical thinking.
              </p>
            </div>

            <div className="glass-card animate-slide-up stagger-4">
              <div className="stat-icon" style={{ background: 'rgba(236, 72, 153, 0.15)', color: 'var(--accent-pink)', marginBottom: '1.5rem' }}>
                <FiBook />
              </div>
              <h3 className="heading-sm">Future Skills Lab</h3>
              <p className="text-secondary" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                Master skills that matter. Interactive modules on AI Basics, Financial Literacy, Coding, and Entrepreneurship.
              </p>
            </div>

            <div className="glass-card animate-slide-up stagger-5">
              <div className="stat-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-tertiary)', marginBottom: '1.5rem' }}>
                <FiAward />
              </div>
              <h3 className="heading-sm">Gamified Progress</h3>
              <p className="text-secondary" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                Earn badges, level up, and climb the leaderboard as you explore careers and master new skills.
              </p>
            </div>

            <div className="glass-card animate-slide-up" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--gradient-primary)', border: 'none' }}>
              <h3 className="heading-sm" style={{ color: 'white' }}>Ready to Start?</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>Join thousands of students building their future today.</p>
              <Link href="/signup" className="btn" style={{ background: 'white', color: 'var(--accent-primary)' }}>
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section">
        <div className="container">
          <div className="glass-card-static" style={{ padding: '3rem' }}>
            <div className="grid grid-4 text-center">
              <div>
                <div className="stat-value text-gradient">50k+</div>
                <div className="stat-label">Active Students</div>
              </div>
              <div>
                <div className="stat-value text-gradient">20+</div>
                <div className="stat-label">Career Sims</div>
              </div>
              <div>
                <div className="stat-value text-gradient">100+</div>
                <div className="stat-label">Skill Modules</div>
              </div>
              <div>
                <div className="stat-value text-gradient">4.9/5</div>
                <div className="stat-label">User Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0 2rem', borderTop: '1px solid var(--border-glass)', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
            <div style={{ gridColumn: 'span 1' }}>
              <Link href="/" className="navbar-brand" style={{ marginBottom: '1.5rem' }}>
                <div className="brand-icon">P</div>
                <span>Pathly</span>
              </Link>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                Empowering the next generation with AI-driven career exploration and future skills development.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: '1.25rem' }}>Platform</h4>
              <ul className="flex flex-col gap-2">
                <li><Link href="/simulations" className="text-muted hover:text-white">Career Simulations</Link></li>
                <li><Link href="/tutor" className="text-muted hover:text-white">AI Tutor</Link></li>
                <li><Link href="/skills" className="text-muted hover:text-white">Skill Assessment</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1.25rem' }}>Resources</h4>
              <ul className="flex flex-col gap-2">
                <li><Link href="/lab" className="text-muted hover:text-white">Future Skills Lab</Link></li>
                <li><Link href="/blog" className="text-muted hover:text-white">Learning Blog</Link></li>
                <li><Link href="/faq" className="text-muted hover:text-white">Help Center</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1.25rem' }}>Company</h4>
              <ul className="flex flex-col gap-2">
                <li><Link href="/about" className="text-muted hover:text-white">About Us</Link></li>
                <li><Link href="/privacy" className="text-muted hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-muted hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="divider"></div>
          <div className="flex justify-between items-center" style={{ marginTop: '2rem' }}>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>© 2026 Pathly AI Lab. All rights reserved.</p>
            <div className="flex gap-4">
              {/* Social icons could go here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

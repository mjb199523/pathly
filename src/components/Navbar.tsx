'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiUser } from 'react-icons/fi';

export default function Navbar() {
    const { user, signOut } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner">
                <Link href="/" className="navbar-brand">
                    <div className="brand-icon">P</div>
                    <span>Pathly</span>
                </Link>

                {/* Desktop Links */}
                <div className="navbar-links">
                    <Link href="/#features" className="navbar-link">Features</Link>
                    <Link href="/#about" className="navbar-link">About</Link>
                    {user ? (
                        <>
                            <Link href="/dashboard" className="btn btn-primary btn-sm">Dashboard</Link>
                            <button onClick={() => signOut()} className="btn btn-ghost btn-sm">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="navbar-link">Login</Link>
                            <Link href="/signup" className="btn btn-primary btn-sm">Get Started</Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-nav animate-fade-in" style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: 'var(--bg-secondary)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    borderBottom: '1px solid var(--border-glass)',
                    zIndex: 100
                }}>
                    <Link href="/#features" className="navbar-link" onClick={() => setIsOpen(false)}>Features</Link>
                    <Link href="/#about" className="navbar-link" onClick={() => setIsOpen(false)}>About</Link>
                    {user ? (
                        <>
                            <Link href="/dashboard" className="btn btn-primary" onClick={() => setIsOpen(false)}>Dashboard</Link>
                            <button onClick={() => { signOut(); setIsOpen(false); }} className="btn btn-ghost">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="navbar-link" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link href="/signup" className="btn btn-primary" onClick={() => setIsOpen(false)}>Get Started</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}

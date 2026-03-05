'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await signIn(email, password);
            if (result.error) {
                setError(result.error);
            } else {
                router.push('/dashboard');
            }
        } catch (err: any) {
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper flex items-center justify-center p-4">
            <div className="glass-card animate-fade-in-up" style={{ maxWidth: '450px', width: '100%', padding: '2.5rem' }}>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                    <Link href="/" className="navbar-brand justify-center" style={{ marginBottom: '1rem' }}>
                        <div className="brand-icon">P</div>
                        <span>Pathly</span>
                    </Link>
                    <h1 className="heading-sm">Welcome Back!</h1>
                    <p className="text-secondary" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                        Log in to continue your AI journey
                    </p>
                </div>

                {error && (
                    <div className="badge badge-danger" style={{ width: '100%', padding: '0.75rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <FiMail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="email"
                                className="form-input"
                                placeholder="email@example.com"
                                style={{ paddingLeft: '3rem', width: '100%' }}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div style={{ position: 'relative' }}>
                            <FiLock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="password"
                                className="form-input"
                                placeholder="••••••••"
                                style={{ paddingLeft: '3rem', width: '100%' }}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-between items-center" style={{ marginTop: '0.5rem' }}>
                        <label className="flex items-center gap-2" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                            <input type="checkbox" /> Remember me
                        </label>
                        <Link href="/forgot-password" style={{ fontSize: '0.85rem', color: 'var(--accent-primary)' }}>
                            Forgot Password?
                        </Link>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '1rem', width: '100%' }} disabled={loading}>
                        {loading ? <div className="loading-spinner"></div> : 'Login to Dashboard'}
                    </button>
                </form>

                <div className="text-center" style={{ marginTop: '2rem' }}>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Don't have an account? <Link href="/signup" style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>Sign up free</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { FiMail, FiLock, FiUser, FiBriefcase, FiHash } from 'react-icons/fi';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [classLevel, setClassLevel] = useState('8');
    const [school, setSchool] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signUp } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await signUp(email, password, name, parseInt(classLevel), school);
            if (result.error) {
                setError(result.error);
            } else {
                // Supabase sends a confirmation email by default
                router.push('/login?message=Check your email to confirm your account');
            }
        } catch (err: any) {
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper flex items-center justify-center p-4">
            <div className="glass-card animate-fade-in-up" style={{ maxWidth: '500px', width: '100%', padding: '2.5rem' }}>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                    <Link href="/" className="navbar-brand justify-center" style={{ marginBottom: '1rem' }}>
                        <div className="brand-icon">P</div>
                        <span>Pathly</span>
                    </Link>
                    <h1 className="heading-sm">Start Your Journey</h1>
                    <p className="text-secondary" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                        Join Pathly and explore your future career
                    </p>
                </div>

                {error && (
                    <div className="badge badge-danger" style={{ width: '100%', padding: '0.75rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <div style={{ position: 'relative' }}>
                            <FiUser style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Aman Sharma"
                                style={{ paddingLeft: '3rem', width: '100%' }}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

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

                    <div className="grid grid-2 gap-4">
                        <div className="form-group">
                            <label className="form-label">Class (6-12)</label>
                            <div style={{ position: 'relative' }}>
                                <FiHash style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <select
                                    className="form-select"
                                    style={{ paddingLeft: '3rem', width: '100%' }}
                                    value={classLevel}
                                    onChange={(e) => setClassLevel(e.target.value)}
                                >
                                    <option value="6">Class 6</option>
                                    <option value="7">Class 7</option>
                                    <option value="8">Class 8</option>
                                    <option value="9">Class 9</option>
                                    <option value="10">Class 10</option>
                                    <option value="11">Class 11</option>
                                    <option value="12">Class 12</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">School Name (Optional)</label>
                            <div style={{ position: 'relative' }}>
                                <FiBriefcase style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Modern High"
                                    style={{ paddingLeft: '3rem', width: '100%' }}
                                    value={school}
                                    onChange={(e) => setSchool(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Create Password</label>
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

                    <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '1rem', width: '100%' }} disabled={loading}>
                        {loading ? <div className="loading-spinner"></div> : 'Create Free Account'}
                    </button>
                </form>

                <div className="text-center" style={{ marginTop: '2rem' }}>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Already have an account? <Link href="/login" style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
    FiTarget,
    FiCpu,
    FiBarChart2,
    FiBookOpen,
    FiArrowRight,
    FiZap,
    FiAward,
    FiStar
} from 'react-icons/fi';

export default function DashboardPage() {
    const { user } = useAuth();

    if (!user) return null;

    const quicklinks = [
        { title: 'Career Simulation', icon: <FiTarget />, color: 'var(--accent-primary)', path: '/dashboard/simulations', desc: 'Step into professional roles' },
        { title: 'AI Tutor', icon: <FiCpu />, color: 'var(--accent-secondary)', path: '/dashboard/tutor', desc: '24/7 learning assistant' },
        { title: 'Skill Assessment', icon: <FiBarChart2 />, color: 'var(--accent-success)', path: '/dashboard/skills', desc: 'Discover your strengths' },
        { title: 'Future Skills Lab', icon: <FiBookOpen />, color: 'var(--accent-pink)', path: '/dashboard/lab', desc: 'Master tomorrow\'s skills' },
    ];

    return (
        <div className="flex flex-col gap-4 animate-fade-in">
            {/* Top Banner / Stats */}
            <div className="grid grid-3">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>
                        <FiZap />
                    </div>
                    <div>
                        <div className="stat-value">{user.xp_points}</div>
                        <div className="stat-label">Total XP Points</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)' }}>
                        <FiStar />
                    </div>
                    <div>
                        <div className="stat-value">Level {user.level}</div>
                        <div className="stat-label">Current Rank</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent-pink)' }}>
                        <FiAward />
                    </div>
                    <div>
                        <div className="stat-value">{user.badges?.length || 0}</div>
                        <div className="stat-label">Badges Earned</div>
                    </div>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-2" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                {/* Left Column: Cards & Progress */}
                <div className="flex flex-col gap-4">
                    <h3 className="heading-sm">Quick Actions</h3>
                    <div className="grid grid-2">
                        {quicklinks.map((link) => (
                            <Link key={link.path} href={link.path} className="glass-card flex-col gap-3">
                                <div className="stat-icon" style={{ background: `${link.color}15`, color: link.color }}>
                                    {link.icon}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{link.title}</h4>
                                    <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{link.desc}</p>
                                </div>
                                <div className="flex items-center gap-1" style={{ color: link.color, fontSize: '0.85rem', fontWeight: '600', marginTop: 'auto' }}>
                                    Explore <FiArrowRight />
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="glass-card-static" style={{ marginTop: '1rem' }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                            <h4 className="heading-sm">Overall Progress</h4>
                            <span className="badge badge-primary">Top 10% this week</span>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="progress-group">
                                <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                                    <span className="text-secondary">Career Simulations</span>
                                    <span className="text-accent">40%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: '40%' }}></div>
                                </div>
                            </div>

                            <div className="progress-group">
                                <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                                    <span className="text-secondary">Future Skills Lab</span>
                                    <span className="text-accent">65%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: '65%', background: 'var(--gradient-secondary)' }}></div>
                                </div>
                            </div>

                            <div className="progress-group">
                                <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                                    <span className="text-secondary">AI Tutor Interactions</span>
                                    <span className="text-accent">82%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: '82%', background: 'var(--gradient-success)' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Recommendations & Badges */}
                <div className="flex flex-col gap-4">
                    <div className="glass-card-static">
                        <h4 className="heading-sm" style={{ marginBottom: '1rem' }}>Recommended Careers</h4>
                        <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '1.5rem' }}>Based on your skill assessment</p>

                        <div className="flex flex-col gap-3">
                            {['Software Developer', 'Data Scientist', 'Entrepreneur'].map((career) => (
                                <div key={career} className="glass-card" style={{ padding: '1rem', borderStyle: 'dashed' }}>
                                    <div className="flex items-center justify-between">
                                        <span style={{ fontWeight: '500' }}>{career}</span>
                                        <FiStar style={{ color: 'var(--accent-warning)' }} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="btn btn-outline btn-sm" style={{ width: '100%', marginTop: '1.5rem' }}>
                            Retake Assessment
                        </button>
                    </div>

                    <div className="glass-card-static">
                        <h4 className="heading-sm" style={{ marginBottom: '1rem' }}>My Badges</h4>
                        <div className="flex flex-wrap gap-3">
                            <div className="tooltip" data-tooltip="First Simulation Complete">
                                <div className="stat-icon" style={{ background: 'var(--gradient-primary)', color: 'white', fontSize: '1rem', width: '40px', height: '40px' }}>
                                    <FiAward />
                                </div>
                            </div>
                            <div className="tooltip" data-tooltip="Fast Learner - Level 5">
                                <div className="stat-icon" style={{ background: 'var(--gradient-secondary)', color: 'white', fontSize: '1rem', width: '40px', height: '40px' }}>
                                    <FiZap />
                                </div>
                            </div>
                            <div className="tooltip" data-tooltip="AI Tech Explorer">
                                <div className="stat-icon" style={{ background: 'var(--gradient-success)', color: 'white', fontSize: '1rem', width: '40px', height: '40px' }}>
                                    <FiCpu />
                                </div>
                            </div>
                            <div className="avatar" style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.05)', border: '1px dashed var(--border-glass)', color: 'var(--text-muted)' }}>
                                +
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

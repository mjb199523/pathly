'use client';
import Link from 'next/link';
import { skillCategories } from '@/data/skills';
import { FiClock, FiStar, FiArrowRight } from 'react-icons/fi';

export default function SkillAssessmentListPage() {
    return (
        <div className="animate-fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="heading-md">Skill Assessment</h1>
                <p className="text-secondary">Discover your hidden potential and get personalized career recommendations.</p>
            </div>

            <div className="grid grid-3">
                {skillCategories.map((cat) => (
                    <div key={cat.id} className="glass-card flex flex-col">
                        <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
                            <div className="stat-icon" style={{ background: `${cat.color}15`, color: cat.color, fontSize: '1.5rem', width: '60px', height: '60px' }}>
                                {cat.icon}
                            </div>
                            <div className="flex items-center gap-1 text-accent" style={{ fontWeight: '600', fontSize: '0.85rem' }}>
                                <FiStar /> New
                            </div>
                        </div>

                        <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{cat.name}</h3>
                        <p className="text-muted" style={{ fontSize: '0.9rem', flex: 1 }}>{cat.description}</p>

                        <div className="divider" style={{ margin: '1.5rem 0' }}></div>

                        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                            <div className="flex items-center gap-2 text-secondary">
                                <FiClock /> 10 mins
                            </div>
                            <div className="text-secondary">
                                10 Questions
                            </div>
                        </div>

                        <Link href={`/dashboard/skills/${cat.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                            Start Assessment <FiArrowRight />
                        </Link>
                    </div>
                ))}
            </div>

            {/* Career Engine Banner */}
            <div className="glass-card flex items-center justify-between" style={{ marginTop: '3rem', background: 'var(--gradient-primary)', border: 'none', padding: '2.5rem' }}>
                <div style={{ maxWidth: '600px' }}>
                    <h2 className="heading-sm" style={{ color: 'white' }}>Unlock Your Career DNA</h2>
                    <p style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.5rem' }}>
                        Complete all 5 assessments to generate your Comprehensive Career Report and unlock deep AI-powered recommendations.
                    </p>
                </div>
                <div className="score-circle" style={{ borderColor: 'white', color: 'white', width: '100px', height: '100px', fontSize: '1.2rem' }}>
                    0 / 5
                </div>
            </div>
        </div>
    );
}

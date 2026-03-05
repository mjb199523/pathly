'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import {
    FiUser,
    FiMail,
    FiBook,
    FiAward,
    FiTarget,
    FiClock,
    FiDownload,
    FiTrendingUp
} from 'react-icons/fi';
import { jsPDF } from 'jspdf';

export default function ProfilePage() {
    const { user } = useAuth();
    const [simResults, setSimResults] = useState<any[]>([]);
    const [skillResults, setSkillResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchData();
        }
    }, [user]);

    async function fetchData() {
        try {
            const [sims, skills] = await Promise.all([
                supabase.from('simulation_results').select('*').eq('user_id', user?.id).order('completed_at', { ascending: false }),
                supabase.from('skill_results').select('*').eq('user_id', user?.id).order('completed_at', { ascending: false })
            ]);

            if (sims.data) setSimResults(sims.data);
            if (skills.data) setSkillResults(skills.data);
        } catch (err) {
            console.error('Error fetching profile data:', err);
        } finally {
            setLoading(false);
        }
    }

    const downloadReport = () => {
        if (!user) return;
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text('Pathly AI Career Report', 20, 20);
        doc.setFontSize(12);
        doc.text(`Student: ${user.name}`, 20, 35);
        doc.text(`Class: ${user.class_level}`, 20, 42);
        doc.text(`Level: ${user.level} (XP: ${user.xp_points})`, 20, 49);

        doc.text('Career Simulation Summary:', 20, 65);
        let y = 75;
        simResults.slice(0, 5).forEach(res => {
            doc.text(`${res.career}: ${res.total_score}% Score`, 30, y);
            y += 7;
        });

        doc.text('Skill Assessment Proficiencies:', 20, y + 15);
        y += 25;
        skillResults.slice(0, 5).forEach(res => {
            doc.text(`${res.category}: ${res.score}%`, 30, y);
            y += 7;
        });

        doc.save(`${user.name}_Pathly_Report.pdf`);
    };

    if (!user) return null;

    return (
        <div className="flex flex-col gap-6 animate-fade-in">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="heading-md">My Profile</h1>
                    <p className="text-secondary">View your achievements and career insights.</p>
                </div>
                <button onClick={downloadReport} className="btn btn-secondary">
                    <FiDownload /> Download Career Report
                </button>
            </div>

            <div className="grid grid-3" style={{ gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* User Card */}
                <div className="flex flex-col gap-4">
                    <div className="glass-card-static text-center" style={{ padding: '2.5rem' }}>
                        <div className="avatar-lg" style={{ margin: '0 auto 1.5rem' }}>{user.name[0]}</div>
                        <h2 className="heading-sm">{user.name}</h2>
                        <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Class {user.class_level} Student</p>

                        <div className="divider" style={{ marginBottom: '1.5rem' }}></div>

                        <div className="flex flex-col gap-3 text-left">
                            <div className="flex items-center gap-3 text-secondary">
                                <FiMail /> <span style={{ fontSize: '0.9rem' }}>{user.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-secondary">
                                <FiBook /> <span style={{ fontSize: '0.9rem' }}>{user.school_name || 'Not Specified'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-secondary">
                                <FiAward /> <span style={{ fontSize: '0.9rem' }}>Level {user.level} Voyager</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card-static">
                        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem' }}>Achievements</h3>
                        <div className="flex flex-wrap gap-2">
                            {user.badges?.map((badge, i) => (
                                <div key={i} className="badge badge-primary" style={{ padding: '0.5rem 0.75rem' }}>
                                    {badge.replace('_', ' ')}
                                </div>
                            ))}
                            {(!user.badges || user.badges.length === 0) && <p className="text-muted" style={{ fontSize: '0.85rem' }}>No badges yet. Start a simulation!</p>}
                        </div>
                    </div>
                </div>

                {/* Details Area */}
                <div className="flex flex-col gap-6">
                    {/* Skill Performance */}
                    <div className="glass-card-static">
                        <h3 className="heading-sm" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FiTrendingUp style={{ color: 'var(--accent-primary)' }} /> Skill Proficiencies
                        </h3>
                        {skillResults.length > 0 ? (
                            <div className="grid grid-2 gap-4">
                                {skillResults.slice(0, 4).map((res) => (
                                    <div key={res.id} className="glass-card" style={{ padding: '1rem' }}>
                                        <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{res.category}</span>
                                            <span className="text-accent">{Math.round(res.score)}%</span>
                                        </div>
                                        <div className="progress-bar" style={{ height: '6px' }}>
                                            <div className="progress-fill" style={{ width: `${res.score}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state" style={{ padding: '2rem' }}>
                                <p>Take your first skill assessment to see results here.</p>
                            </div>
                        )}
                    </div>

                    {/* Simulation History */}
                    <div className="glass-card-static">
                        <h3 className="heading-sm" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FiTarget style={{ color: 'var(--accent-secondary)' }} /> Career Simulation History
                        </h3>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Career</th>
                                        <th>Score</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {simResults.length > 0 ? (
                                        simResults.slice(0, 5).map((res) => (
                                            <tr key={res.id}>
                                                <td style={{ fontWeight: '600' }}>{res.career}</td>
                                                <td className="text-accent">{res.total_score}%</td>
                                                <td>{new Date(res.completed_at).toLocaleDateString()}</td>
                                                <td><span className="badge badge-success">Completed</span></td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="text-center" style={{ padding: '2rem' }}>No simulations completed yet.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* AI Career Engine */}
                    <div className="glass-card-static" style={{ background: 'var(--gradient-primary)', border: 'none' }}>
                        <h3 className="heading-sm" style={{ color: 'white', marginBottom: '1rem' }}>AI Career Match Engine</h3>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                                    Based on your combined performance in {simResults.length} simulations and {skillResults.length} assessments, our AI suggests these paths:
                                </p>
                                <div className="flex gap-2" style={{ marginTop: '1.5rem' }}>
                                    {skillResults[0]?.suggested_careers?.map((career: string) => (
                                        <span key={career} className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>
                                            {career}
                                        </span>
                                    )) || <span className="text-white" style={{ opacity: 0.8 }}>Complete an assessment to get matches</span>}
                                </div>
                            </div>
                            <div className="flex items-center justify-center p-4 bg-white/10 rounded-xl">
                                <FiCpu style={{ fontSize: '3rem', color: 'white' }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

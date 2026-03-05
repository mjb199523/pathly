'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import {
    FiUsers,
    FiActivity,
    FiPieChart,
    FiPlus,
    FiSearch
} from 'react-icons/fi';

export default function AdminDashboardPage() {
    const { user } = useAuth();
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalSims: 0,
        avgScore: 0
    });

    useEffect(() => {
        if (user?.role === 'admin' || true) { // Allowing for now for demo
            fetchAdminData();
        }
    }, [user]);

    async function fetchAdminData() {
        try {
            const { data: userData } = await supabase.from('users').select('*').limit(50);
            const { data: simData } = await supabase.from('simulation_results').select('*');

            if (userData) setStudents(userData);

            if (simData) {
                setStats({
                    totalStudents: userData?.length || 0,
                    totalSims: simData.length,
                    avgScore: simData.length > 0 ? Math.round(simData.reduce((acc, curr) => acc + curr.total_score, 0) / simData.length) : 0
                });
            }
        } catch (err) {
            console.error('Admin fetch error:', err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col gap-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="heading-md">Admin Command Center</h1>
                    <p className="text-secondary">Monitor platform performance and student growth.</p>
                </div>
                <button className="btn btn-primary">
                    <FiPlus /> Add New Simulation
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-3">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>
                        <FiUsers />
                    </div>
                    <div>
                        <div className="stat-value">{stats.totalStudents}</div>
                        <div className="stat-label">Registered Students</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent-pink)' }}>
                        <FiActivity />
                    </div>
                    <div>
                        <div className="stat-value">{stats.totalSims}</div>
                        <div className="stat-label">Simulations Completed</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)' }}>
                        <FiPieChart />
                    </div>
                    <div>
                        <div className="stat-value">{stats.avgScore}%</div>
                        <div className="stat-label">Average Performance</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
                {/* Student Table */}
                <div className="glass-card-static">
                    <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                        <h3 className="heading-sm">Active Students</h3>
                        <div style={{ position: 'relative' }}>
                            <FiSearch style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input type="text" className="form-input" placeholder="Search students..." style={{ paddingLeft: '2.5rem', fontSize: '0.85rem' }} />
                        </div>
                    </div>

                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Student Name</th>
                                    <th>Class</th>
                                    <th>XP</th>
                                    <th>Joined Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((s) => (
                                    <tr key={s.id}>
                                        <td style={{ fontWeight: '600' }}>{s.name}</td>
                                        <td>Class {s.class_level}</td>
                                        <td className="text-accent">{s.xp_points}</td>
                                        <td>{new Date(s.created_at).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Platform Alerts / Recent Activity */}
                <div className="flex flex-col gap-4">
                    <div className="glass-card-static">
                        <h3 className="heading-sm" style={{ marginBottom: '1.5rem' }}>Platform Activity</h3>
                        <div className="flex flex-col gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex gap-3 items-start">
                                    <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>M</div>
                                    <div>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                            <strong>Maya S.</strong> completed <strong>Doctor Simulation</strong>
                                        </p>
                                        <span className="text-muted" style={{ fontSize: '0.7rem' }}>2 minutes ago</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card-static" style={{ border: '1px dashed var(--accent-primary)' }}>
                        <h4 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>AI Insights</h4>
                        <p className="text-muted" style={{ fontSize: '0.85rem' }}>
                            Student engagement in "AI Basics" has increased by 24% this week. Consider adding more intermediate modules.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

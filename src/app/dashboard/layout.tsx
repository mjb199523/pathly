'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/Sidebar';
import { FiMenu, FiBell, FiSearch } from 'react-icons/fi';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="page-wrapper flex items-center justify-center">
                <div className="loading-spinner" style={{ width: '40px', height: '40px' }}></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="page-wrapper">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <main className="main-content">
                {/* Header/Topbar */}
                <header className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                    <div className="flex items-center gap-3">
                        <button className="btn-icon mobile-menu-toggle" onClick={() => setIsSidebarOpen(true)}>
                            <FiMenu />
                        </button>
                        <div>
                            <h2 className="heading-sm">Welcome back, {user.name} 👋</h2>
                            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Let's build your future today.</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="form-group" style={{ display: 'none', position: 'relative' }}>
                            {/* Could add a search bar here for desktop */}
                        </div>
                        <button className="btn-icon">
                            <FiBell />
                        </button>
                        <div className="flex items-center gap-3 glass-card" style={{ padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)' }}>
                            <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                                {user.name[0]}
                            </div>
                            <div style={{ display: 'none' }} className="md-block">
                                <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{user.name}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Level {user.level}</div>
                            </div>
                        </div>
                    </div>
                </header>

                {children}
            </main>
        </div>
    );
}

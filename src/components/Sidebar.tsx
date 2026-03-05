'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
    FiHome,
    FiTarget,
    FiCpu,
    FiBarChart2,
    FiBookOpen,
    FiUser,
    FiSettings,
    FiLogOut,
    FiX
} from 'react-icons/fi';

type SidebarProps = {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
};

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
    const pathname = usePathname();
    const { signOut } = useAuth();

    const menuItems = [
        { title: 'Dashboard', icon: <FiHome />, path: '/dashboard' },
        { title: 'Career Simulation', icon: <FiTarget />, path: '/dashboard/simulations' },
        { title: 'AI Tutor', icon: <FiCpu />, path: '/dashboard/tutor' },
        { title: 'Skill Assessment', icon: <FiBarChart2 />, path: '/dashboard/skills' },
        { title: 'Future Skills Lab', icon: <FiBookOpen />, path: '/dashboard/lab' },
        { title: 'My Profile', icon: <FiUser />, path: '/dashboard/profile' },
    ];

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)}></div>
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                    <Link href="/" className="sidebar-brand">
                        <div className="brand-icon">P</div>
                        <span>Pathly</span>
                    </Link>
                    <button className="mobile-menu-toggle" style={{ display: isOpen ? 'flex' : 'none' }} onClick={() => setIsOpen(false)}>
                        <FiX />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`sidebar-link ${pathname === item.path ? 'active' : ''}`}
                            onClick={() => setIsOpen(false)}
                        >
                            <span className="link-icon">{item.icon}</span>
                            {item.title}
                        </Link>
                    ))}
                </nav>

                <div className="divider" style={{ margin: '1rem 0' }}></div>

                <div className="sidebar-footer">
                    <Link
                        href="/dashboard/settings"
                        className={`sidebar-link ${pathname === '/dashboard/settings' ? 'active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <span className="link-icon"><FiSettings /></span>
                        Settings
                    </Link>
                    <button
                        onClick={() => signOut()}
                        className="sidebar-link"
                        style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                        <span className="link-icon"><FiLogOut /></span>
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}

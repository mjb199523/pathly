'use client';
import Link from 'next/link';
import { futureSkillModules } from '@/data/futureSkills';
import { FiClock, FiBook, FiArrowRight } from 'react-icons/fi';

export default function LabListPage() {
    return (
        <div className="animate-fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="heading-md">Future Skills Lab</h1>
                <p className="text-secondary">Master the skills of tomorrow through structured interactive modules.</p>
            </div>

            <div className="grid grid-3">
                {futureSkillModules.map((module) => (
                    <div key={module.id} className="glass-card flex flex-col">
                        <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
                            <div className="stat-icon" style={{ background: `${module.color}15`, color: module.color, fontSize: '1.5rem', width: '60px', height: '60px' }}>
                                {module.icon}
                            </div>
                            <span className={`badge ${module.difficulty === 'Advanced' ? 'badge-danger' : module.difficulty === 'Intermediate' ? 'badge-warning' : 'badge-primary'}`}>
                                {module.difficulty}
                            </span>
                        </div>

                        <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{module.title}</h3>
                        <p className="text-muted" style={{ fontSize: '0.9rem', flex: 1 }}>{module.description}</p>

                        <div className="divider" style={{ margin: '1.5rem 0' }}></div>

                        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                            <div className="flex items-center gap-2 text-secondary">
                                <FiClock /> {module.duration}
                            </div>
                            <div className="flex items-center gap-2 text-secondary">
                                <FiBook /> {module.lessons.length} Lessons
                            </div>
                        </div>

                        <Link href={`/dashboard/lab/${module.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                            Enter Lab <FiArrowRight />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

'use client';
import Link from 'next/link';
import { careerSimulations } from '@/data/simulations';
import { FiClock, FiActivity, FiArrowRight } from 'react-icons/fi';

export default function SimulationsListPage() {
    return (
        <div className="animate-fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="heading-md">Career Simulations</h1>
                <p className="text-secondary">Explore professional roles by solving real-life challenges.</p>
            </div>

            <div className="grid grid-3">
                {careerSimulations.map((sim) => (
                    <div key={sim.id} className="glass-card flex flex-col">
                        <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
                            <div className="stat-icon" style={{ background: `${sim.color}15`, color: sim.color, fontSize: '1.5rem', width: '60px', height: '60px' }}>
                                {sim.icon}
                            </div>
                            <span className={`badge ${sim.difficulty === 'Hard' ? 'badge-danger' : sim.difficulty === 'Medium' ? 'badge-warning' : 'badge-primary'}`}>
                                {sim.difficulty}
                            </span>
                        </div>

                        <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{sim.career}</h3>
                        <p className="text-muted" style={{ fontSize: '0.9rem', flex: 1 }}>{sim.description}</p>

                        <div className="divider" style={{ margin: '1.5rem 0' }}></div>

                        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                            <div className="flex items-center gap-2 text-secondary">
                                <FiClock /> {sim.duration}
                            </div>
                            <div className="flex items-center gap-2 text-secondary">
                                <FiActivity /> 3 Stages
                            </div>
                        </div>

                        <Link href={`/dashboard/simulations/${sim.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                            Start Simulation <FiArrowRight />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

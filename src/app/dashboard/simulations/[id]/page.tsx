'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { careerSimulations, SimulationStep } from '@/data/simulations';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { FiCheckCircle, FiAlertCircle, FiAward, FiArrowRight, FiRotateCcw } from 'react-icons/fi';

export default function SimulationGamePage() {
    const params = useParams();
    const router = useRouter();
    const { user, updateProfile } = useAuth();

    const simulation = careerSimulations.find(s => s.id === params.id);

    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [scores, setScores] = useState({
        problem_solving: 0,
        decision_making: 0,
        empathy: 0,
        logic: 0
    });
    const [isFinished, setIsFinished] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!simulation) {
        return (
            <div className="flex flex-col items-center justify-center p-10">
                <h2 className="heading-md">Simulation not found</h2>
                <button onClick={() => router.push('/dashboard/simulations')} className="btn btn-primary mt-4">
                    Back to List
                </button>
            </div>
        );
    }

    const currentStep = simulation.steps[currentStepIndex];

    const handleOptionSelect = (optionId: string) => {
        if (showFeedback) return;
        setSelectedOption(optionId);
    };

    const handleNext = async () => {
        if (!selectedOption) return;

        const option = currentStep.options.find(o => o.id === selectedOption);
        if (!option) return;

        // Add scores
        setScores(prev => ({
            problem_solving: prev.problem_solving + option.scores.problem_solving,
            decision_making: prev.decision_making + option.scores.decision_making,
            empathy: prev.empathy + option.scores.empathy,
            logic: prev.logic + option.scores.logic
        }));

        if (!showFeedback) {
            setShowFeedback(true);
        } else {
            // Go to next step or finish
            if (currentStepIndex < simulation.steps.length - 1) {
                setCurrentStepIndex(prev => prev + 1);
                setSelectedOption(null);
                setShowFeedback(false);
            } else {
                await finishSimulation();
            }
        }
    };

    const finishSimulation = async () => {
        setLoading(true);
        const totalPossiblePerCategory = simulation.steps.length * 10;

        // Normalize scores to 0-100
        const finalResults = {
            user_id: user?.id,
            career: simulation.career,
            problem_solving: Math.round((scores.problem_solving / totalPossiblePerCategory) * 100),
            decision_making: Math.round((scores.decision_making / totalPossiblePerCategory) * 100),
            empathy: Math.round((scores.empathy / totalPossiblePerCategory) * 100),
            logic_score: Math.round((scores.logic / totalPossiblePerCategory) * 100),
            total_score: Math.round(((scores.problem_solving + scores.decision_making + scores.empathy + scores.logic) / (totalPossiblePerCategory * 4)) * 100)
        };

        try {
            // Save result to Supabase
            const { error } = await supabase.from('simulation_results').insert(finalResults);

            // Update user XP
            if (user) {
                const xpGained = finalResults.total_score * 5;
                const newXp = (user.xp_points || 0) + xpGained;
                const newLevel = Math.floor(newXp / 1000) + 1;

                await updateProfile({
                    xp_points: newXp,
                    level: newLevel,
                    badges: [...(user.badges || []), `${simulation.id}_complete`]
                });
            }

            setIsFinished(true);
        } catch (err) {
            console.error('Error saving simulation:', err);
            // Fallback to local finished state even if DB fails
            setIsFinished(true);
        } finally {
            setLoading(false);
        }
    };

    if (isFinished) {
        const totalPossiblePerCategory = simulation.steps.length * 10;
        const stats = [
            { label: 'Problem Solving', value: Math.round((scores.problem_solving / totalPossiblePerCategory) * 100), color: 'var(--accent-primary)' },
            { label: 'Decision Making', value: Math.round((scores.decision_making / totalPossiblePerCategory) * 100), color: 'var(--accent-secondary)' },
            { label: 'Empathy', value: Math.round((scores.empathy / totalPossiblePerCategory) * 100), color: 'var(--accent-pink)' },
            { label: 'Logic', value: Math.round((scores.logic / totalPossiblePerCategory) * 100), color: 'var(--accent-success)' },
        ];

        return (
            <div className="flex flex-col items-center animate-fade-in">
                <div className="glass-card-static text-center" style={{ maxWidth: '700px', width: '100%', padding: '3rem' }}>
                    <div className="stat-icon" style={{ background: 'var(--gradient-success)', color: 'white', margin: '0 auto 1.5rem', width: '80px', height: '80px', fontSize: '2.5rem' }}>
                        <FiAward />
                    </div>
                    <h1 className="heading-md">Simulation Complete!</h1>
                    <p className="text-secondary" style={{ marginTop: '0.5rem' }}>You've successfully completed the {simulation.career} simulation.</p>

                    <div className="divider" style={{ margin: '2rem 0' }}></div>

                    <h3 className="heading-sm" style={{ marginBottom: '1.5rem' }}>Performance Report</h3>
                    <div className="grid grid-2" style={{ gap: '2rem' }}>
                        {stats.map(stat => (
                            <div key={stat.label} className="progress-group">
                                <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                    <span>{stat.label}</span>
                                    <span style={{ color: stat.color, fontWeight: '700' }}>{stat.value}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: `${stat.value}%`, background: stat.color }}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="divider" style={{ margin: '2rem 0' }}></div>

                    <div className="flex gap-4">
                        <button onClick={() => router.push('/dashboard')} className="btn btn-primary lg" style={{ flex: 1 }}>
                            Back to Dashboard
                        </button>
                        <button onClick={() => window.location.reload()} className="btn btn-secondary lg" style={{ flex: 1 }}>
                            <FiRotateCcw /> Retry
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const selectedOptionData = currentStep.options.find(o => o.id === selectedOption);

    return (
        <div className="flex flex-col gap-6 animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
            {/* Simulation Header */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="stat-icon" style={{ background: `${simulation.color}15`, color: simulation.color, width: '40px', height: '40px' }}>
                        {simulation.icon}
                    </div>
                    <h2 className="heading-sm">{simulation.career} Simulation</h2>
                </div>
                <div className="badge badge-primary">
                    Step {currentStepIndex + 1} of {simulation.steps.length}
                </div>
            </div>

            <div className="progress-bar" style={{ height: '4px' }}>
                <div className="progress-fill" style={{ width: `${((currentStepIndex + 1) / simulation.steps.length) * 100}%` }}></div>
            </div>

            {/* Scenario Card */}
            <div className="glass-card-static" style={{ padding: '2.5rem' }}>
                <h3 className="heading-sm" style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    {currentStep.scenario}
                </h3>

                <div className="flex flex-col gap-3">
                    {currentStep.options.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => handleOptionSelect(option.id)}
                            disabled={showFeedback}
                            className={`glass-card text-left transition-all ${selectedOption === option.id ? 'active-option' : ''}`}
                            style={{
                                padding: '1.25rem',
                                borderColor: selectedOption === option.id ? 'var(--accent-primary)' : 'var(--border-glass)',
                                background: selectedOption === option.id ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-card)',
                                opacity: showFeedback && selectedOption !== option.id ? 0.6 : 1
                            }}
                        >
                            <div className="flex gap-4 items-center">
                                <div className="avatar" style={{
                                    width: '32px',
                                    height: '32px',
                                    fontSize: '0.9rem',
                                    background: selectedOption === option.id ? 'var(--accent-primary)' : 'var(--bg-glass)'
                                }}>
                                    {option.id.toUpperCase()}
                                </div>
                                <span style={{ fontSize: '1rem', fontWeight: '500' }}>{option.text}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Feedback Overlay/Area */}
            {showFeedback && selectedOptionData && (
                <div className={`glass-card animate-slide-up ${selectedOptionData.scores.problem_solving > 7 ? 'border-success' : 'border-warning'}`}
                    style={{
                        padding: '2rem',
                        borderLeft: `4px solid ${selectedOptionData.scores.problem_solving > 7 ? 'var(--accent-success)' : 'var(--accent-warning)'}`
                    }}>
                    <div className="flex items-start gap-3">
                        {selectedOptionData.scores.problem_solving > 7 ?
                            <FiCheckCircle style={{ color: 'var(--accent-success)', fontSize: '1.5rem', marginTop: '0.2rem' }} /> :
                            <FiAlertCircle style={{ color: 'var(--accent-warning)', fontSize: '1.5rem', marginTop: '0.2rem' }} />
                        }
                        <div>
                            <h4 className="heading-sm" style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>AI Feedback</h4>
                            <p className="text-secondary" style={{ lineHeight: '1.6' }}>{selectedOptionData.feedback}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <div className="flex justify-end">
                <button
                    onClick={handleNext}
                    disabled={!selectedOption || loading}
                    className="btn btn-primary btn-lg"
                    style={{ padding: '1rem 3rem' }}
                >
                    {loading ? <div className="loading-spinner"></div> : (showFeedback ? (currentStepIndex === simulation.steps.length - 1 ? 'Finish Simulation' : 'Next Stage') : 'Submit Decision')}
                    {!loading && <FiArrowRight style={{ marginLeft: '0.5rem' }} />}
                </button>
            </div>

            <style jsx>{`
        .active-option {
          box-shadow: 0 0 20px rgba(99, 102, 241, 0.2);
          transform: translateX(10px);
        }
        .border-success { border-color: rgba(16, 185, 129, 0.3) !important; }
        .border-warning { border-color: rgba(245, 158, 11, 0.3) !important; }
      `}</style>
        </div>
    );
}

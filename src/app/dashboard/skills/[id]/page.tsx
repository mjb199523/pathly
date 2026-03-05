'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { skillCategories, getCareerSuggestions } from '@/data/skills';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { FiCheckCircle, FiArrowRight, FiRotateCcw, FiAward, FiStar } from 'react-icons/fi';

export default function SkillTestPage() {
    const params = useParams();
    const router = useRouter();
    const { user, updateProfile } = useAuth();

    const category = skillCategories.find(c => c.id === params.id);

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [isFinished, setIsFinished] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!category) {
        return (
            <div className="flex flex-col items-center justify-center p-10">
                <h2 className="heading-md">Assessment not found</h2>
                <button onClick={() => router.push('/dashboard/skills')} className="btn btn-primary mt-4">
                    Back to List
                </button>
            </div>
        );
    }

    const currentQuestion = category.questions[currentQuestionIndex];

    const handleOptionSelect = (optionId: string) => {
        setSelectedOption(optionId);
    };

    const handleNext = async () => {
        if (!selectedOption) return;

        const option = currentQuestion.options.find(o => o.id === selectedOption);
        if (!option) return;

        // Save answer
        const newAnswers = { ...answers, [currentQuestion.id]: option.score };
        setAnswers(newAnswers);

        if (currentQuestionIndex < category.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
        } else {
            await finishAssessment(newAnswers);
        }
    };

    const finishAssessment = async (finalAnswers: Record<number, number>) => {
        setLoading(true);
        const totalScore = Object.values(finalAnswers).reduce((sum, score) => sum + score, 0);
        const normalizedScore = (totalScore / (category.questions.length * 10)) * 100;

        try {
            // Create full scores object for suggestion engine (using defaults for others if not taken)
            const allScores: Record<string, number> = { [category.id]: normalizedScore };
            const suggestedCareers = getCareerSuggestions(allScores);

            // Save result to Supabase
            const { error } = await supabase.from('skill_results').insert({
                user_id: user?.id,
                category: category.name,
                score: normalizedScore,
                strengths: normalizedScore > 70 ? ['Strong logical foundation', 'Pattern recognition'] : ['Potential for growth'],
                weaknesses: normalizedScore < 50 ? ['Complex reasoning', 'Speed'] : ['None identified'],
                suggested_careers: suggestedCareers
            });

            // Update user XP
            if (user) {
                const xpGained = 200; // Flat XP for completing a test
                const newXp = (user.xp_points || 0) + xpGained;
                const newLevel = Math.floor(newXp / 1000) + 1;

                await updateProfile({
                    xp_points: newXp,
                    level: newLevel,
                    badges: [...(user.badges || []), `${category.id}_complete`]
                });
            }

            setIsFinished(true);
        } catch (err) {
            console.error('Error saving skill result:', err);
            setIsFinished(true);
        } finally {
            setLoading(false);
        }
    };

    if (isFinished) {
        const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
        const normalizedScore = Math.round((totalScore / (category.questions.length * 10)) * 100);

        return (
            <div className="flex flex-col items-center animate-fade-in">
                <div className="glass-card-static text-center" style={{ maxWidth: '700px', width: '100%', padding: '3rem' }}>
                    <div className="stat-icon" style={{ background: 'var(--gradient-primary)', color: 'white', margin: '0 auto 1.5rem', width: '100px', height: '100px', fontSize: '3rem' }}>
                        <FiAward />
                    </div>
                    <h1 className="heading-md">Assessment Complete!</h1>
                    <p className="text-secondary" style={{ marginTop: '0.5rem' }}>Your {category.name} score has been recorded.</p>

                    <div className="divider" style={{ margin: '2rem 0' }}></div>

                    <div className="flex justify-center" style={{ marginBottom: '2.5rem' }}>
                        <div className="flex flex-col items-center">
                            <div className="score-circle" style={{
                                width: '120px',
                                height: '120px',
                                fontSize: '2.5rem',
                                borderColor: normalizedScore > 70 ? 'var(--accent-success)' : 'var(--accent-primary)',
                                color: normalizedScore > 70 ? 'var(--accent-success)' : 'var(--accent-primary)'
                            }}>
                                {normalizedScore}%
                            </div>
                            <span className="text-secondary" style={{ marginTop: '1rem', fontWeight: '600' }}>Overall Proficiency</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 text-left" style={{ marginBottom: '2.5rem' }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Initial Insights:</h4>
                        <div className="glass-card" style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.05)' }}>
                            <div className="flex gap-2 items-center text-success">
                                <FiCheckCircle /> <span>{normalizedScore > 70 ? 'Exceptional analytical capability detected.' : 'Solid foundational skills established.'}</span>
                            </div>
                        </div>
                        <div className="glass-card" style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.05)' }}>
                            <div className="flex gap-2 items-center text-accent">
                                <FiStar /> <span>Recommended Career Path: {getCareerSuggestions({ [category.id]: normalizedScore })[0]}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button onClick={() => router.push('/dashboard/skills')} className="btn btn-primary lg" style={{ flex: 1 }}>
                            Other Assessments
                        </button>
                        <button onClick={() => router.push('/dashboard')} className="btn btn-secondary lg" style={{ flex: 1 }}>
                            Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="stat-icon" style={{ background: `${category.color}15`, color: category.color, width: '40px', height: '40px' }}>
                        {category.icon}
                    </div>
                    <h2 className="heading-sm">{category.name} Test</h2>
                </div>
                <div className="badge badge-primary">
                    Question {currentQuestionIndex + 1} / {category.questions.length}
                </div>
            </div>

            <div className="progress-bar" style={{ height: '4px' }}>
                <div className="progress-fill" style={{ width: `${((currentQuestionIndex + 1) / category.questions.length) * 100}%` }}></div>
            </div>

            <div className="glass-card-static" style={{ padding: '2.5rem' }}>
                <h3 className="heading-sm" style={{ marginBottom: '2rem', lineHeight: '1.4' }}>
                    {currentQuestion.question}
                </h3>

                <div className="flex flex-col gap-3">
                    {currentQuestion.options.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => handleOptionSelect(option.id)}
                            className={`glass-card text-left transition-all`}
                            style={{
                                padding: '1.25rem',
                                borderColor: selectedOption === option.id ? 'var(--accent-primary)' : 'var(--border-glass)',
                                background: selectedOption === option.id ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-card)',
                                transform: selectedOption === option.id ? 'translateX(10px)' : 'none'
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

            <div className="flex justify-end">
                <button
                    onClick={handleNext}
                    disabled={!selectedOption || loading}
                    className="btn btn-primary btn-lg"
                    style={{ padding: '1rem 3rem' }}
                >
                    {loading ? <div className="loading-spinner"></div> : (currentQuestionIndex === category.questions.length - 1 ? 'Finish Test' : 'Next Question')}
                    {!loading && <FiArrowRight style={{ marginLeft: '0.5rem' }} />}
                </button>
            </div>
        </div>
    );
}

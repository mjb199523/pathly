'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { futureSkillModules } from '@/data/futureSkills';
import { useAuth } from '@/context/AuthContext';
import { FiBookOpen, FiCheckCircle, FiArrowRight, FiArrowLeft, FiAward, FiZap } from 'react-icons/fi';

export default function LabModulePage() {
    const params = useParams();
    const router = useRouter();
    const { user, updateProfile } = useAuth();

    const module = futureSkillModules.find(m => m.id === params.id);

    const [currentStep, setCurrentStep] = useState<'lessons' | 'challenge' | 'complete'>('lessons');
    const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);

    if (!module) {
        return (
            <div className="flex flex-col items-center justify-center p-10">
                <h2 className="heading-md">Module not found</h2>
                <button onClick={() => router.push('/dashboard/lab')} className="btn btn-primary mt-4">
                    Back to Lab
                </button>
            </div>
        );
    }

    const handleNextLesson = () => {
        if (currentLessonIndex < module.lessons.length - 1) {
            setCurrentLessonIndex(prev => prev + 1);
        } else {
            setCurrentStep('challenge');
        }
    };

    const handlePrevLesson = () => {
        if (currentLessonIndex > 0) {
            setCurrentLessonIndex(prev => prev - 1);
        }
    };

    const handleChallengeSubmit = async () => {
        if (!selectedOption) return;

        const option = module.challenge.options.find(o => o.id === selectedOption);
        if (!option) return;

        setIsCorrect(option.correct);
        setShowExplanation(true);

        if (option.correct && user) {
            // Award XP
            const xpGained = 150;
            const newXp = (user.xp_points || 0) + xpGained;
            const newLevel = Math.floor(newXp / 1000) + 1;

            await updateProfile({
                xp_points: newXp,
                level: newLevel,
                badges: [...(user.badges || []), `${module.id}_master`]
            });
        }
    };

    const handleFinish = () => {
        router.push('/dashboard/lab');
    };

    if (currentStep === 'complete') {
        return (
            <div className="flex flex-col items-center animate-fade-in">
                <div className="glass-card-static text-center" style={{ maxWidth: '600px', width: '100%', padding: '3rem' }}>
                    <div className="stat-icon" style={{ background: 'var(--gradient-secondary)', color: 'white', margin: '0 auto 1.5rem', width: '80px', height: '80px', fontSize: '2.5rem' }}>
                        <FiAward />
                    </div>
                    <h1 className="heading-md">Module Mastered!</h1>
                    <p className="text-secondary" style={{ marginTop: '0.5rem' }}>You've successfully completed the {module.title} module.</p>
                    <div className="badge badge-success" style={{ marginTop: '1.5rem', padding: '0.5rem 1rem' }}>+150 XP Earned</div>
                    <button onClick={handleFinish} className="btn btn-primary lg" style={{ width: '100%', marginTop: '2.5rem' }}>
                        Browse More Skills
                    </button>
                </div>
            </div>
        );
    }

    const currentLesson = module.lessons[currentLessonIndex];
    const selectedOptionData = module.challenge.options.find(o => o.id === selectedOption);

    return (
        <div className="flex flex-col gap-6 animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {/* Header */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="stat-icon" style={{ background: `${module.color}15`, color: module.color, width: '40px', height: '40px' }}>
                        {module.icon}
                    </div>
                    <h2 className="heading-sm">{module.title}</h2>
                </div>
                <div className="badge badge-primary">
                    {currentStep === 'lessons' ? `Lesson ${currentLessonIndex + 1} of ${module.lessons.length}` : 'Mini Challenge'}
                </div>
            </div>

            <div className="progress-bar" style={{ height: '4px' }}>
                <div className="progress-fill" style={{
                    width: currentStep === 'lessons'
                        ? `${((currentLessonIndex + 1) / (module.lessons.length + 1)) * 100}%`
                        : '90%'
                }}></div>
            </div>

            {currentStep === 'lessons' ? (
                <div className="glass-card-static animate-slide-up" style={{ padding: '3rem' }}>
                    <h3 className="heading-md" style={{ marginBottom: '1.5rem' }}>{currentLesson.title}</h3>

                    <div className="text-secondary" style={{ lineHeight: '1.8', fontSize: '1.05rem', whiteSpace: 'pre-wrap', marginBottom: '2.5rem' }}>
                        {currentLesson.content}
                    </div>

                    <div className="glass-card" style={{ background: 'rgba(99, 102, 241, 0.05)', borderStyle: 'dashed', padding: '1.5rem' }}>
                        <h4 style={{ fontWeight: '700', marginBottom: '1rem', color: 'var(--accent-primary)' }}>Key Takeaways:</h4>
                        <ul className="flex flex-col gap-3">
                            {currentLesson.keyPoints.map((point, i) => (
                                <li key={i} className="flex gap-2 items-start">
                                    <FiCheckCircle style={{ color: 'var(--accent-success)', marginTop: '0.3rem', flexShrink: 0 }} />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex justify-between mt-10">
                        <button
                            onClick={handlePrevLesson}
                            disabled={currentLessonIndex === 0}
                            className="btn btn-secondary"
                        >
                            <FiArrowLeft /> Previous
                        </button>
                        <button
                            onClick={handleNextLesson}
                            className="btn btn-primary"
                        >
                            {currentLessonIndex === module.lessons.length - 1 ? 'Start Challenge' : 'Next Lesson'} <FiArrowRight />
                        </button>
                    </div>
                </div>
            ) : (
                <div className="glass-card-static animate-slide-up" style={{ padding: '3rem' }}>
                    <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
                        <FiZap style={{ color: 'var(--accent-warning)', fontSize: '1.5rem' }} />
                        <h3 className="heading-sm">Mini Challenge</h3>
                    </div>
                    <h2 className="heading-md" style={{ marginBottom: '2rem' }}>{module.challenge.question}</h2>

                    <div className="grid grid-2 gap-4">
                        {module.challenge.options.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => !showExplanation && setSelectedOption(option.id)}
                                disabled={showExplanation}
                                className={`glass-card text-left p-6 transition-all ${selectedOption === option.id ? 'active-challenge-option' : ''}`}
                                style={{
                                    borderColor: selectedOption === option.id
                                        ? (showExplanation ? (option.correct ? 'var(--accent-success)' : 'var(--accent-danger)') : 'var(--accent-primary)')
                                        : 'var(--border-glass)',
                                    background: selectedOption === option.id
                                        ? (showExplanation ? (option.correct ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)') : 'rgba(99, 102, 241, 0.1)')
                                        : 'var(--bg-card)',
                                }}
                            >
                                <span style={{ fontSize: '1.05rem', fontWeight: '500' }}>{option.text}</span>
                            </button>
                        ))}
                    </div>

                    {showExplanation && selectedOptionData && (
                        <div className={`glass-card mt-6 animate-slide-up`}
                            style={{
                                background: isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
                                borderColor: isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'
                            }}>
                            <h4 style={{ fontWeight: '700', marginBottom: '0.5rem', color: isCorrect ? 'var(--accent-success)' : 'var(--accent-danger)' }}>
                                {isCorrect ? 'Correct!' : 'Not quite right...'}
                            </h4>
                            <p className="text-secondary">{selectedOptionData.explanation}</p>
                        </div>
                    )}

                    <div className="flex justify-end mt-10">
                        {!showExplanation ? (
                            <button
                                onClick={handleChallengeSubmit}
                                disabled={!selectedOption}
                                className="btn btn-primary btn-lg"
                            >
                                Submit Answer
                            </button>
                        ) : (
                            <button
                                onClick={() => isCorrect ? setCurrentStep('complete') : setShowExplanation(false)}
                                className={`btn btn-lg ${isCorrect ? 'btn-primary' : 'btn-secondary'}`}
                            >
                                {isCorrect ? 'Complete Module' : 'Try Again'} <FiArrowRight />
                            </button>
                        )}
                    </div>
                </div>
            )}

            <style jsx>{`
        .active-challenge-option {
          transform: translateY(-5px);
          box-shadow: var(--shadow-glow);
        }
      `}</style>
        </div>
    );
}

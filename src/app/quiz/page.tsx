'use client';

import Navbar from '@/components/Navbar';
import { quizQuestions } from '@/lib/data/quizzes';
import { useState } from 'react';
import { addXP, recordQuizScore, addBadge } from '@/lib/progress';

export default function QuizPage() {
    const [activeStage, setActiveStage] = useState(1);
    const [currentQ, setCurrentQ] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState('');
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [quizComplete, setQuizComplete] = useState(false);
    const [fillAnswer, setFillAnswer] = useState('');

    const stageQuestions = quizQuestions.filter((q) => q.stage === activeStage);
    const question = stageQuestions[currentQ];

    const handleStageChange = (stage: number) => {
        setActiveStage(stage);
        setCurrentQ(0);
        setSelectedAnswer('');
        setShowResult(false);
        setScore(0);
        setQuizComplete(false);
        setFillAnswer('');
    };

    const handleAnswer = () => {
        setShowResult(true);
        const answer = question.type === 'fill-blank' ? fillAnswer : selectedAnswer;
        if (answer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()) {
            setScore((s) => s + 1);
            addXP(20);
        }
    };

    const handleNext = () => {
        if (currentQ < stageQuestions.length - 1) {
            setCurrentQ((q) => q + 1);
            setSelectedAnswer('');
            setShowResult(false);
            setFillAnswer('');
        } else {
            setQuizComplete(true);
            const finalScore = score + (selectedAnswer.toLowerCase() === question?.correctAnswer.toLowerCase() ? 1 : 0);
            recordQuizScore(activeStage, finalScore);
            if (finalScore === stageQuestions.length) {
                addBadge(`Stage ${activeStage} Master`);
            }
        }
    };

    const stageNames = [
        { num: 1, label: 'Letters', icon: '✍️' },
        { num: 2, label: 'Words', icon: '📝' },
        { num: 3, label: 'Sentences', icon: '📖' },
        { num: 4, label: 'Islamic', icon: '🕌' },
    ];

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Quiz &amp; Practice</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">اختبار ومراجعة</div>
                    <p className="text-sm sm:text-base opacity-75">अभ्यास और परीक्षा — Test your knowledge and earn XP</p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 py-8">
                {/* Stage selector */}
                <div className="flex flex-wrap gap-2 mb-8 justify-center">
                    {stageNames.map((s) => (
                        <button
                            key={s.num}
                            onClick={() => handleStageChange(s.num)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer flex items-center gap-2
                ${activeStage === s.num
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {s.icon} Stage {s.num}: {s.label}
                        </button>
                    ))}
                </div>

                {quizComplete ? (
                    /* Quiz complete screen */
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center animate-fade-in">
                        <div className="text-6xl mb-4">
                            {score === stageQuestions.length ? '🏆' : score >= stageQuestions.length / 2 ? '⭐' : '📚'}
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
                        <p className="text-lg text-gray-600 mb-4">
                            You scored {score} out of {stageQuestions.length}
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                            <div
                                className="bg-[var(--color-primary)] h-4 rounded-full transition-all"
                                style={{ width: `${(score / stageQuestions.length) * 100}%` }}
                            />
                        </div>
                        {score === stageQuestions.length && (
                            <div className="bg-[var(--color-gold-light)] rounded-lg p-4 mb-4">
                                <p className="text-[var(--color-gold)] font-semibold">🎖️ Badge Earned: Stage {activeStage} Master!</p>
                            </div>
                        )}
                        <button
                            onClick={() => handleStageChange(activeStage)}
                            className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-full font-medium hover:bg-[var(--color-primary-dark)] transition-colors cursor-pointer"
                        >
                            Try Again
                        </button>
                    </div>
                ) : question ? (
                    /* Question card */
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-fade-in">
                        {/* Progress bar */}
                        <div className="h-2 bg-gray-100">
                            <div
                                className="h-2 bg-[var(--color-primary)] transition-all"
                                style={{ width: `${((currentQ + 1) / stageQuestions.length) * 100}%` }}
                            />
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm text-gray-500">
                                    Question {currentQ + 1} of {stageQuestions.length}
                                </span>
                                <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                                    Score: {score}
                                </span>
                            </div>

                            <h2 className="text-lg font-semibold mb-2">{question.question}</h2>
                            {question.questionHindi && (
                                <p className="text-sm text-orange-700 mb-4">{question.questionHindi}</p>
                            )}

                            {/* MCQ / Match options */}
                            {(question.type === 'mcq' || question.type === 'match') && question.options && (
                                <div className="space-y-2 mb-6">
                                    {question.options.map((option) => {
                                        const isCorrect = option.toLowerCase() === question.correctAnswer.toLowerCase();
                                        const isSelected = selectedAnswer === option;
                                        let optionClass = 'bg-gray-50 hover:bg-gray-100 border-gray-200';
                                        if (showResult) {
                                            if (isCorrect) optionClass = 'bg-green-100 border-green-500 text-green-800';
                                            else if (isSelected) optionClass = 'bg-red-100 border-red-500 text-red-800';
                                        } else if (isSelected) {
                                            optionClass = 'bg-blue-100 border-blue-500 text-blue-800';
                                        }

                                        return (
                                            <button
                                                key={option}
                                                onClick={() => !showResult && setSelectedAnswer(option)}
                                                disabled={showResult}
                                                className={`w-full text-left p-4 rounded-xl border-2 transition-colors cursor-pointer ${optionClass}`}
                                            >
                                                {option}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Fill in blank */}
                            {question.type === 'fill-blank' && (
                                <div className="mb-6">
                                    <input
                                        type="text"
                                        value={fillAnswer}
                                        onChange={(e) => setFillAnswer(e.target.value)}
                                        disabled={showResult}
                                        placeholder="Type your answer..."
                                        className={`w-full p-4 rounded-xl border-2 text-lg transition-colors
                      ${showResult
                                                ? fillAnswer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()
                                                    ? 'border-green-500 bg-green-50'
                                                    : 'border-red-500 bg-red-50'
                                                : 'border-gray-200 focus:border-blue-500 focus:outline-none'
                                            }`}
                                    />
                                </div>
                            )}

                            {/* Result explanation */}
                            {showResult && (
                                <div className={`rounded-xl p-4 mb-4 animate-fade-in ${(question.type === 'fill-blank' ? fillAnswer : selectedAnswer).toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()
                                    ? 'bg-green-50 border border-green-200'
                                    : 'bg-red-50 border border-red-200'
                                    }`}>
                                    <p className="font-medium mb-1">
                                        {(question.type === 'fill-blank' ? fillAnswer : selectedAnswer).toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()
                                            ? '✅ Correct! +20 XP'
                                            : `❌ The correct answer is: ${question.correctAnswer}`
                                        }
                                    </p>
                                    <p className="text-sm text-gray-700">{question.explanation}</p>
                                    {question.explanationHindi && (
                                        <p className="text-sm text-orange-700 mt-1">{question.explanationHindi}</p>
                                    )}
                                </div>
                            )}

                            {/* Action buttons */}
                            <div className="flex justify-end gap-3">
                                {!showResult ? (
                                    <button
                                        onClick={handleAnswer}
                                        disabled={!selectedAnswer && !fillAnswer}
                                        className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-full font-medium disabled:opacity-50 hover:bg-[var(--color-primary-dark)] transition-colors cursor-pointer"
                                    >
                                        Check Answer
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleNext}
                                        className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[var(--color-primary-dark)] transition-colors cursor-pointer"
                                    >
                                        {currentQ < stageQuestions.length - 1 ? 'Next Question →' : 'See Results'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center">
                        <p className="text-gray-500">No questions available for this stage yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

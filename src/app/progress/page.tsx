'use client';

import Navbar from '@/components/Navbar';
import { useEffect, useState } from 'react';
import { getProgress, resetProgress } from '@/lib/progress';
import { UserProgress } from '@/lib/types';

const levelTitles: Record<number, string> = {
    1: 'Beginner | مبتدئ | शुरुआती',
    2: 'Learner | متعلم | सीखने वाला',
    3: 'Explorer | مستكشف | खोजकर्ता',
    4: 'Achiever | منجز | उपलब्धि',
    5: 'Scholar | عالم | विद्वान',
};

export default function ProgressPage() {
    const [progress, setProgress] = useState<UserProgress | null>(null);

    useEffect(() => {
        setProgress(getProgress());
    }, []);

    const handleReset = () => {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            const reset = resetProgress();
            setProgress(reset);
        }
    };

    if (!progress) {
        return (
            <div className="min-h-screen bg-[var(--color-bg)]">
                <Navbar />
                <div className="flex items-center justify-center h-64">
                    <p className="text-gray-500">Loading...</p>
                </div>
            </div>
        );
    }

    const xpToNext = 100 - (progress.xp % 100);
    const xpProgress = (progress.xp % 100) / 100;
    const title = levelTitles[Math.min(progress.level, 5)] || levelTitles[5];

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Your Progress</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">تقدمك</div>
                    <p className="text-sm sm:text-base opacity-75">आपकी प्रगति — Track your Arabic learning journey</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Level card */}
                <div className="bg-white rounded-2xl shadow-md p-8 mb-6 text-center">
                    <div className="text-6xl mb-3">
                        {progress.level >= 5 ? '🏆' : progress.level >= 3 ? '⭐' : '🌱'}
                    </div>
                    <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-1">Level {progress.level}</h2>
                    <p className="text-gray-500 mb-4">{title}</p>

                    {/* XP bar */}
                    <div className="max-w-md mx-auto">
                        <div className="flex justify-between text-sm text-gray-500 mb-1">
                            <span>{progress.xp} XP total</span>
                            <span>{xpToNext} XP to next level</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4">
                            <div
                                className="bg-gradient-to-r from-green-400 to-emerald-600 h-4 rounded-full transition-all"
                                style={{ width: `${xpProgress * 100}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {[
                        { label: 'Total XP', value: progress.xp, icon: '⚡', color: 'text-yellow-600' },
                        { label: 'Lessons Done', value: progress.completedLessons.length, icon: '📚', color: 'text-blue-600' },
                        { label: 'Quizzes Taken', value: progress.quizScores.length, icon: '🧠', color: 'text-purple-600' },
                        { label: 'Badges', value: progress.badges.length, icon: '🎖️', color: 'text-orange-600' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-xl shadow-sm p-4 text-center">
                            <div className="text-2xl mb-1">{stat.icon}</div>
                            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                            <div className="text-xs text-gray-500">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Badges */}
                <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
                    <h3 className="text-lg font-semibold mb-4">🎖️ Badges Earned</h3>
                    {progress.badges.length > 0 ? (
                        <div className="flex flex-wrap gap-3">
                            {progress.badges.map((badge, i) => (
                                <div key={i} className="bg-[var(--color-gold-light)] rounded-full px-4 py-2 text-sm font-medium text-[var(--color-gold)]">
                                    🏅 {badge}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 text-sm">No badges yet. Complete quizzes with perfect scores to earn badges!</p>
                    )}
                </div>

                {/* Quiz history */}
                <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
                    <h3 className="text-lg font-semibold mb-4">📊 Quiz History</h3>
                    {progress.quizScores.length > 0 ? (
                        <div className="space-y-2">
                            {progress.quizScores.slice(-10).reverse().map((qs, i) => (
                                <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                                    <span className="text-sm text-gray-700">Stage {qs.lessonId} Quiz</span>
                                    <span className="text-sm font-medium text-[var(--color-primary)]">Score: {qs.score}</span>
                                    <span className="text-xs text-gray-400">{new Date(qs.date).toLocaleDateString()}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 text-sm">No quizzes taken yet. Head to the Quiz section to test your knowledge!</p>
                    )}
                </div>

                {/* Reset */}
                <div className="text-center">
                    <button
                        onClick={handleReset}
                        className="text-sm text-red-500 hover:text-red-700 underline cursor-pointer"
                    >
                        Reset All Progress
                    </button>
                </div>
            </div>
        </div>
    );
}

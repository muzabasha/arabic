'use client';

import { UserProgress } from './types';

const STORAGE_KEY = 'arabic-learning-progress';

const defaultProgress: UserProgress = {
    currentStage: 1,
    completedLessons: [],
    quizScores: [],
    streak: 0,
    badges: [],
    xp: 0,
    level: 1,
};

export function getProgress(): UserProgress {
    if (typeof window === 'undefined') return defaultProgress;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultProgress;
}

export function saveProgress(progress: UserProgress): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function addXP(amount: number): UserProgress {
    const progress = getProgress();
    progress.xp += amount;
    // Level up every 100 XP
    progress.level = Math.floor(progress.xp / 100) + 1;
    saveProgress(progress);
    return progress;
}

export function completeLesson(lessonId: number): UserProgress {
    const progress = getProgress();
    if (!progress.completedLessons.includes(lessonId)) {
        progress.completedLessons.push(lessonId);
    }
    saveProgress(progress);
    return progress;
}

export function recordQuizScore(lessonId: number, score: number): UserProgress {
    const progress = getProgress();
    progress.quizScores.push({ lessonId, score, date: new Date().toISOString() });
    saveProgress(progress);
    return progress;
}

export function addBadge(badge: string): UserProgress {
    const progress = getProgress();
    if (!progress.badges.includes(badge)) {
        progress.badges.push(badge);
    }
    saveProgress(progress);
    return progress;
}

export function resetProgress(): UserProgress {
    saveProgress(defaultProgress);
    return defaultProgress;
}

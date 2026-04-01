'use client';

import Navbar from '@/components/Navbar';
import LetterCard from '@/components/LetterCard';
import { arabicLetters } from '@/lib/data/letters';
import { useState } from 'react';
import { addXP, completeLesson } from '@/lib/progress';

export default function LettersPage() {
    const [selectedLetter, setSelectedLetter] = useState<number | null>(null);
    const [completedLetters, setCompletedLetters] = useState<Set<number>>(new Set());

    const handleMarkComplete = (id: number) => {
        setCompletedLetters((prev) => {
            const next = new Set(prev);
            next.add(id);
            return next;
        });
        addXP(10);
        completeLesson(id);
    };

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            {/* Header */}
            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Stage 1: Arabic Letters</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">الحروف العربية</div>
                    <p className="text-sm sm:text-base opacity-75">अरबी अक्षर — Learn all 28 letters with pronunciation and writing forms</p>
                    <div className="mt-4 bg-white/20 rounded-full px-4 py-2 inline-block">
                        <span className="text-sm">Progress: {completedLetters.size} / {arabicLetters.length} letters</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Quick reference strip */}
                <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 mb-6 sm:mb-8 overflow-x-auto">
                    <div className="flex gap-1.5 sm:gap-2 justify-center flex-wrap" dir="rtl">
                        {arabicLetters.map((l) => (
                            <button
                                key={l.id}
                                onClick={() => setSelectedLetter(l.id === selectedLetter ? null : l.id)}
                                className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg arabic-text transition-all cursor-pointer
                  ${selectedLetter === l.id ? 'bg-[var(--color-primary)] text-white scale-110' : ''}
                  ${completedLetters.has(l.id) ? 'bg-green-100 text-green-800' : 'bg-gray-50 hover:bg-gray-100 text-[var(--color-arabic)]'}
                `}
                                title={l.nameEnglish}
                            >
                                {l.letter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Letter cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {arabicLetters
                        .filter((l) => selectedLetter === null || l.id === selectedLetter)
                        .map((letter) => (
                            <div key={letter.id} className="relative">
                                <LetterCard letter={letter} />
                                <button
                                    onClick={() => handleMarkComplete(letter.id)}
                                    className={`mt-2 w-full py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer
                    ${completedLetters.has(letter.id)
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]'
                                        }`}
                                >
                                    {completedLetters.has(letter.id) ? '✅ Completed' : 'Mark as Learned'}
                                </button>
                            </div>
                        ))}
                </div>

                {/* Writing tip */}
                <div className="mt-12 bg-[var(--color-cream)] rounded-2xl p-6 text-center">
                    <h3 className="text-lg font-semibold mb-2">✏️ Writing Practice Tip</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Arabic is written from right to left. Practice writing each letter in all four forms
                        (isolated, initial, medial, final). Start with a pencil and lined paper.
                        Focus on the dots — they distinguish many letters from each other.
                    </p>
                    <p className="text-orange-700 mt-2 text-sm">
                        अरबी दाएँ से बाएँ लिखी जाती है। हर अक्षर को चारों रूपों में लिखने का अभ्यास करें।
                    </p>
                </div>
            </div>
        </div>
    );
}

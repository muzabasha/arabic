'use client';

import Navbar from '@/components/Navbar';
import SpeakButton from '@/components/SpeakButton';
import { grammarLessons } from '@/lib/data/grammar';
import { useState } from 'react';

export default function GrammarPage() {
    const [activeLesson, setActiveLesson] = useState(0);
    const lesson = grammarLessons[activeLesson];

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Stage 3: Sentence Construction</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">بناء الجمل</div>
                    <p className="text-sm sm:text-base opacity-75">वाक्य निर्माण — Learn basic Arabic grammar to form sentences</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Lesson tabs */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {grammarLessons.map((l, i) => (
                        <button
                            key={l.id}
                            onClick={() => setActiveLesson(i)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer
                ${activeLesson === i
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {l.titleEnglish}
                        </button>
                    ))}
                </div>

                {/* Active lesson */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-fade-in">
                    <div className="bg-gradient-to-r from-purple-500 to-violet-600 p-6 text-white">
                        <div className="arabic-text text-2xl mb-1">{lesson.title}</div>
                        <h2 className="text-xl font-bold">{lesson.titleEnglish}</h2>
                        <p className="text-orange-200">{lesson.titleHindi}</p>
                    </div>

                    <div className="p-6">
                        {/* Concept */}
                        <div className="bg-blue-50 rounded-xl p-4 mb-6">
                            <h3 className="font-semibold text-blue-800 mb-2">💡 Key Concept</h3>
                            <p className="text-blue-700">{lesson.concept}</p>
                        </div>

                        {/* Explanation */}
                        <div className="mb-6">
                            <h3 className="font-semibold mb-2">📖 Explanation</h3>
                            <p className="text-gray-700 mb-2">{lesson.explanation}</p>
                            <p className="text-orange-700 text-sm">{lesson.explanationHindi}</p>
                        </div>

                        {/* Examples */}
                        <h3 className="font-semibold mb-3">📝 Examples</h3>
                        <div className="space-y-3">
                            {lesson.examples.map((ex, i) => (
                                <div key={i} className="bg-gray-50 rounded-xl p-4 flex flex-col md:flex-row md:items-center gap-3">
                                    <div className="flex-1">
                                        <div className="arabic-text text-2xl text-[var(--color-arabic)] mb-1">{ex.arabic}</div>
                                        <div className="text-sm text-gray-500 italic">{ex.transliteration}</div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-gray-800">{ex.english}</div>
                                        <div className="text-orange-700 text-sm">{ex.hindi}</div>
                                    </div>
                                    <SpeakButton text={ex.arabic} lang="ar" size="md" label="Listen" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between mt-6">
                    <button
                        onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
                        disabled={activeLesson === 0}
                        className="px-6 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 disabled:opacity-50 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                        ← Previous
                    </button>
                    <button
                        onClick={() => setActiveLesson(Math.min(grammarLessons.length - 1, activeLesson + 1))}
                        disabled={activeLesson === grammarLessons.length - 1}
                        className="px-6 py-2 rounded-lg bg-[var(--color-primary)] text-white disabled:opacity-50 hover:bg-[var(--color-primary-dark)] transition-colors cursor-pointer"
                    >
                        Next →
                    </button>
                </div>
            </div>
        </div>
    );
}

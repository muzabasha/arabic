'use client';

import Navbar from '@/components/Navbar';
import SpeakButton from '@/components/SpeakButton';
import { prophetStories } from '@/lib/data/prophets';
import { useState } from 'react';

export default function ProphetsPage() {
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [search, setSearch] = useState('');

    const filtered = search
        ? prophetStories.filter((p) =>
            p.nameEnglish.toLowerCase().includes(search.toLowerCase()) ||
            p.nameHindi.includes(search) ||
            p.nameArabic.includes(search)
        )
        : prophetStories;

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Stories of the Prophets</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">قصص الأنبياء</div>
                    <p className="text-sm sm:text-base opacity-75">अंबिया के क़िस्से — From Adam to Muhammad ﷺ</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
                {/* Search */}
                <div className="mb-6">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name... (Adam, Musa, मूसा, موسى)"
                        className="w-full p-3 sm:p-4 rounded-xl border-2 border-gray-200 focus:border-[var(--color-primary)] focus:outline-none text-sm sm:text-base"
                    />
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-green-200 hidden sm:block" />

                    <div className="space-y-4 sm:space-y-5">
                        {filtered.map((prophet) => {
                            const isExpanded = expandedId === prophet.id;
                            const isLast = prophet.id === 25;
                            return (
                                <div key={prophet.id} className="relative sm:pl-14">
                                    {/* Timeline dot */}
                                    <div className={`hidden sm:flex absolute left-3 sm:left-4 top-5 w-5 h-5 rounded-full border-2 items-center justify-center text-[8px] font-bold z-10
                    ${isLast ? 'bg-[var(--color-gold)] border-[var(--color-gold)] text-white' : 'bg-white border-[var(--color-primary)] text-[var(--color-primary)]'}`}>
                                        {prophet.id}
                                    </div>

                                    <div className={`bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden border ${isLast ? 'border-[var(--color-gold)] ring-2 ring-[var(--color-gold)]/20' : 'border-gray-100'}`}>
                                        {/* Header — always visible */}
                                        <button
                                            onClick={() => setExpandedId(isExpanded ? null : prophet.id)}
                                            className="w-full text-left p-4 sm:p-5 cursor-pointer hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="flex items-start gap-3 sm:gap-4">
                                                <div className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white text-sm sm:text-base font-bold
                          ${isLast ? 'bg-gradient-to-br from-[var(--color-gold)] to-amber-600' : 'bg-gradient-to-br from-[var(--color-primary)] to-emerald-600'}`}>
                                                    {prophet.id}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <h2 className="text-base sm:text-lg font-bold text-gray-900">{prophet.nameEnglish}</h2>
                                                        <span className="arabic-text text-base sm:text-lg text-[var(--color-arabic)]">{prophet.nameArabic}</span>
                                                        <SpeakButton text={prophet.nameArabic} lang="ar" size="sm" />
                                                    </div>
                                                    <p className="text-xs sm:text-sm text-orange-700 mb-1">{prophet.nameHindi}</p>
                                                    <p className="text-xs sm:text-sm font-medium text-[var(--color-primary)]">{prophet.title}</p>
                                                    <p className="text-xs text-gray-400 mt-0.5">{prophet.period}</p>
                                                </div>
                                                <span className="text-gray-400 text-lg shrink-0">{isExpanded ? '▲' : '▼'}</span>
                                            </div>
                                        </button>

                                        {/* Expanded content */}
                                        {isExpanded && (
                                            <div className="px-4 sm:px-5 pb-5 animate-fade-in border-t border-gray-100">
                                                {/* Purpose */}
                                                <div className="mt-4 bg-green-50 rounded-lg p-3 sm:p-4 mb-3">
                                                    <h3 className="text-sm font-semibold text-green-800 mb-1">🎯 Purpose &amp; Mission</h3>
                                                    <p className="text-xs sm:text-sm text-green-700">{prophet.purpose}</p>
                                                    <p className="text-xs sm:text-sm text-orange-700 mt-1">{prophet.purposeHindi}</p>
                                                </div>

                                                {/* Lifestyle */}
                                                <div className="bg-blue-50 rounded-lg p-3 sm:p-4 mb-3">
                                                    <h3 className="text-sm font-semibold text-blue-800 mb-1">🏠 Lifestyle</h3>
                                                    <p className="text-xs sm:text-sm text-blue-700">{prophet.lifestyle}</p>
                                                    <p className="text-xs sm:text-sm text-orange-700 mt-1">{prophet.lifestyleHindi}</p>
                                                </div>

                                                {/* Strengths & Difficulties side by side */}
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                                                    <div className="bg-emerald-50 rounded-lg p-3 sm:p-4">
                                                        <h3 className="text-sm font-semibold text-emerald-800 mb-2">💪 Strengths</h3>
                                                        <ul className="space-y-1">
                                                            {prophet.strengths.map((s, i) => (
                                                                <li key={i} className="text-xs sm:text-sm text-emerald-700">✅ {s}</li>
                                                            ))}
                                                        </ul>
                                                        <div className="mt-2 pt-2 border-t border-emerald-200">
                                                            {prophet.strengthsHindi.map((s, i) => (
                                                                <p key={i} className="text-xs text-orange-700">✅ {s}</p>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="bg-red-50 rounded-lg p-3 sm:p-4">
                                                        <h3 className="text-sm font-semibold text-red-800 mb-2">🔥 Difficulties</h3>
                                                        <ul className="space-y-1">
                                                            {prophet.difficulties.map((d, i) => (
                                                                <li key={i} className="text-xs sm:text-sm text-red-700">⚡ {d}</li>
                                                            ))}
                                                        </ul>
                                                        <div className="mt-2 pt-2 border-t border-red-200">
                                                            {prophet.difficultiesHindi.map((d, i) => (
                                                                <p key={i} className="text-xs text-orange-700">⚡ {d}</p>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Key Events */}
                                                <div className="bg-purple-50 rounded-lg p-3 sm:p-4 mb-3">
                                                    <h3 className="text-sm font-semibold text-purple-800 mb-2">📜 Key Events</h3>
                                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                                        {prophet.keyEvents.map((e, i) => (
                                                            <span key={i} className="bg-purple-100 text-purple-800 text-[10px] sm:text-xs px-2 py-1 rounded-full">{e}</span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Quranic Reference */}
                                                <div className="bg-[var(--color-cream)] rounded-lg p-3 sm:p-4 mb-3">
                                                    <h3 className="text-sm font-semibold text-gray-800 mb-1">📖 Quranic Reference</h3>
                                                    <p className="text-xs sm:text-sm text-gray-700">{prophet.quranicReference}</p>
                                                </div>

                                                {/* Lesson */}
                                                <div className={`rounded-lg p-3 sm:p-4 ${isLast ? 'bg-gradient-to-r from-[var(--color-gold-light)] to-amber-50 border border-[var(--color-gold)]' : 'bg-gray-50'}`}>
                                                    <h3 className="text-sm font-semibold text-gray-800 mb-1">🌟 Lesson for Us</h3>
                                                    <p className="text-xs sm:text-sm text-gray-700 font-medium">{prophet.lesson}</p>
                                                    <p className="text-xs sm:text-sm text-orange-700 mt-1">{prophet.lessonHindi}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

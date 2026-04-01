'use client';

import Navbar from '@/components/Navbar';
import SpeakButton from '@/components/SpeakButton';
import WordByWord from '@/components/WordByWord';
import { islamicContent } from '@/lib/data/islamic-content';
import { useState } from 'react';

const tabs = [
    { key: 'all', label: 'All', icon: '📖' },
    { key: 'kalima', label: 'Kalima', icon: '🕌' },
    { key: 'ayah', label: 'Ayah', icon: '📗' },
    { key: 'surah', label: 'Surah', icon: '📜' },
    { key: 'dua', label: 'Duas', icon: '🤲' },
    { key: 'hadith', label: 'Hadith', icon: '📕' },
];

type ContentType = 'kalima' | 'dua' | 'hadith' | 'surah' | 'ayah';

const typeColors: Record<ContentType, string> = {
    kalima: 'from-green-600 to-emerald-700',
    dua: 'from-blue-600 to-indigo-700',
    hadith: 'from-amber-600 to-orange-700',
    surah: 'from-purple-600 to-violet-700',
    ayah: 'from-teal-600 to-cyan-700',
};

const typeLabels: Record<ContentType, string> = {
    kalima: 'Kalima | कलिमा',
    dua: 'Dua | दुआ',
    hadith: 'Hadith | हदीस',
    surah: 'Surah | सूरह',
    ayah: 'Ayah | आयत',
};

export default function IslamicPage() {
    const [activeTab, setActiveTab] = useState('all');
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const filtered = activeTab === 'all'
        ? islamicContent
        : islamicContent.filter((c) => c.type === activeTab);

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Stage 4: Islamic Content</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">المحتوى الإسلامي</div>
                    <p className="text-sm sm:text-base opacity-75">इस्लामी सामग्री — Ayatul Kursi, Surah Yaseen, Sunnah Duas &amp; more</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
                {/* Tabs — scrollable on mobile */}
                <div className="overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0 mb-6 sm:mb-8">
                    <div className="flex gap-2 justify-start sm:justify-center sm:flex-wrap min-w-max sm:min-w-0">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap
                  ${activeTab === tab.key
                                        ? 'bg-[var(--color-primary)] text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                    }`}
                            >
                                {tab.icon} {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content cards */}
                <div className="space-y-5 sm:space-y-6">
                    {filtered.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden animate-fade-in">
                            {/* Header */}
                            <div className={`bg-gradient-to-r ${typeColors[item.type]} p-4 sm:p-5 text-white`}>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <div>
                                        <span className="text-[10px] sm:text-xs bg-white/20 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                                            {typeLabels[item.type]}
                                        </span>
                                        <h2 className="text-base sm:text-lg font-bold mt-1.5 sm:mt-2">{item.titleEnglish}</h2>
                                        <p className="text-xs sm:text-sm opacity-80">{item.titleHindi}</p>
                                    </div>
                                    <div className="arabic-text text-lg sm:text-xl opacity-90">{item.title}</div>
                                </div>
                            </div>

                            {/* Arabic text */}
                            <div className="p-4 sm:p-6">
                                <div className="bg-[var(--color-cream)] rounded-lg sm:rounded-xl p-4 sm:p-6 text-center mb-4">
                                    <div className="arabic-text text-xl sm:text-2xl md:text-3xl text-[var(--color-arabic)] leading-loose mb-3">
                                        {item.arabic}
                                    </div>
                                    <div className="flex justify-center gap-2 mb-3">
                                        <SpeakButton text={item.arabic} lang="ar" size="md" label="Arabic" />
                                    </div>
                                    <div className="text-xs sm:text-sm text-gray-500 italic break-words">{item.transliteration}</div>
                                </div>

                                {/* Meanings */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                                    <div className="bg-green-50 rounded-lg p-3 sm:p-4">
                                        <h4 className="text-xs sm:text-sm font-semibold text-green-800 mb-1">🇬🇧 English Meaning</h4>
                                        <p className="text-xs sm:text-sm text-green-700">{item.meaningEnglish}</p>
                                        <div className="mt-2">
                                            <SpeakButton text={item.meaningEnglish} lang="en" size="sm" label="Listen" />
                                        </div>
                                    </div>
                                    <div className="bg-orange-50 rounded-lg p-3 sm:p-4">
                                        <h4 className="text-xs sm:text-sm font-semibold text-orange-800 mb-1">🇮🇳 Hindi Meaning</h4>
                                        <p className="text-xs sm:text-sm text-orange-700">{item.meaningHindi}</p>
                                        <div className="mt-2">
                                            <SpeakButton text={item.meaningHindi} lang="hi" size="sm" label="Listen" />
                                        </div>
                                    </div>
                                </div>

                                {/* Expand for word-by-word */}
                                <button
                                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                                    className="w-full py-2.5 sm:py-3 text-sm sm:text-base text-[var(--color-primary)] font-medium hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                                >
                                    {expandedId === item.id ? '▲ Hide' : '▼ Show'} Word-by-Word Breakdown
                                </button>

                                {expandedId === item.id && (
                                    <div className="animate-fade-in mt-4">
                                        <WordByWord words={item.wordByWord} />
                                        <div className="mt-4 bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
                                            <h4 className="font-semibold text-sm sm:text-base mb-2">📖 Context &amp; Significance</h4>
                                            <p className="text-gray-700 text-xs sm:text-sm mb-2">{item.context}</p>
                                            <p className="text-orange-700 text-xs sm:text-sm">{item.contextHindi}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

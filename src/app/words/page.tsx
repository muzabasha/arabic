'use client';

import Navbar from '@/components/Navbar';
import SpeakButton from '@/components/SpeakButton';
import { arabicWords } from '@/lib/data/words';
import { useState } from 'react';

const categories = ['All', ...new Set(arabicWords.map((w) => w.category))];

export default function WordsPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [expandedWord, setExpandedWord] = useState<number | null>(null);

    const filtered = activeCategory === 'All'
        ? arabicWords
        : arabicWords.filter((w) => w.category === activeCategory);

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Stage 2: Word Formation</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">تكوين الكلمات</div>
                    <p className="text-sm sm:text-base opacity-75">शब्द निर्माण — Learn Arabic words through root patterns and meanings</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Root word concept */}
                <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-3">🌱 Understanding Arabic Roots</h2>
                    <p className="text-gray-600 mb-2">
                        Most Arabic words come from a 3-letter root. By knowing the root, you can understand
                        many related words. For example, the root <span className="arabic-text text-lg text-[var(--color-arabic)]">ك-ت-ب</span> (k-t-b)
                        means &quot;to write&quot; and gives us:
                    </p>
                    <div className="flex flex-wrap gap-4 mt-3">
                        {[
                            { ar: 'كِتَاب', en: 'Book', hi: 'किताब' },
                            { ar: 'كَاتِب', en: 'Writer', hi: 'लेखक' },
                            { ar: 'مَكْتَب', en: 'Office/Desk', hi: 'दफ़्तर' },
                            { ar: 'مَكْتُوب', en: 'Written/Letter', hi: 'लिखा हुआ/ख़त' },
                        ].map((w, i) => (
                            <div key={i} className="bg-green-50 rounded-lg p-3 text-center">
                                <div className="arabic-text text-xl text-[var(--color-arabic)]">{w.ar}</div>
                                <div className="text-sm text-gray-700">{w.en}</div>
                                <div className="text-sm text-orange-700">{w.hi}</div>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-orange-700 mt-3">
                        ज़्यादातर अरबी शब्द 3 अक्षरों की जड़ से बनते हैं। जड़ जानने से कई शब्द समझ आ जाते हैं।
                    </p>
                </div>

                {/* Category filter */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer
                ${activeCategory === cat
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Word cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {filtered.map((word) => (
                        <div
                            key={word.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden card-hover border border-gray-100 cursor-pointer"
                            onClick={() => setExpandedWord(expandedWord === word.id ? null : word.id)}
                        >
                            <div className="p-5">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{word.category}</span>
                                    </div>
                                    <SpeakButton text={word.word} lang="ar" size="md" label="Listen" />
                                </div>

                                <div className="arabic-text text-3xl text-[var(--color-arabic)] text-center mb-2">
                                    {word.word}
                                </div>
                                <div className="text-center text-sm text-gray-500 italic mb-2">{word.transliteration}</div>
                                <div className="text-center">
                                    <span className="text-gray-800 font-medium">{word.meaningEnglish}</span>
                                    <span className="text-orange-700 ml-2">• {word.meaningHindi}</span>
                                </div>

                                {expandedWord === word.id && (
                                    <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
                                        <div className="bg-blue-50 rounded-lg p-3 mb-3">
                                            <div className="text-sm font-medium text-blue-800 mb-1">🌱 Root: <span className="arabic-text text-lg">{word.root}</span></div>
                                            <div className="text-sm text-blue-700">Root meaning: {word.rootMeaning}</div>
                                        </div>
                                        <div className="bg-[var(--color-cream)] rounded-lg p-3">
                                            <div className="text-sm font-medium text-gray-700 mb-1">Example:</div>
                                            <div className="arabic-text text-lg text-[var(--color-arabic)]">{word.example}</div>
                                            <SpeakButton text={word.example} lang="ar" size="sm" />
                                            <div className="text-sm text-gray-600 mt-1">{word.exampleMeaning}</div>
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

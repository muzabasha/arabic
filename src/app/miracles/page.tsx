'use client';

import Navbar from '@/components/Navbar';
import SpeakButton from '@/components/SpeakButton';
import { miracles } from '@/lib/data/miracles';
import { useState } from 'react';

const tabs = [
    { key: 'all', label: 'All', icon: '✨' },
    { key: 'scientific', label: 'Scientific', icon: '🔬' },
    { key: 'linguistic', label: 'Linguistic', icon: '📝' },
    { key: 'numerical', label: 'Numerical', icon: '🔢' },
    { key: 'historical', label: 'Historical', icon: '🏛️' },
    { key: 'prophetic', label: 'Prophetic', icon: '🌙' },
    { key: 'qayamat', label: 'Signs of Qayamat', icon: '⏳' },
];

const catColors: Record<string, string> = {
    scientific: 'from-cyan-600 to-blue-700',
    linguistic: 'from-violet-600 to-purple-700',
    numerical: 'from-amber-600 to-orange-700',
    historical: 'from-emerald-600 to-green-700',
    prophetic: 'from-rose-600 to-pink-700',
    qayamat: 'from-red-700 to-rose-900',
};

const catLabels: Record<string, string> = {
    scientific: 'Scientific | वैज्ञानिक',
    linguistic: 'Linguistic | भाषाई',
    numerical: 'Numerical | संख्यात्मक',
    historical: 'Historical | ऐतिहासिक',
    prophetic: 'Prophetic | नबवी',
    qayamat: 'Signs of Qayamat | क़यामत की निशानियाँ',
};

export default function MiraclesPage() {
    const [activeTab, setActiveTab] = useState('all');
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const filtered = activeTab === 'all'
        ? miracles
        : miracles.filter((m) => m.category === activeTab);

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Miracles of Islam &amp; the Quran</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">معجزات الإسلام والقرآن</div>
                    <p className="text-sm sm:text-base opacity-75">इस्लाम और क़ुरआन के मोजिज़े — Scientific, Linguistic, Numerical &amp; Prophetic</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
                {/* Tabs */}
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

                {/* Miracle cards */}
                <div className="space-y-4 sm:space-y-5">
                    {filtered.map((miracle) => {
                        const isExpanded = expandedId === miracle.id;
                        return (
                            <div key={miracle.id} className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden border border-gray-100 animate-fade-in">
                                {/* Header */}
                                <div className={`bg-gradient-to-r ${catColors[miracle.category]} p-4 sm:p-5 text-white`}>
                                    <span className="text-[10px] sm:text-xs bg-white/20 px-2.5 py-0.5 rounded-full">
                                        {catLabels[miracle.category]}
                                    </span>
                                    <h2 className="text-base sm:text-lg font-bold mt-2">{miracle.title}</h2>
                                    <p className="text-xs sm:text-sm opacity-80 mt-0.5">{miracle.titleHindi}</p>
                                </div>

                                <div className="p-4 sm:p-5">
                                    {/* Description */}
                                    <p className="text-xs sm:text-sm text-gray-700 mb-2">{miracle.description}</p>
                                    <p className="text-xs sm:text-sm text-orange-700 mb-3">{miracle.descriptionHindi}</p>

                                    {/* Quranic verse if present */}
                                    {miracle.quranicVerseArabic && (
                                        <div className="bg-[var(--color-cream)] rounded-lg p-3 sm:p-4 mb-3 text-center">
                                            <div className="arabic-text text-lg sm:text-xl text-[var(--color-arabic)] leading-loose mb-2">
                                                {miracle.quranicVerseArabic}
                                            </div>
                                            <SpeakButton text={miracle.quranicVerseArabic} lang="ar" size="sm" label="Listen" />
                                            <p className="text-xs text-gray-500 mt-2 italic">{miracle.reference}</p>
                                        </div>
                                    )}

                                    {/* Expand for evidence */}
                                    <button
                                        onClick={() => setExpandedId(isExpanded ? null : miracle.id)}
                                        className="w-full py-2 text-sm text-[var(--color-primary)] font-medium hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                                    >
                                        {isExpanded ? '▲ Hide' : '▼ Show'} Evidence &amp; Translation
                                    </button>

                                    {isExpanded && (
                                        <div className="animate-fade-in mt-3 space-y-3">
                                            {miracle.quranicVerse && (
                                                <div className="bg-green-50 rounded-lg p-3 sm:p-4">
                                                    <h4 className="text-xs sm:text-sm font-semibold text-green-800 mb-1">📖 Translation</h4>
                                                    <p className="text-xs sm:text-sm text-green-700 italic">&ldquo;{miracle.quranicVerse}&rdquo;</p>
                                                </div>
                                            )}
                                            <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                                                <h4 className="text-xs sm:text-sm font-semibold text-blue-800 mb-1">🔍 Evidence</h4>
                                                <p className="text-xs sm:text-sm text-blue-700">{miracle.evidence}</p>
                                                <p className="text-xs sm:text-sm text-orange-700 mt-1">{miracle.evidenceHindi}</p>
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
    );
}

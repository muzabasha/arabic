'use client';

import { speakArabic, speakHindi, speakEnglish } from '@/lib/speech';

interface SpeakButtonProps {
    text: string;
    lang: 'ar' | 'hi' | 'en';
    size?: 'sm' | 'md' | 'lg';
    label?: string;
}

const langConfig = {
    ar: { fn: speakArabic, icon: '🔊', color: 'bg-blue-100 hover:bg-blue-200 text-blue-800' },
    hi: { fn: speakHindi, icon: '🔉', color: 'bg-orange-100 hover:bg-orange-200 text-orange-800' },
    en: { fn: speakEnglish, icon: '🔉', color: 'bg-green-100 hover:bg-green-200 text-green-800' },
};

const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
};

export default function SpeakButton({ text, lang, size = 'sm', label }: SpeakButtonProps) {
    const config = langConfig[lang];

    return (
        <button
            onClick={() => config.fn(text)}
            className={`${config.color} ${sizeClasses[size]} rounded-full inline-flex items-center gap-1 transition-colors cursor-pointer`}
            title={`Listen in ${lang === 'ar' ? 'Arabic' : lang === 'hi' ? 'Hindi' : 'English'}`}
        >
            {config.icon} {label}
        </button>
    );
}

'use client';

import { ArabicLetter } from '@/lib/types';
import SpeakButton from './SpeakButton';
import { speakArabicLetter } from '@/lib/speech';
import { useState } from 'react';

interface LetterCardProps {
    letter: ArabicLetter;
}

export default function LetterCard({ letter }: LetterCardProps) {
    const [showForms, setShowForms] = useState(false);

    return (
        <div className="bg-white rounded-2xl shadow-md p-5 card-hover border border-gray-100 animate-fade-in">
            {/* Main letter display */}
            <div className="text-center mb-4">
                <div className="arabic-large text-[var(--color-arabic)] leading-none mb-2">
                    {letter.letter}
                </div>

                {/* Primary listen button — uses soundText for correct full pronunciation */}
                <button
                    onClick={() => speakArabicLetter(letter.soundText)}
                    className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-full inline-flex items-center gap-1.5 transition-colors cursor-pointer text-sm mb-2"
                    title="Listen to letter name and sounds"
                >
                    🔊 Listen to Letter
                </button>

                <h3 className="text-lg font-semibold text-gray-800">{letter.nameEnglish}</h3>
                <p className="text-sm text-orange-700">{letter.nameHindi}</p>
                <p className="arabic-text text-lg text-[var(--color-arabic)]">{letter.name}</p>
            </div>

            {/* Pronunciation */}
            <div className="bg-green-50 rounded-lg p-3 mb-3">
                <p className="text-sm text-green-800">🗣️ {letter.pronunciation}</p>
                <p className="text-sm text-orange-700 mt-1">🗣️ {letter.pronunciationHindi}</p>
            </div>

            {/* Letter forms toggle */}
            <button
                onClick={() => setShowForms(!showForms)}
                className="w-full text-sm text-[var(--color-primary)] hover:underline mb-2 cursor-pointer"
            >
                {showForms ? 'Hide' : 'Show'} letter forms ✏️
            </button>

            {showForms && (
                <div className="grid grid-cols-4 gap-2 mb-3 animate-fade-in">
                    {(['isolated', 'initial', 'medial', 'final'] as const).map((form) => (
                        <div key={form} className="text-center bg-gray-50 rounded-lg p-2">
                            <div className="arabic-text text-xl text-[var(--color-arabic)]">
                                {letter.forms[form]}
                            </div>
                            <div className="text-[10px] text-gray-500 capitalize">{form}</div>
                        </div>
                    ))}
                </div>
            )}

            {/* Example word */}
            <div className="bg-[var(--color-cream)] rounded-lg p-3 text-center">
                <div className="arabic-text text-xl text-[var(--color-arabic)]">{letter.example.word}</div>
                <SpeakButton text={letter.example.word} lang="ar" size="sm" />
                <div className="text-sm text-gray-700 mt-1">{letter.example.meaning}</div>
                <div className="text-sm text-orange-700">{letter.example.meaningHindi}</div>
            </div>
        </div>
    );
}

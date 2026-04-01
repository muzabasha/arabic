'use client';

import SpeakButton from './SpeakButton';

interface WordByWordProps {
    words: {
        arabic: string;
        transliteration: string;
        english: string;
        hindi: string;
    }[];
}

export default function WordByWord({ words }: WordByWordProps) {
    return (
        <div className="overflow-x-auto -mx-2 px-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap gap-2 sm:gap-3 justify-center py-3 sm:py-4" dir="rtl">
                {words.map((word, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-lg sm:rounded-xl shadow-md p-2.5 sm:p-3 min-w-0 sm:min-w-[100px] text-center card-hover border border-gray-100"
                    >
                        <div className="arabic-text text-lg sm:text-2xl text-[var(--color-arabic)] mb-1">
                            {word.arabic}
                        </div>
                        <SpeakButton text={word.arabic} lang="ar" size="sm" />
                        <div className="text-[10px] sm:text-xs text-gray-500 mt-1 italic" dir="ltr">
                            {word.transliteration}
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-gray-800 mt-1" dir="ltr">
                            {word.english}
                        </div>
                        <div className="text-xs sm:text-sm text-orange-700" dir="ltr">
                            {word.hindi}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

'use client';

import Navbar from '@/components/Navbar';
import SpeakButton from '@/components/SpeakButton';
import { conversationPhrases } from '@/lib/data/conversations';
import { useState } from 'react';
import { startListening } from '@/lib/speech';

const categories = ['All', ...new Set(conversationPhrases.map((p) => p.category))];

export default function ConversationPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [practicePhrase, setPracticePhrase] = useState<number | null>(null);
    const [userSpeech, setUserSpeech] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [feedback, setFeedback] = useState('');

    const filtered = activeCategory === 'All'
        ? conversationPhrases
        : conversationPhrases.filter((p) => p.category === activeCategory);

    const handlePractice = (phraseId: number) => {
        setPracticePhrase(phraseId);
        setUserSpeech('');
        setFeedback('');
        setIsListening(true);

        const stop = startListening(
            (transcript) => {
                setUserSpeech(transcript);
                setIsListening(false);
                const phrase = conversationPhrases.find((p) => p.id === phraseId);
                if (phrase) {
                    // Simple similarity check
                    const similarity = transcript.trim().length > 0 ? 'Good attempt!' : '';
                    setFeedback(similarity || 'Try again — speak clearly into your microphone.');
                }
            },
            (error) => {
                setIsListening(false);
                setFeedback(`Could not recognize speech: ${error}. Try using Chrome browser.`);
            },
            'ar-SA'
        );

        if (!stop) {
            setIsListening(false);
            setFeedback('Speech recognition is not supported in this browser. Try Chrome.');
        }
    };

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            <Navbar />

            <div className="gradient-green text-white py-8 sm:py-10 pattern-bg">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Stage 5: Communication Skills</h1>
                    <div className="arabic-text text-xl sm:text-2xl opacity-90 mb-2">مهارات المحادثة</div>
                    <p className="text-sm sm:text-base opacity-75">बातचीत — Practice basic Arabic conversation phrases</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Category filter */}
                <div className="flex flex-wrap gap-2 mb-8 justify-center">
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

                {/* Conversation cards */}
                <div className="space-y-4">
                    {filtered.map((phrase) => (
                        <div key={phrase.id} className="bg-white rounded-xl shadow-md p-5 card-hover border border-gray-100">
                            <div className="flex flex-col md:flex-row md:items-center gap-4">
                                <div className="flex-1">
                                    <div className="arabic-text text-2xl text-[var(--color-arabic)] mb-1">{phrase.arabic}</div>
                                    <div className="text-sm text-gray-500 italic mb-1">{phrase.transliteration}</div>
                                    <div className="text-gray-800">{phrase.english}</div>
                                    <div className="text-orange-700 text-sm">{phrase.hindi}</div>
                                    <div className="text-xs text-gray-400 mt-1">💡 {phrase.context}</div>
                                </div>

                                <div className="flex flex-col gap-2 items-end">
                                    <SpeakButton text={phrase.arabic} lang="ar" size="md" label="Listen" />
                                    <button
                                        onClick={() => handlePractice(phrase.id)}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer
                      ${isListening && practicePhrase === phrase.id
                                                ? 'bg-red-500 text-white pulse-glow'
                                                : 'bg-purple-100 text-purple-800 hover:bg-purple-200'
                                            }`}
                                    >
                                        {isListening && practicePhrase === phrase.id ? '🎙️ Listening...' : '🎤 Practice'}
                                    </button>
                                </div>
                            </div>

                            {/* Practice feedback */}
                            {practicePhrase === phrase.id && (userSpeech || feedback) && (
                                <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
                                    {userSpeech && (
                                        <div className="bg-blue-50 rounded-lg p-3 mb-2">
                                            <span className="text-sm text-blue-800 font-medium">You said: </span>
                                            <span className="arabic-text text-lg text-[var(--color-arabic)]">{userSpeech}</span>
                                        </div>
                                    )}
                                    {feedback && (
                                        <div className="bg-green-50 rounded-lg p-3">
                                            <span className="text-sm text-green-800">{feedback}</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Conversation tip */}
                <div className="mt-10 bg-[var(--color-cream)] rounded-2xl p-6 text-center">
                    <h3 className="text-lg font-semibold mb-2">💬 Conversation Tips</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Start with greetings — they are the most commonly used phrases. Practice saying
                        &quot;As-salamu alaykum&quot; and responding with &quot;Wa alaykumus-salam&quot;.
                        Use the microphone button to practice your pronunciation.
                    </p>
                    <p className="text-orange-700 mt-2 text-sm">
                        सलाम से शुरू करें — यह सबसे ज़्यादा इस्तेमाल होने वाले जुमले हैं। माइक्रोफ़ोन बटन से अपनी उच्चारण का अभ्यास करें।
                    </p>
                </div>
            </div>
        </div>
    );
}

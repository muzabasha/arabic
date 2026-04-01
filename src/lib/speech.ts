'use client';

/**
 * Finds the best available Arabic voice from the system.
 * Prefers voices with "ar" locale; falls back to any Arabic-tagged voice.
 */
function getArabicVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    // Priority: ar-SA > ar-* > any voice with "Arabic" in name
    return (
        voices.find((v) => v.lang === 'ar-SA') ||
        voices.find((v) => v.lang.startsWith('ar')) ||
        voices.find((v) => v.name.toLowerCase().includes('arabic')) ||
        null
    );
}

function getVoiceForLang(lang: string): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
        voices.find((v) => v.lang === lang) ||
        voices.find((v) => v.lang.startsWith(lang.split('-')[0])) ||
        null
    );
}

/**
 * Speak Arabic text. Uses the best available Arabic voice.
 */
export function speakArabic(text: string): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    const voice = getArabicVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 0.75;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
}

/**
 * Speak an Arabic letter with its full name and sounds.
 * Uses extra-slow rate so each sound is clearly audible.
 */
export function speakArabicLetter(soundText: string): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(soundText);
    utterance.lang = 'ar-SA';
    const voice = getArabicVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 0.55; // Very slow for clear letter pronunciation
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
}

export function speakHindi(text: string): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    const voice = getVoiceForLang('hi-IN');
    if (voice) utterance.voice = voice;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

export function speakEnglish(text: string): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    const voice = getVoiceForLang('en-US');
    if (voice) utterance.voice = voice;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
}

/**
 * Ensure voices are loaded. Call once on app init.
 * Some browsers load voices asynchronously.
 */
export function preloadVoices(): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.getVoices();
        };
    }
}

// Speech recognition for pronunciation practice
export function startListening(
    onResult: (transcript: string) => void,
    onError: (error: string) => void,
    lang: string = 'ar-SA'
): (() => void) | null {
    if (typeof window === 'undefined') return null;

    const SpeechRecognition =
        (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRecognition) {
        onError('Speech recognition is not supported in this browser.');
        return null;
    }

    const recognition = new (SpeechRecognition as new () => SpeechRecognition)();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        onError(event.error);
    };

    recognition.start();
    return () => recognition.stop();
}

interface SpeechRecognition extends EventTarget {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    onresult: ((event: SpeechRecognitionEvent) => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    start(): void;
    stop(): void;
}

interface SpeechRecognitionEvent {
    results: { [index: number]: { [index: number]: { transcript: string } } };
}

interface SpeechRecognitionErrorEvent {
    error: string;
}

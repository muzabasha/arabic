// Core types for the Arabic Learning Platform

export interface ArabicLetter {
    id: number;
    letter: string;
    name: string;
    nameHindi: string;
    nameEnglish: string;
    transliteration: string;
    /** Full Arabic phrase for TTS — letter name + sound, e.g. "أَلِفْ. اَ" */
    soundText: string;
    pronunciation: string;
    pronunciationHindi: string;
    forms: {
        isolated: string;
        initial: string;
        medial: string;
        final: string;
    };
    example: {
        word: string;
        meaning: string;
        meaningHindi: string;
    };
}

export interface ArabicWord {
    id: number;
    word: string;
    transliteration: string;
    meaningEnglish: string;
    meaningHindi: string;
    root: string;
    rootMeaning: string;
    category: string;
    example: string;
    exampleMeaning: string;
}

export interface GrammarLesson {
    id: number;
    title: string;
    titleHindi: string;
    titleEnglish: string;
    concept: string;
    explanation: string;
    explanationHindi: string;
    examples: {
        arabic: string;
        transliteration: string;
        english: string;
        hindi: string;
    }[];
}

export interface IslamicContent {
    id: number;
    type: 'kalima' | 'dua' | 'hadith' | 'surah' | 'ayah';
    title: string;
    titleHindi: string;
    titleEnglish: string;
    arabic: string;
    transliteration: string;
    meaningEnglish: string;
    meaningHindi: string;
    wordByWord: {
        arabic: string;
        transliteration: string;
        english: string;
        hindi: string;
    }[];
    context: string;
    contextHindi: string;
}

export interface QuizQuestion {
    id: number;
    type: 'mcq' | 'fill-blank' | 'match' | 'pronunciation';
    stage: number;
    question: string;
    questionHindi?: string;
    options?: string[];
    correctAnswer: string;
    explanation: string;
    explanationHindi?: string;
}

export interface UserProgress {
    currentStage: number;
    completedLessons: number[];
    quizScores: { lessonId: number; score: number; date: string }[];
    streak: number;
    badges: string[];
    xp: number;
    level: number;
}

export type Language = 'en' | 'hi' | 'ar';

export interface ConversationPhrase {
    id: number;
    category: string;
    arabic: string;
    transliteration: string;
    english: string;
    hindi: string;
    context: string;
}

export interface ProphetStory {
    id: number;
    nameArabic: string;
    nameEnglish: string;
    nameHindi: string;
    title: string;
    titleHindi: string;
    period: string;
    purpose: string;
    purposeHindi: string;
    lifestyle: string;
    lifestyleHindi: string;
    strengths: string[];
    strengthsHindi: string[];
    difficulties: string[];
    difficultiesHindi: string[];
    keyEvents: string[];
    keyEventsHindi: string[];
    quranicReference: string;
    lesson: string;
    lessonHindi: string;
}

export interface Miracle {
    id: number;
    category: 'quran' | 'scientific' | 'historical' | 'linguistic' | 'prophetic' | 'numerical' | 'qayamat';
    title: string;
    titleHindi: string;
    description: string;
    descriptionHindi: string;
    evidence: string;
    evidenceHindi: string;
    quranicVerse?: string;
    quranicVerseArabic?: string;
    reference: string;
}

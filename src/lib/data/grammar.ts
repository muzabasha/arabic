import { GrammarLesson } from '../types';

export const grammarLessons: GrammarLesson[] = [
    {
        id: 1,
        title: 'الجملة الاسمية',
        titleHindi: 'इस्मिया जुमला (नाम वाला वाक्य)',
        titleEnglish: 'Nominal Sentence (Subject + Predicate)',
        concept: 'A nominal sentence starts with a noun. It has two parts: Mubtada (subject) and Khabar (predicate).',
        explanation: 'In Arabic, a simple sentence can be formed with just a subject and a description. No verb "is/am/are" is needed. For example: "The book [is] new" — الكِتَابُ جَدِيدٌ',
        explanationHindi: 'अरबी में एक सादा वाक्य सिर्फ़ एक नाम (मुब्तदा) और उसकी ख़बर से बनता है। "है/हूँ/हैं" की ज़रूरत नहीं होती। जैसे: "किताब नई है" — الكِتَابُ جَدِيدٌ',
        examples: [
            { arabic: 'الكِتَابُ جَدِيدٌ', transliteration: 'Al-kitābu jadīdun', english: 'The book is new', hindi: 'किताब नई है' },
            { arabic: 'البَيْتُ كَبِيرٌ', transliteration: 'Al-baytu kabīrun', english: 'The house is big', hindi: 'घर बड़ा है' },
            { arabic: 'الوَلَدُ صَغِيرٌ', transliteration: 'Al-waladu ṣaghīrun', english: 'The boy is small', hindi: 'लड़का छोटा है' },
            { arabic: 'المُعَلِّمُ طَيِّبٌ', transliteration: 'Al-muʿallimu ṭayyibun', english: 'The teacher is good', hindi: 'उस्ताद अच्छे हैं' },
        ],
    },
    {
        id: 2,
        title: 'أل التعريف',
        titleHindi: 'अल (ال) — "The" का मतलब',
        titleEnglish: 'The Definite Article "Al" (The)',
        concept: 'Adding "Al" (ال) before a noun makes it definite — like adding "The" in English.',
        explanation: 'In Arabic, كِتَاب means "a book" (any book). When you add ال, it becomes الكِتَاب meaning "the book" (a specific book). This is one of the most common and important rules.',
        explanationHindi: 'अरबी में كِتَاب का मतलब है "एक किताब" (कोई भी)। जब ال लगाते हैं तो الكِتَاب बन जाता है यानी "वो किताब" (ख़ास किताब)। यह सबसे ज़रूरी क़ायदों में से एक है।',
        examples: [
            { arabic: 'كِتَابٌ → الكِتَابُ', transliteration: 'kitābun → al-kitābu', english: 'A book → The book', hindi: 'एक किताब → वो किताब' },
            { arabic: 'قَلَمٌ → القَلَمُ', transliteration: 'qalamun → al-qalamu', english: 'A pen → The pen', hindi: 'एक क़लम → वो क़लम' },
            { arabic: 'بَيْتٌ → البَيْتُ', transliteration: 'baytun → al-baytu', english: 'A house → The house', hindi: 'एक घर → वो घर' },
        ],
    },
    {
        id: 3,
        title: 'هَذَا وَهَذِهِ',
        titleHindi: 'हाज़ा और हाज़िही (यह)',
        titleEnglish: 'Demonstrative Pronouns: This (masculine/feminine)',
        concept: 'هَذَا (hādhā) means "this" for masculine nouns. هَذِهِ (hādhihi) means "this" for feminine nouns.',
        explanation: 'Arabic nouns have gender — masculine or feminine. Use هَذَا for masculine things and هَذِهِ for feminine things. Most feminine nouns end with ة (tā marbūṭa).',
        explanationHindi: 'अरबी में हर नाम या तो मुज़क्कर (पुल्लिंग) होता है या मुअन्नस (स्त्रीलिंग)। मुज़क्कर के लिए هَذَا और मुअन्नस के लिए هَذِهِ इस्तेमाल करते हैं। ज़्यादातर मुअन्नस शब्द ة पर ख़त्म होते हैं।',
        examples: [
            { arabic: 'هَذَا كِتَابٌ', transliteration: 'Hādhā kitābun', english: 'This is a book', hindi: 'यह एक किताब है' },
            { arabic: 'هَذِهِ مَدْرَسَةٌ', transliteration: 'Hādhihi madrasatun', english: 'This is a school', hindi: 'यह एक मदरसा/स्कूल है' },
            { arabic: 'هَذَا مَسْجِدٌ', transliteration: 'Hādhā masjidun', english: 'This is a mosque', hindi: 'यह एक मस्जिद है' },
            { arabic: 'هَذِهِ سَيَّارَةٌ', transliteration: 'Hādhihi sayyāratun', english: 'This is a car', hindi: 'यह एक गाड़ी है' },
        ],
    },
    {
        id: 4,
        title: 'الضمائر',
        titleHindi: 'ज़मीर (सर्वनाम)',
        titleEnglish: 'Personal Pronouns',
        concept: 'Arabic has specific pronouns for I, you, he, she, we, and they.',
        explanation: 'Learning pronouns is essential for forming sentences. Arabic distinguishes between masculine and feminine "you" and "they".',
        explanationHindi: 'ज़मीर सीखना वाक्य बनाने के लिए बहुत ज़रूरी है। अरबी में "तुम" और "वे" के लिए मुज़क्कर और मुअन्नस अलग-अलग होते हैं।',
        examples: [
            { arabic: 'أَنَا طَالِبٌ', transliteration: 'Anā ṭālibun', english: 'I am a student', hindi: 'मैं एक तालिब (छात्र) हूँ' },
            { arabic: 'أَنْتَ مُعَلِّمٌ', transliteration: 'Anta muʿallimun', english: 'You (m) are a teacher', hindi: 'तुम उस्ताद हो' },
            { arabic: 'هُوَ طَبِيبٌ', transliteration: 'Huwa ṭabībun', english: 'He is a doctor', hindi: 'वह डॉक्टर है' },
            { arabic: 'هِيَ طَبِيبَةٌ', transliteration: 'Hiya ṭabībatun', english: 'She is a doctor', hindi: 'वह (स्त्री) डॉक्टर है' },
        ],
    },
];

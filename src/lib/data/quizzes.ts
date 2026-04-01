import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
    // Stage 1: Letters
    { id: 1, type: 'mcq', stage: 1, question: 'What is the name of this letter: ب ?', questionHindi: 'इस अक्षर का नाम क्या है: ب ?', options: ['Alif', 'Ba', 'Ta', 'Tha'], correctAnswer: 'Ba', explanation: 'ب is called Ba. It sounds like "b" in "book".', explanationHindi: 'ب को "बा" कहते हैं। यह "ब" जैसे "बस" में सुनाई देता है।' },
    { id: 2, type: 'mcq', stage: 1, question: 'Which letter makes the "s" sound?', questionHindi: 'कौन सा अक्षर "स" की आवाज़ निकालता है?', options: ['ش', 'س', 'ص', 'ث'], correctAnswer: 'س', explanation: 'س (Seen) makes the "s" sound like in "sun".', explanationHindi: 'س (सीन) "स" की आवाज़ निकालता है जैसे "सब" में।' },
    { id: 3, type: 'mcq', stage: 1, question: 'How many letters are in the Arabic alphabet?', questionHindi: 'अरबी वर्णमाला में कितने अक्षर हैं?', options: ['26', '28', '30', '24'], correctAnswer: '28', explanation: 'The Arabic alphabet has 28 letters.', explanationHindi: 'अरबी वर्णमाला में 28 अक्षर हैं।' },
    { id: 4, type: 'fill-blank', stage: 1, question: 'The letter ج is called ___', questionHindi: 'अक्षर ج को ___ कहते हैं', correctAnswer: 'Jeem', explanation: 'ج is called Jeem and sounds like "j" in "jam".', explanationHindi: 'ج को "जीम" कहते हैं और यह "ज" जैसे "जम" में सुनाई देता है।' },
    { id: 5, type: 'match', stage: 1, question: 'Match: The letter ك sounds like which English letter?', questionHindi: 'मिलाएँ: अक्षर ك किस अंग्रेज़ी अक्षर जैसा सुनाई देता है?', options: ['K', 'G', 'Q', 'C'], correctAnswer: 'K', explanation: 'ك (Kaf) sounds like "k" in "king".', explanationHindi: 'ك (काफ़) "क" जैसे "कम" में सुनाई देता है।' },

    // Stage 2: Words
    { id: 6, type: 'mcq', stage: 2, question: 'What does كِتَاب mean?', questionHindi: 'كِتَاب का क्या मतलब है?', options: ['Pen', 'Book', 'Door', 'House'], correctAnswer: 'Book', explanation: 'كِتَاب (Kitāb) means "Book". Its root ك-ت-ب relates to writing.', explanationHindi: 'كِتَاب (किताब) का मतलब है "किताब"। इसकी जड़ ك-ت-ب लिखने से जुड़ी है।' },
    { id: 7, type: 'mcq', stage: 2, question: 'What is the root of the word مَدْرَسَة (school)?', questionHindi: 'مَدْرَسَة (स्कूल) शब्द की जड़ क्या है?', options: ['م-د-ر', 'د-ر-س', 'م-ر-س', 'د-س-ر'], correctAnswer: 'د-ر-س', explanation: 'The root د-ر-س means "to study". مَدْرَسَة is the place of studying.', explanationHindi: 'जड़ د-ر-س का मतलब है "पढ़ना"। مَدْرَسَة पढ़ने की जगह है।' },
    { id: 8, type: 'fill-blank', stage: 2, question: 'مَسْجِد means ___ and comes from the root meaning "to prostrate"', questionHindi: 'مَسْجِد का मतलब ___ है और यह "सजदा करना" जड़ से आया है', correctAnswer: 'Mosque', explanation: 'مَسْجِد (Masjid) means Mosque. Root: س-ج-د (to prostrate).', explanationHindi: 'مَسْجِد (मस्जिद) का मतलब है मस्जिद। जड़: س-ج-د (सजदा करना)।' },

    // Stage 3: Sentences
    { id: 9, type: 'mcq', stage: 3, question: 'What does هَذَا كِتَابٌ mean?', questionHindi: 'هَذَا كِتَابٌ का क्या मतलब है?', options: ['This is a pen', 'This is a book', 'That is a book', 'Where is the book?'], correctAnswer: 'This is a book', explanation: 'هَذَا means "this" (masculine) and كِتَابٌ means "a book".', explanationHindi: 'هَذَا का मतलब है "यह" (मुज़क्कर) और كِتَابٌ का मतलब है "एक किताब"।' },
    { id: 10, type: 'mcq', stage: 3, question: 'Which word means "The" in Arabic?', questionHindi: 'अरबी में "The" का मतलब कौन सा शब्द है?', options: ['هَذَا', 'ال', 'مِنْ', 'فِي'], correctAnswer: 'ال', explanation: 'ال (Al) is the definite article meaning "The" in Arabic.', explanationHindi: 'ال (अल) अरबी में "The" (वो ख़ास) का मतलब देता है।' },

    // Stage 4: Islamic Content
    { id: 11, type: 'mcq', stage: 4, question: 'What does لَا إِلٰهَ إِلَّا اللهُ mean?', questionHindi: 'لَا إِلٰهَ إِلَّا اللهُ का क्या मतलब है?', options: ['Allah is Great', 'There is no god but Allah', 'Praise be to Allah', 'In the name of Allah'], correctAnswer: 'There is no god but Allah', explanation: 'This is the first part of the Kalima Tayyibah declaring the oneness of God.', explanationHindi: 'यह कलिमा तय्यिबा का पहला हिस्सा है जो अल्लाह की एकता (तौहीद) की गवाही देता है।' },
    { id: 12, type: 'fill-blank', stage: 4, question: 'بِسْمِ اللهِ means "In the ___ of Allah"', questionHindi: 'بِسْمِ اللهِ का मतलब है "अल्लाह के ___ से"', correctAnswer: 'name', explanation: 'بِسْمِ means "In the name of". We say this before starting anything.', explanationHindi: 'بِسْمِ का मतलब है "के नाम से"। हम कोई भी काम शुरू करने से पहले यह कहते हैं।' },
];

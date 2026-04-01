import { ConversationPhrase } from '../types';

export const conversationPhrases: ConversationPhrase[] = [
    { id: 1, category: 'Greetings', arabic: 'السَّلَامُ عَلَيْكُمْ', transliteration: 'As-salāmu ʿalaykum', english: 'Peace be upon you', hindi: 'आप पर सलामती हो', context: 'Universal Islamic greeting used at any time' },
    { id: 2, category: 'Greetings', arabic: 'وَعَلَيْكُمُ السَّلَام', transliteration: 'Wa ʿalaykumus-salām', english: 'And peace be upon you too', hindi: 'और आप पर भी सलामती हो', context: 'Reply to As-salamu alaykum' },
    { id: 3, category: 'Greetings', arabic: 'كَيْفَ حَالُكَ؟', transliteration: 'Kayfa ḥāluka?', english: 'How are you? (to male)', hindi: 'आप कैसे हैं? (पुरुष से)', context: 'Asking about wellbeing' },
    { id: 4, category: 'Greetings', arabic: 'كَيْفَ حَالُكِ؟', transliteration: 'Kayfa ḥāluki?', english: 'How are you? (to female)', hindi: 'आप कैसी हैं? (स्त्री से)', context: 'Asking about wellbeing' },
    { id: 5, category: 'Greetings', arabic: 'الحَمْدُ لِلَّهِ بِخَيْرٍ', transliteration: 'Al-ḥamdu lillāhi bikhayr', english: 'Praise be to Allah, I am fine', hindi: 'अल्लाह का शुक्र है, मैं ठीक हूँ', context: 'Common response to how are you' },
    { id: 6, category: 'Courtesy', arabic: 'شُكْرًا', transliteration: 'Shukran', english: 'Thank you', hindi: 'शुक्रिया', context: 'Expressing gratitude' },
    { id: 7, category: 'Courtesy', arabic: 'عَفْوًا', transliteration: 'ʿAfwan', english: 'You are welcome / Excuse me', hindi: 'कोई बात नहीं / माफ़ कीजिए', context: 'Response to thank you or seeking attention' },
    { id: 8, category: 'Courtesy', arabic: 'مِنْ فَضْلِكَ', transliteration: 'Min faḍlika', english: 'Please (to male)', hindi: 'कृपया (पुरुष से)', context: 'Polite request' },
    { id: 9, category: 'Introduction', arabic: 'مَا اسْمُكَ؟', transliteration: 'Mā ismuka?', english: 'What is your name? (to male)', hindi: 'आपका नाम क्या है? (पुरुष से)', context: 'Asking someone\'s name' },
    { id: 10, category: 'Introduction', arabic: 'اِسْمِي...', transliteration: 'Ismī...', english: 'My name is...', hindi: 'मेरा नाम है...', context: 'Introducing yourself' },
    { id: 11, category: 'Daily', arabic: 'أُرِيدُ مَاءً', transliteration: 'Urīdu māʾan', english: 'I want water', hindi: 'मुझे पानी चाहिए', context: 'Requesting water' },
    { id: 12, category: 'Daily', arabic: 'أَيْنَ المَسْجِدُ؟', transliteration: 'Ayna al-masjidu?', english: 'Where is the mosque?', hindi: 'मस्जिद कहाँ है?', context: 'Asking for directions' },
    { id: 13, category: 'Farewell', arabic: 'مَعَ السَّلَامَة', transliteration: 'Maʿas-salāmah', english: 'Goodbye (with safety)', hindi: 'अल्लाह हाफ़िज़/ख़ुदा हाफ़िज़', context: 'Saying goodbye' },
    { id: 14, category: 'Farewell', arabic: 'إِلَى اللِّقَاء', transliteration: 'Ilal-liqāʾ', english: 'Until we meet again', hindi: 'फिर मिलेंगे', context: 'Saying see you later' },
    { id: 15, category: 'Religious', arabic: 'جَزَاكَ اللهُ خَيْرًا', transliteration: 'Jazāk Allāhu khayran', english: 'May Allah reward you with good', hindi: 'अल्लाह आपको अच्छा बदला दे', context: 'Thanking someone in Islamic way' },
];

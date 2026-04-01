'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useEffect, useState } from 'react';
import { getProgress } from '@/lib/progress';
import { UserProgress } from '@/lib/types';

const stages = [
  { num: 1, title: 'Arabic Letters', titleAr: 'الحروف العربية', titleHi: 'अरबी अक्षर', desc: 'Learn all 28 Arabic letters — recognition, pronunciation, and writing forms', icon: '✍️', href: '/letters', color: 'from-green-500 to-emerald-600' },
  { num: 2, title: 'Word Formation', titleAr: 'تكوين الكلمات', titleHi: 'शब्द निर्माण', desc: 'Build vocabulary through root words, patterns, and meanings', icon: '📝', href: '/words', color: 'from-blue-500 to-indigo-600' },
  { num: 3, title: 'Sentence Construction', titleAr: 'بناء الجمل', titleHi: 'वाक्य निर्माण', desc: 'Learn grammar basics and form meaningful Arabic sentences', icon: '📖', href: '/grammar', color: 'from-purple-500 to-violet-600' },
  { num: 4, title: 'Islamic Content', titleAr: 'المحتوى الإسلامي', titleHi: 'इस्लामी सामग्री', desc: 'Ayatul Kursi, Surah Yaseen, Sunnah Duas with word-by-word meaning', icon: '🕌', href: '/islamic', color: 'from-amber-500 to-orange-600' },
  { num: 5, title: 'Stories of Prophets', titleAr: 'قصص الأنبياء', titleHi: 'अंबिया के क़िस्से', desc: 'Lives of 25 Prophets from Adam to Muhammad ﷺ — purpose, strengths, and trials', icon: '📜', href: '/prophets', color: 'from-indigo-500 to-purple-600' },
  { num: 6, title: 'Miracles of Islam & Quran', titleAr: 'معجزات الإسلام', titleHi: 'इस्लाम के मोजिज़े', desc: 'Scientific, linguistic, numerical and prophetic miracles that prove the divine origin of the Quran', icon: '✨', href: '/miracles', color: 'from-rose-500 to-pink-600' },
  { num: 7, title: 'Communication', titleAr: 'المحادثة', titleHi: 'बातचीत', desc: 'Practice basic Arabic conversation for daily use', icon: '💬', href: '/conversation', color: 'from-teal-500 to-cyan-600' },
];

export default function HomePage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="gradient-green text-white pattern-bg">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-16 md:py-24 text-center">
          <div className="arabic-text text-2xl sm:text-4xl md:text-6xl mb-3 sm:mb-4 opacity-90">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</div>
          <p className="text-xs sm:text-sm md:text-base opacity-75 mb-4 sm:mb-6">In the name of Allah, the Most Gracious, the Most Merciful</p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 sm:mb-4">Learn Arabic from Scratch</h1>
          <p className="text-sm sm:text-lg md:text-xl opacity-90 mb-1 sm:mb-2">अरबी सीखें शुरू से | تعلم العربية من الصفر</p>
          <p className="text-xs sm:text-base opacity-75 max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            A step-by-step journey from Arabic letters to meaningful communication.
            With pronunciation, Hindi &amp; English meanings, and Islamic context.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4 sm:px-0">
            <Link href="/letters" className="bg-white text-[var(--color-primary-dark)] px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors text-base sm:text-lg text-center">
              Start Learning →
            </Link>
            <Link href="/quiz" className="border-2 border-white text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors text-base sm:text-lg text-center">
              Take a Quiz
            </Link>
          </div>
        </div>
      </section>

      {/* Progress Summary */}
      {progress && progress.xp > 0 && (
        <section className="max-w-7xl mx-auto px-4 -mt-6 sm:-mt-8 relative z-10">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { val: progress.level, label: 'Level', color: 'text-[var(--color-primary)]' },
              { val: progress.xp, label: 'XP Earned', color: 'text-[var(--color-gold)]' },
              { val: progress.completedLessons.length, label: 'Lessons Done', color: 'text-purple-600' },
              { val: progress.badges.length, label: 'Badges', color: 'text-orange-600' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className={`text-2xl sm:text-3xl font-bold ${s.color}`}>{s.val}</div>
                <div className="text-xs sm:text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Learning Path */}
      <section className="max-w-7xl mx-auto px-4 py-10 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-2">Your Learning Path</h2>
        <p className="text-center text-gray-500 text-sm sm:text-base mb-8 sm:mb-10">سیکھنے کا راستہ | सीखने का रास्ता</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {stages.map((stage) => (
            <Link key={stage.num} href={stage.href}>
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100 h-full">
                <div className={`bg-gradient-to-r ${stage.color} p-3 sm:p-4 text-white`}>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl sm:text-3xl">{stage.icon}</span>
                    <span className="bg-white/20 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm">Stage {stage.num}</span>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-semibold mb-1">{stage.title}</h3>
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-2">
                    <span className="arabic-text text-xs sm:text-sm text-[var(--color-arabic)]">{stage.titleAr}</span>
                    <span className="text-xs sm:text-sm text-orange-700">• {stage.titleHi}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">{stage.desc}</p>
                </div>
              </div>
            </Link>
          ))}

          <Link href="/quiz">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100 h-full">
              <div className="bg-gradient-to-r from-rose-500 to-pink-600 p-3 sm:p-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-2xl sm:text-3xl">🧠</span>
                  <span className="bg-white/20 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm">Practice</span>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-semibold mb-1">Quizzes &amp; Practice</h3>
                <div className="flex gap-2 mb-2">
                  <span className="arabic-text text-xs sm:text-sm text-[var(--color-arabic)]">اختبار</span>
                  <span className="text-xs sm:text-sm text-orange-700">• अभ्यास</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">Test your knowledge with interactive quizzes and pronunciation practice</p>
              </div>
            </div>
          </Link>

          {/* Instructor Portal */}
          <a href="https://scholar-sparkle-web.lovable.app/" target="_blank" rel="noopener noreferrer">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden card-hover border-2 border-[var(--color-gold)] h-full relative">
              <div className="bg-gradient-to-r from-[var(--color-gold)] to-amber-500 p-3 sm:p-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-2xl sm:text-3xl">👨‍🏫</span>
                  <span className="bg-white/20 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm flex items-center gap-1">
                    Instructor
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-semibold mb-1">Instructor Portal</h3>
                <div className="flex gap-2 mb-2">
                  <span className="arabic-text text-xs sm:text-sm text-[var(--color-arabic)]">المعلم</span>
                  <span className="text-xs sm:text-sm text-orange-700">• शिक्षक पोर्टल</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">Access the Scholar Sparkle instructor dashboard for teaching tools and resources</p>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[var(--color-cream)] py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-8 sm:mb-10">Why Learn With Us?</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
            {[
              { icon: '🔊', title: 'Voice Learning', desc: 'Native Arabic pronunciation with Hindi & English' },
              { icon: '📚', title: 'Deep Meaning', desc: 'Word-by-word breakdown of Kalima, Dua, Hadith' },
              { icon: '🎮', title: 'Interactive', desc: 'Quizzes and gamification to keep you engaged' },
              { icon: '🌐', title: 'Trilingual', desc: 'Arabic with Hindi and English throughout' },
              { icon: '📱', title: 'All Devices', desc: 'Works on mobile, tablet, and desktop' },
              { icon: '🧠', title: 'Smart Progress', desc: 'Track your journey with XP, levels, badges' },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 text-center shadow-sm">
                <div className="text-2xl sm:text-4xl mb-2 sm:mb-3">{f.icon}</div>
                <h3 className="font-semibold text-sm sm:text-base mb-1 sm:mb-2">{f.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="gradient-green text-white py-6 sm:py-8 safe-bottom">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="arabic-text text-lg sm:text-xl mb-2">رَبِّ زِدْنِي عِلْمًا</div>
          <p className="text-xs sm:text-sm opacity-75">My Lord, increase me in knowledge (Quran 20:114)</p>
          <p className="text-xs sm:text-sm opacity-75 mt-1">ऐ मेरे रब! मेरे इल्म में इज़ाफ़ा फ़रमा</p>
          <p className="text-[10px] sm:text-xs opacity-50 mt-4">Arabic Learning Platform © 2026</p>
        </div>
      </footer>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const navLinks = [
    { href: '/', label: 'Home', labelAr: 'الرئيسية', external: false },
    { href: '/letters', label: 'Letters', labelAr: 'الحروف', external: false },
    { href: '/words', label: 'Words', labelAr: 'الكلمات', external: false },
    { href: '/grammar', label: 'Grammar', labelAr: 'القواعد', external: false },
    { href: '/islamic', label: 'Islamic', labelAr: 'الإسلامية', external: false },
    { href: '/prophets', label: 'Prophets', labelAr: 'الأنبياء', external: false },
    { href: '/miracles', label: 'Miracles', labelAr: 'المعجزات', external: false },
    { href: '/conversation', label: 'Conversation', labelAr: 'المحادثة', external: false },
    { href: '/quiz', label: 'Quiz', labelAr: 'اختبار', external: false },
    { href: '/progress', label: 'Progress', labelAr: 'التقدم', external: false },
    { href: 'https://scholar-sparkle-web.lovable.app/', label: 'Instructor', labelAr: 'المعلم', external: true },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <nav className="gradient-green text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-14 sm:h-16">
                    <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <span className="text-xl sm:text-2xl">📖</span>
                        <div className="leading-tight">
                            <span className="text-sm sm:text-lg font-semibold block">Arabic Learning</span>
                            <span className="arabic-text text-[10px] sm:text-sm block opacity-80 leading-none">تعلم العربية</span>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            link.external ? (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-2 rounded-lg text-sm transition-colors hover:bg-white/15 flex items-center gap-1 bg-white/10 font-medium"
                                >
                                    {link.label}
                                    <svg className="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            ) : (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-3 py-2 rounded-lg text-sm transition-colors
                  ${pathname === link.href ? 'bg-white/25 font-medium' : 'hover:bg-white/15'}`}
                                >
                                    {link.label}
                                </Link>
                            )
                        ))}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-white/20 active:bg-white/30"
                        aria-label="Toggle menu"
                        aria-expanded={isOpen}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile menu — full screen overlay */}
                {isOpen && (
                    <>
                        <div
                            className="lg:hidden fixed inset-0 top-14 sm:top-16 bg-black/30 z-40"
                            onClick={() => setIsOpen(false)}
                        />
                        <div className="lg:hidden fixed left-0 right-0 top-14 sm:top-16 bg-[var(--color-primary-dark)] z-50 animate-fade-in max-h-[calc(100dvh-3.5rem)] overflow-y-auto safe-bottom">
                            <div className="p-3">
                                {navLinks.map((link) => (
                                    link.external ? (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between px-4 py-3 rounded-xl mb-1 transition-colors active:bg-white/20 hover:bg-white/10 bg-white/5"
                                        >
                                            <span className="flex items-center gap-2">
                                                {link.label}
                                                <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </span>
                                            <span className="arabic-text text-xs opacity-60">{link.labelAr}</span>
                                        </a>
                                    ) : (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className={`flex items-center justify-between px-4 py-3 rounded-xl mb-1 transition-colors active:bg-white/20
                      ${pathname === link.href ? 'bg-white/20 font-medium' : 'hover:bg-white/10'}`}
                                        >
                                            <span>{link.label}</span>
                                            <span className="arabic-text text-xs opacity-60">{link.labelAr}</span>
                                        </Link>
                                    )
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </nav>
    );
}

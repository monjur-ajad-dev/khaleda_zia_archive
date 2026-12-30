// components/Header.js
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { navLinks, headerCta, siteMeta } from '../data';

const Header = ({ onOpenSaleModal }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    return (
        <header className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ease-out ${isScrolled ? 'py-2.5 bg-white/95 backdrop-blur-2xl shadow-lg border-b border-black/5' : 'py-3 sm:py-4'}`}>
            <div className="container">
                <nav className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'bg-transparent px-1 sm:px-0' : 'bg-slate-900/55 backdrop-blur-xl px-4 sm:px-6 py-2 rounded-full border border-white/15 shadow-xl'}`}>
                    {/* Brand */}
                    <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group no-underline shrink-0">
                        <div className="text-2xl sm:text-3xl filter drop-shadow-[0_0_10px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                            {siteMeta.brandEmoji}
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className={`text-xs sm:text-sm font-black tracking-[1.5px] sm:tracking-[2px] uppercase transition-colors ${isScrolled ? 'text-royal' : 'text-white'}`}>{siteMeta.brandLabel}</span>
                            <span className="text-[10px] font-bold uppercase gold-gradient-text">{siteMeta.brandSubLabel}</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:block">
                        <ul className="flex items-center gap-1 list-none m-0 p-0">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        href={link.path}
                                        className={`group flex items-center gap-2 px-4 xl:px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 no-underline hover:-translate-y-0.5 ${
                                            router.pathname === link.path
                                                ? (isScrolled ? 'bg-royal text-white shadow-lg' : 'bg-white text-royal shadow-lg')
                                                : (isScrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white/85 hover:bg-white/10')
                                        }`}
                                    >
                                        <span className={`transition-all duration-300 ${router.pathname === link.path ? 'scale-100 opacity-100 w-auto' : 'scale-0 opacity-0 w-0 group-hover:scale-100 group-hover:opacity-100 group-hover:w-auto'}`}>
                                            {link.icon}
                                        </span>
                                        <span>{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2.5 sm:gap-3">
                        {onOpenSaleModal && (
                            <button
                                type="button"
                                onClick={onOpenSaleModal}
                                className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                                    isScrolled
                                        ? 'border-emerald-600/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                        : 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                                }`}
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                <span>ডোমেইন ও সাইট বিক্রয়</span>
                            </button>
                        )}

                        <Link href={headerCta.path} className="hidden sm:flex relative items-center justify-center px-5 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_20px_rgba(212,175,55,0.4)] shimmer-gold no-underline">
                            {headerCta.label}
                        </Link>

                        <button
                            type="button"
                            className="flex lg:hidden flex-col justify-center gap-1.5 w-9 h-9 bg-transparent border-none cursor-pointer z-[1001] p-1"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle Menu"
                            aria-expanded={isMenuOpen}
                        >
                            <span className={`w-full h-[2.5px] rounded-full transition-all duration-300 ${isMenuOpen ? 'translate-y-[4px] rotate-45 bg-white' : (isScrolled ? 'bg-royal' : 'bg-white')}`}></span>
                            <span className={`w-full h-[2.5px] rounded-full transition-all duration-300 ${isMenuOpen ? '-translate-y-[4px] -rotate-45 bg-white' : (isScrolled ? 'bg-royal' : 'bg-white')}`}></span>
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 z-[999] transition-all duration-500 lg:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                <div className="flex h-full">
                    <div
                        onClick={() => setIsMenuOpen(false)}
                        className={`hidden sm:block sm:flex-1 bg-slate-900/80 backdrop-blur-md transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    ></div>
                    <div className={`w-full sm:w-[75%] md:w-[60%] bg-slate-950 transition-transform duration-500 ease-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col justify-center px-8 sm:px-12 py-20 overflow-y-auto`}>
                        <nav aria-label="মোবাইল নেভিগেশন">
                            <ul className="list-none p-0 m-0 space-y-6 sm:space-y-8">
                                {navLinks.map((link, idx) => (
                                    <li
                                        key={link.path}
                                        className={`transition-all duration-500 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
                                        style={{ transitionDelay: `${0.1 + idx * 0.06}s` }}
                                    >
                                        <Link
                                            href={link.path}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="flex items-center gap-4 sm:gap-6 group no-underline"
                                        >
                                            <span className="text-xs sm:text-sm text-gold font-mono font-bold">0{idx + 1}</span>
                                            <span className={`text-2xl sm:text-4xl font-black transition-all duration-300 ${router.pathname === link.path ? 'text-gold pl-2' : 'text-white hover:text-gold hover:pl-2'}`}>
                                                {link.name}
                                            </span>
                                            <span className="text-xl sm:text-2xl text-gold opacity-0 -translate-x-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                            <Link
                                href={headerCta.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="btn-lux-primary text-center no-underline py-3.5 px-6 text-xs"
                            >
                                {headerCta.label}
                            </Link>
                            {onOpenSaleModal && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsMenuOpen(false);
                                        onOpenSaleModal();
                                    }}
                                    className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 py-3.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition-all cursor-pointer"
                                >
                                    💬 ডোমেইন ও সাইট বিক্রয় (+8801830261941)
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

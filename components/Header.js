// components/Header.js
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll);
        
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);

    const navLinks = [
        { name: 'হোম', path: '/', icon: '🏠' },
        { name: 'জীবনী', path: '/biography', icon: '📖' },
        { name: 'রাজনৈতিক জীবন', path: '/political-career', icon: '⚖️' },
        { name: 'গ্যালারি', path: '/gallery', icon: '🖼️' },
        { name: 'সংবাদ', path: '/news', icon: '📰' },
    ];

    return (
        <header className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ease-out ${isScrolled ? 'py-2 bg-white/95 backdrop-blur-2xl shadow-lg border-b border-black/5' : 'py-4'}`}>
            <div className="container">
                <nav className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'bg-transparent px-0' : 'bg-slate-900/40 backdrop-blur-xl px-6 py-2 rounded-full border border-white/10'}`}>
                    {/* Brand */}
                    <Link href="/" className="flex items-center gap-3 group no-underline">
                        <div className="text-3xl filter drop-shadow-[0_0_10px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                            🏛️
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className={`text-sm font-black tracking-[2px] uppercase transition-colors ${isScrolled ? 'text-royal' : 'text-white'}`}>আর্কাইভ</span>
                            <span className="text-[10px] font-bold uppercase gold-gradient-text">খালেদা জিয়া</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:block">
                        <ul className="flex items-center gap-1 list-none m-0 p-0">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link 
                                        href={link.path} 
                                        className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 no-underline hover:-translate-y-0.5 ${
                                            router.pathname === link.path 
                                            ? (isScrolled ? 'bg-royal text-white shadow-lg' : 'bg-white text-royal shadow-lg') 
                                            : (isScrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white/80 hover:bg-white/10')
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
                    <div className="flex items-center gap-4">
                        <Link href="/biography" className="hidden sm:flex relative items-center justify-center px-6 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_20px_rgba(212,175,55,0.4)] shimmer-gold no-underline">
                            আর্কাইভ দেখুন
                        </Link>
                        
                        <button 
                            className="flex lg:hidden flex-col justify-center gap-2 w-9 h-9 bg-transparent border-none cursor-pointer z-[1001]" 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle Menu"
                        >
                            <span className={`w-full h-[2.5px] rounded-full transition-all duration-400 ${isMenuOpen ? 'translate-y-[5px] rotate-45 bg-white' : (isScrolled ? 'bg-royal' : 'bg-white')}`}></span>
                            <span className={`w-full h-[2.5px] rounded-full transition-all duration-400 ${isMenuOpen ? '-translate-y-[5px] -rotate-45 bg-white' : (isScrolled ? 'bg-royal' : 'bg-white')}`}></span>
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 z-[999] transition-all duration-600 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                <div className="flex h-full">
                    <div className={`flex-1 bg-slate-900/80 backdrop-blur-md transition-transform duration-600 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}></div>
                    <div className={`flex-[1.5] bg-slate-950 transition-transform duration-600 ease-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex items-center pl-[10%]`}>
                        <nav>
                            <ul className="list-none p-0">
                                {navLinks.map((link, idx) => (
                                    <li 
                                        key={link.path} 
                                        className={`mb-10 transition-all duration-600 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} 
                                        style={{ transitionDelay: `${0.2 + idx * 0.1}s` }}
                                    >
                                        <Link 
                                            href={link.path} 
                                            onClick={() => setIsMenuOpen(false)}
                                            className={`flex items-center gap-6 group no-underline`}
                                        >
                                            <span className="text-sm text-gold font-mono font-bold">0{idx + 1}</span>
                                            <span className={`text-4xl md:text-6xl font-black uppercase transition-all duration-300 ${router.pathname === link.path ? 'text-gold pl-4' : 'text-white hover:text-gold hover:pl-4'}`}>
                                                {link.name}
                                            </span>
                                            <span className="text-3xl text-gold opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
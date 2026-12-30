// components/Footer.js
import { useState } from 'react';
import Link from 'next/link';
import { siteMeta, footerLinks, socialLinks, newsletter } from '../data';

const Footer = ({ onOpenSaleModal }) => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
    };

    return (
        <footer className="relative bg-slate-950 text-white pt-16 sm:pt-24 pb-10 overflow-hidden">
            {/* Top Border Gradient */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light"></div>

            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 mb-14 sm:mb-20">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3.5 mb-6 no-underline group">
                            <span className="text-4xl sm:text-5xl gold-gradient-text transition-transform duration-300 group-hover:scale-110">{siteMeta.brandEmoji}</span>
                            <div className="flex flex-col">
                                <h2 className="text-xl sm:text-2xl font-black text-white m-0">বেগম খালেদা জিয়া</h2>
                                <p className="text-[10px] font-bold uppercase tracking-widest gold-gradient-text m-0">{siteMeta.tagline}</p>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
                            {siteMeta.intro}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {socialLinks.map((social) => (
                                <a key={social.code} href={social.href} aria-label={social.name} className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/5 flex items-center justify-center text-gold font-black text-xs sm:text-sm no-underline transition-all duration-300 border border-white/10 hover:bg-gradient-to-br hover:from-gold-dark hover:to-gold-light hover:text-black hover:-translate-y-1">
                                    {social.code}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="lg:col-span-2 grid grid-cols-2 gap-8 sm:gap-10">
                        {[footerLinks.archive, footerLinks.support].map((column) => (
                            <div key={column.heading}>
                                <h3 className="text-base sm:text-lg font-black text-white mb-6 uppercase tracking-widest">{column.heading}</h3>
                                <ul className="list-none p-0 m-0 space-y-3.5">
                                    {column.items.map((link) => (
                                        <li key={link.name}>
                                            <Link href={link.path} className="text-slate-400 no-underline text-sm sm:text-base transition-all duration-300 hover:text-gold hover:translate-x-1 inline-block">
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Newsletter & Sale Inquiry */}
                    <div className="lg:col-span-1 space-y-6">
                        <div>
                            <h3 className="text-base sm:text-lg font-black text-white mb-4 uppercase tracking-widest">{newsletter.footerHeading}</h3>
                            <p className="text-slate-400 text-sm mb-5">{newsletter.footerBody}</p>
                            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (subscribed) setSubscribed(false);
                                    }}
                                    placeholder="ইমেইল ঠিকানা"
                                    className="bg-white/5 border border-white/10 p-3.5 rounded-xl text-sm text-white outline-none transition-all duration-300 focus:border-gold"
                                />
                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-gold-dark to-gold-light text-black p-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/20 active:scale-95 cursor-pointer"
                                >
                                    {newsletter.footerCta}
                                </button>
                                {subscribed && (
                                    <p className="text-xs text-emerald-400 font-bold">ধন্যবাদ! আপনার অনুরোধ গ্রহণ করা হয়েছে।</p>
                                )}
                            </form>
                        </div>

                        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                            <p className="text-xs font-bold text-emerald-300 mb-1">প্রজেক্ট, ডোমেইন ও ওয়েবসাইট বিক্রয়</p>
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                                <a
                                    href="https://wa.me/8801830261941"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-black text-white hover:text-emerald-300 transition-colors no-underline font-mono"
                                >
                                    💬 +8801830261941
                                </a>
                                {onOpenSaleModal && (
                                    <button
                                        type="button"
                                        onClick={onOpenSaleModal}
                                        className="text-[11px] font-bold text-gold hover:underline bg-transparent border-none p-0 cursor-pointer"
                                    >
                                        বিস্তারিত →
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs sm:text-sm font-medium text-center md:text-left">
                    <div className="copyright">
                        © {new Date().getFullYear()} {siteMeta.copyrightHolder}। সর্বস্বত্ব সংরক্ষিত।
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                        {footerLinks.legal.map((link) => (
                            <Link key={link.name} href={link.path} className="text-slate-500 no-underline hover:text-white transition-colors">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

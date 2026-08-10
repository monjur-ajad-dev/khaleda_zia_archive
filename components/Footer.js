// components/Footer.js
import Link from 'next/link';
import { siteMeta, footerLinks, socialLinks, newsletter } from '../data';

const Footer = () => {
    return (
        <footer className="relative bg-slate-950 text-white pt-24 pb-10 overflow-hidden">
            {/* Top Border Gradient */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light"></div>
            
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-4 mb-8 no-underline group">
                            <span className="text-5xl gold-gradient-text transition-transform duration-300 group-hover:scale-110">{siteMeta.brandEmoji}</span>
                            <div className="flex flex-col">
                                <h2 className="text-2xl font-black text-white m-0">বেগম খালেদা জিয়া</h2>
                                <p className="text-[10px] font-bold uppercase tracking-widest gold-gradient-text m-0">{siteMeta.tagline}</p>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-base leading-loose mb-10">
                            {siteMeta.intro}
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map(social => (
                                <a key={social.code} href={social.href} aria-label={social.name} className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-gold font-black text-sm no-underline transition-all duration-300 border border-white/10 hover:bg-gradient-to-br hover:from-gold-dark hover:to-gold-light hover:text-black hover:-translate-y-1">
                                    {social.code}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="lg:col-span-2 grid grid-cols-2 gap-10">
                        {[footerLinks.archive, footerLinks.support].map((column) => (
                            <div key={column.heading}>
                                <h3 className="text-lg font-black text-white mb-8 uppercase tracking-widest">{column.heading}</h3>
                                <ul className="list-none p-0 m-0 space-y-4">
                                    {column.items.map((link) => (
                                        <li key={link.name}>
                                            <Link href={link.path} className="text-slate-400 no-underline text-base transition-all duration-300 hover:text-gold hover:translate-x-2 inline-block">
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-1">
                        <h3 className="text-lg font-black text-white mb-8 uppercase tracking-widest">{newsletter.footerHeading}</h3>
                        <p className="text-slate-400 mb-8">{newsletter.footerBody}</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="ইমেইল ঠিকানা"
                                className="bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none transition-all duration-300 focus:border-gold"
                            />
                            <button
                                type="button"
                                className="bg-gradient-to-r from-gold-dark to-gold-light text-black p-4 rounded-xl font-black uppercase tracking-widest transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold/20 active:scale-95"
                            >
                                {newsletter.footerCta}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
                    <div className="copyright">
                        © {new Date().getFullYear()} {siteMeta.copyrightHolder}। সর্বস্বত্ব সংরক্ষিত।
                    </div>
                    <div className="flex gap-8">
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
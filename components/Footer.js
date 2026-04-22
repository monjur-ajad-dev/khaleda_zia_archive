// components/Footer.js
import Link from 'next/link';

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
                            <span className="text-5xl gold-gradient-text transition-transform duration-300 group-hover:scale-110">🏛️</span>
                            <div className="flex flex-col">
                                <h2 className="text-2xl font-black text-white m-0">বেগম খালেদা জিয়া</h2>
                                <p className="text-[10px] font-bold uppercase tracking-widest gold-gradient-text m-0">ঐতিহাসিক ডিজিটাল আর্কাইভ</p>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-base leading-loose mb-10">
                            বাংলাদেশের প্রথম নারী প্রধানমন্ত্রীর জীবন, রাজনৈতিক সংগ্রাম এবং রাষ্ট্রনায়কত্বের এক প্রামাণ্য ডিজিটাল সংগ্রহশালা। সত্য ও ইতিহাসের সন্ধানে আমাদের এই ক্ষুদ্র প্রয়াস।
                        </p>
                        <div className="flex gap-3">
                            {['FB', 'TW', 'YT', 'IN'].map(s => (
                                <a key={s} href="#" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-gold font-black text-sm no-underline transition-all duration-300 border border-white/10 hover:bg-gradient-to-br hover:from-gold-dark hover:to-gold-light hover:text-black hover:-translate-y-1">
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="lg:col-span-2 grid grid-cols-2 gap-10">
                        <div>
                            <h3 className="text-lg font-black text-white mb-8 uppercase tracking-widest">আর্কাইভ</h3>
                            <ul className="list-none p-0 m-0 space-y-4">
                                {[
                                    { n: 'পূর্ণ জীবনী', p: '/biography' },
                                    { n: 'রাজনৈতিক ইতিহাস', p: '/political-career' },
                                    { n: 'আলোকচিত্র', p: '/gallery' },
                                    { n: 'সংবাদ সংগ্রহ', p: '/news' }
                                ].map((link) => (
                                    <li key={link.n}>
                                        <Link href={link.p} className="text-slate-400 no-underline text-base transition-all duration-300 hover:text-gold hover:translate-x-2 inline-block">
                                            {link.n}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-black text-white mb-8 uppercase tracking-widest">সহযোগিতা</h3>
                            <ul className="list-none p-0 m-0 space-y-4">
                                {['তথ্য প্রদান', 'গবেষণা সাহায্য', 'আর্কাইভ নীতি', 'যোগাযোগ'].map((link) => (
                                    <li key={link}>
                                        <Link href="#" className="text-slate-400 no-underline text-base transition-all duration-300 hover:text-gold hover:translate-x-2 inline-block">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-1">
                        <h3 className="text-lg font-black text-white mb-8 uppercase tracking-widest">নিউজলেটার</h3>
                        <p className="text-slate-400 mb-8">নতুন তথ্য ও ছবি যুক্ত হলে জানতে সাবস্ক্রাইব করুন।</p>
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
                                যুক্ত হন
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
                    <div className="copyright">
                        © {new Date().getFullYear()} বেগম খালেদা জিয়া আর্কাইভ। সর্বস্বত্ব সংরক্ষিত।
                    </div>
                    <div className="flex gap-8">
                        <Link href="#" className="text-slate-500 no-underline hover:text-white transition-colors">গোপনীয়তা নীতি</Link>
                        <Link href="#" className="text-slate-500 no-underline hover:text-white transition-colors">ব্যবহারের শর্তাবলি</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
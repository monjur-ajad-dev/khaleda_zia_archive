// pages/news.js
import { useState } from 'react';
import Layout from '../components/Layout';
import { newsIntro, newsPagination, newsletter, sortedNews } from '../data';

/** পেজিনেশনের জন্য বাংলা সংখ্যা। */
const toBanglaDigits = (value) =>
    String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);

const NewsPage = () => {
    const [expandedSlug, setExpandedSlug] = useState(null);
    const pageNumbers = Array.from({ length: newsPagination.totalPages }, (_, i) => i + 1);

    return (
        <Layout
            title="সংবাদ ও আপডেট"
            description="বেগম খালেদা জিয়া আর্কাইভের সাম্প্রতিক সংবাদ এবং ঐতিহাসিক খবরের সংগ্রহ।"
        >
            {/* News Hero */}
            <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-8 animate-in fade-in slide-in-from-top-10 duration-700">
                        {newsIntro.heading} <span className="gold-gradient-text">{newsIntro.headingHighlight}</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-slate-500 leading-relaxed">
                        {newsIntro.body}
                    </p>
                </div>
            </section>

            {/* News List */}
            <section className="py-20 bg-white">
                <div className="container">
                    <div className="max-w-5xl mx-auto space-y-12">
                        {sortedNews.map((news, idx) => (
                            <article key={news.slug} className="group relative bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-700" style={{ transitionDelay: `${idx * 0.1}s` }}>
                                <div className="flex flex-col md:flex-row gap-8 md:gap-12 p-6 md:p-10">
                                    <div className="w-full md:w-2/5 h-64 md:h-80 overflow-hidden rounded-3xl shadow-lg">
                                        <img src={news.image} alt={news.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center py-4">
                                        <div className="flex items-center gap-4 mb-6">
                                            <span className="px-5 py-1.5 bg-royal/10 text-royal rounded-full text-xs font-black uppercase tracking-widest">
                                                {news.category}
                                            </span>
                                            <span className="text-slate-400 text-sm font-bold font-mono">{news.date}</span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-black mb-6 text-slate-900 group-hover:text-royal transition-colors leading-tight">
                                            {news.title}
                                        </h2>
                                        <p className="text-base sm:text-lg text-slate-500 leading-relaxed mb-6 sm:mb-8">
                                            {news.excerpt}
                                        </p>
                                        {expandedSlug === news.slug && (
                                            <div className="mb-6 rounded-2xl bg-slate-50 border border-slate-200/70 p-4 text-sm text-slate-600 leading-relaxed">
                                                এই ঐতিহাসিক সংবাদ প্রতিবেদনটি আর্কাইভের {news.category} বিভাগে সংরক্ষিত রয়েছে (তারিখ: {news.date})। পূর্ণাঙ্গ দলিল ও গবেষণার জন্য আর্কাইভের সাথে যুক্ত থাকুন।
                                            </div>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setExpandedSlug(expandedSlug === news.slug ? null : news.slug)}
                                            className="flex items-center gap-3 text-royal font-black uppercase tracking-widest text-sm hover:gap-6 transition-all no-underline bg-transparent border-none p-0 cursor-pointer"
                                        >
                                            {expandedSlug === news.slug ? 'সংক্ষিপ্ত করুন' : 'বিস্তারিত পড়ুন'} <span className="text-xl">{expandedSlug === news.slug ? '↑' : '→'}</span>
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-24 flex justify-center gap-4">
                        <button
                            disabled={newsPagination.currentPage === 1}
                            className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 disabled:cursor-not-allowed flex items-center justify-center text-xl"
                        >
                            ←
                        </button>
                        {pageNumbers.map((page) => (
                            <button
                                key={page}
                                className={`w-14 h-14 rounded-full flex items-center justify-center font-black text-lg transition-all duration-300 ${
                                    page === newsPagination.currentPage
                                        ? 'bg-royal text-white shadow-xl'
                                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-royal hover:text-white hover:border-royal'
                                }`}
                            >
                                {toBanglaDigits(page)}
                            </button>
                        ))}
                        <button className="w-14 h-14 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-royal hover:text-white hover:border-royal transition-all duration-300 flex items-center justify-center text-xl">→</button>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-royal/10 blur-[100px] rounded-full"></div>
                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto p-12 md:p-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[50px] text-center">
                        <h2 className="text-3xl md:text-5xl font-black mb-8 gold-gradient-text">{newsletter.pageHeading}</h2>
                        <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">{newsletter.pageBody}</p>
                        <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder={newsletter.placeholder}
                                className="flex-1 px-8 py-5 rounded-full bg-white/5 border border-white/10 text-white outline-none transition-all duration-300 focus:border-gold focus:bg-white/10"
                            />
                            <button type="button" className="btn-lux-primary whitespace-nowrap">{newsletter.pageCta}</button>
                        </form>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default NewsPage;

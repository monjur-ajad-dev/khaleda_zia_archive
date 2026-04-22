// pages/news.js
import Layout from '../components/Layout';

const NewsPage = () => {
    const newsList = [
        {
            date: '৩০শে ডিসেম্বর, ২০২৫',
            title: 'বেগম খালেদা জিয়ার জীবনাবসান: এক যুগের অবসান',
            category: 'জাতীয়',
            excerpt: 'দীর্ঘ অসুস্থতার পর ঢাকার এভারকেয়ার হাসপাতালে শেষ নিঃশ্বাস ত্যাগ করেন দেশনেত্রী বেগম খালেদা জিয়া। তাঁর মৃত্যুতে সারা দেশে শোকের ছায়া নেমে এসেছে।',
            image: '/images/khaleda-zia-portrait.jpg'
        },
        {
            date: '৩১শে ডিসেম্বর, ২০২৫',
            title: 'রাষ্ট্রীয় মর্যাদায় দাফন সম্পন্ন',
            category: 'জাতীয়',
            excerpt: 'লাখো মানুষের অংশগ্রহণে বেগম খালেদা জিয়ার জানাজা এবং দাফন সম্পন্ন হয়েছে। তাঁর ইচ্ছানুযায়ী তাঁকে পারিবারিক কবরস্থানে সমাহিত করা হয়।',
            image: '/images/khaleda-zia-oath.jpg'
        },
        {
            date: '১লা জানুয়ারি, ২০২৬',
            title: 'তারেক রহমান বিএনপির নতুন চেয়ারম্যান',
            category: 'দলীয়',
            excerpt: 'বেগম খালেদা জিয়ার মৃত্যুর পর দলের গঠনতন্ত্র অনুযায়ী ভারপ্রাপ্ত চেয়ারম্যান তারেক রহমান পূর্ণকালীন চেয়ারম্যান হিসেবে দায়িত্ব গ্রহণ করেছেন।',
            image: '/images/khaleda-zia-portrait.jpg'
        },
        {
            date: '৫ই আগস্ট, ২০২৪',
            title: 'ঐতিহাসিক বিজয় ও খালেদা জিয়ার মুক্তি',
            category: 'জাতীয়',
            excerpt: 'ছাত্র-জনতার গণঅভ্যুত্থানের পর বেগম খালেদা জিয়া কারাগার থেকে মুক্তি লাভ করেন এবং বীরের বেশে ঘরে ফিরে আসেন।',
            image: '/images/khaleda-zia-oath.jpg'
        }
    ];

    return (
        <Layout 
            title="সংবাদ ও আপডেট" 
            description="বেগম খালেদা জিয়া আর্কাইভের সাম্প্রতিক সংবাদ এবং ঐতিহাসিক খবরের সংগ্রহ।"
        >
            {/* News Hero */}
            <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-8 animate-in fade-in slide-in-from-top-10 duration-700">
                        সংবাদ ও <span className="gold-gradient-text">আর্কাইভ</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-slate-500 leading-relaxed">
                        সাম্প্রতিক ঘটনাবলি এবং অতীতে প্রকাশিত সংবাদের এক ডিজিটাল সংকলন।
                    </p>
                </div>
            </section>

            {/* News List */}
            <section className="py-20 bg-white">
                <div className="container">
                    <div className="max-w-5xl mx-auto space-y-12">
                        {newsList.map((news, idx) => (
                            <article key={idx} className="group relative bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-700" style={{ transitionDelay: `${idx * 0.1}s` }}>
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
                                        <p className="text-lg text-slate-500 leading-relaxed mb-8">
                                            {news.excerpt}
                                        </p>
                                        <button className="flex items-center gap-3 text-royal font-black uppercase tracking-widest text-sm hover:gap-6 transition-all no-underline">
                                            বিস্তারিত পড়ুন <span className="text-xl">→</span>
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-24 flex justify-center gap-4">
                        <button className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 cursor-not-allowed flex items-center justify-center text-xl">←</button>
                        <button className="w-14 h-14 rounded-full bg-royal text-white shadow-xl flex items-center justify-center font-black text-lg">১</button>
                        <button className="w-14 h-14 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-royal hover:text-white hover:border-royal transition-all duration-300 flex items-center justify-center font-black text-lg">২</button>
                        <button className="w-14 h-14 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-royal hover:text-white hover:border-royal transition-all duration-300 flex items-center justify-center text-xl">→</button>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-royal/10 blur-[100px] rounded-full"></div>
                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto p-12 md:p-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[50px] text-center">
                        <h2 className="text-3xl md:text-5xl font-black mb-8 gold-gradient-text">আর্কাইভ আপডেটের জন্য সাবস্ক্রাইব করুন</h2>
                        <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">নতুন কোনো তথ্য বা দুর্লভ আলোকচিত্র যোগ করা হলে সাথে সাথে আপনাকে জানিয়ে দেওয়া হবে।</p>
                        <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                            <input 
                                type="email" 
                                placeholder="আপনার ইমেইল ঠিকানা" 
                                className="flex-1 px-8 py-5 rounded-full bg-white/5 border border-white/10 text-white outline-none transition-all duration-300 focus:border-gold focus:bg-white/10"
                            />
                            <button type="button" className="btn-lux-primary whitespace-nowrap">সাবস্ক্রাইব</button>
                        </form>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default NewsPage;
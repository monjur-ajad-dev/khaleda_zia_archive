// pages/political-career.js
import Layout from '../components/Layout';

const PoliticalCareerPage = () => {
    const timelineData = [
        {
            year: '১৯৮২',
            title: 'রাজনীতিতে যাত্রা শুরু',
            desc: 'স্বামী জিয়াউর রহমানের মৃত্যুর পর দলের চরম সংকটে তিনি রাজনীতিতে সক্রিয় হন এবং দলের দায়িত্ব গ্রহণ করেন।',
            icon: '🚩'
        },
        {
            year: '১৯৮৪',
            title: 'বিএনপি চেয়ারপার্সন',
            desc: 'বিনা প্রতিদ্বন্দ্বিতায় বিএনপির চেয়ারপার্সন নির্বাচিত হন এবং আমৃত্যু এই পদে বহাল ছিলেন।',
            icon: '👑'
        },
        {
            year: '১৯৯০',
            title: 'স্বৈরাচার বিরোধী আন্দোলন',
            desc: 'সামরিক শাসক এইচ এম এরশাদের বিরুদ্ধে দীর্ঘ ৮ বছরের আপসহীন আন্দোলনে নেতৃত্ব দেন।',
            icon: '✊'
        },
        {
            year: '১৯৯১',
            title: 'প্রথম নারী প্রধানমন্ত্রী',
            desc: 'নির্বাচনে জয়লাভ করে বাংলাদেশের ইতিহাসে প্রথম এবং মুসলিম বিশ্বের দ্বিতীয় নারী প্রধানমন্ত্রী হিসেবে শপথ নেন।',
            icon: '🏛️'
        },
        {
            year: '২০০১',
            title: 'পুনরায় ক্ষমতায় প্রত্যাবর্তন',
            desc: 'চার দলীয় জোটের নেতৃত্বে বিপুল ম্যান্ডেট নিয়ে দ্বিতীয়বারের মতো পূর্ণ মেয়াদে প্রধানমন্ত্রী নির্বাচিত হন।',
            icon: '🗳️'
        },
        {
            year: '২০১৮',
            title: 'কারাবরণ ও রাজনৈতিক চ্যালেঞ্জ',
            desc: 'দুর্নীতির মিথ্যা মামলায় তাঁকে কারাগারে পাঠানো হয়, যা দেশে-বিদেশে ব্যাপক সমালোচিত হয়।',
            icon: '⛓️'
        },
        {
            year: '২০২৪',
            title: 'মুক্তি ও নতুন সূর্য',
            desc: '৫ই আগস্টের ছাত্র-জনতার বিপ্লবের পর তিনি মুক্তি লাভ করেন এবং সকল অভিযোগ থেকে অব্যাহতি পান।',
            icon: '🕊️'
        },
        {
            year: '২০২৫',
            title: 'বিদায় ও উত্তরাধিকার',
            desc: '৩০শে ডিসেম্বর তাঁর মহাপ্রয়াণ ঘটে। তাঁর মৃত্যুর পর তারেক রহমান দলের নেতৃত্বে স্থলাভিষিক্ত হন।',
            icon: '✨'
        }
    ];

    const electoralSuccess = [
        { seat: 'বগুড়া-৬', result: 'বিজয়ী', years: '১৯৯১, ১৯৯৬, ২০০১, ২০০৮' },
        { seat: 'ফেনী-১', result: 'বিজয়ী', years: '১৯৯১, ১৯৯৬, ২০০১, ২০০৮' },
        { seat: 'লক্ষ্মীপুর-২', result: 'বিজয়ী', years: '১৯৯১' },
        { seat: 'চট্টগ্রাম-১', result: 'বিজয়ী', years: '১৯৯১' }
    ];

    return (
        <Layout 
            title="রাজনৈতিক জীবন" 
            description="বেগম খালেদা জিয়ার বর্ণাঢ্য রাজনৈতিক জীবন এবং সংগ্রামের ইতিহাস।"
        >
            {/* Career Hero */}
            <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-8 animate-in fade-in slide-in-from-top-10 duration-700">
                        রাজনৈতিক <span className="gold-gradient-text">পরিক্রমা</span>
                    </h1>
                    <p className="max-w-3xl mx-auto text-xl text-slate-500 leading-relaxed">
                        ৪০ বছরেরও বেশি সময়ের দীর্ঘ রাজনৈতিক জীবন, সংগ্রাম এবং দেশ গঠনের এক প্রামাণ্য ইতিহাস।
                    </p>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-royal via-gold to-royal -translate-x-1/2 hidden md:block"></div>
                    
                    <div className="space-y-24">
                        {timelineData.map((item, idx) => (
                            <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-20 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                {/* Connector Dot */}
                                <div className="absolute left-1/2 top-8 w-6 h-6 bg-white border-4 border-gold rounded-full -translate-x-1/2 z-10 hidden md:block shadow-[0_0_20px_rgba(212,175,55,0.5)]"></div>
                                
                                <div className="w-full md:w-1/2 animate-in fade-in slide-in-from-bottom-10 duration-700">
                                    <div className="p-8 md:p-12 bg-white rounded-[40px] border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                        <div className="flex justify-between items-center mb-8">
                                            <span className="text-4xl font-black gold-gradient-text">{item.year}</span>
                                            <span className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl shadow-inner">{item.icon}</span>
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-black mb-6 text-slate-900">{item.title}</h3>
                                        <p className="text-lg text-slate-500 leading-relaxed font-medium">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                                <div className="hidden md:block w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Electoral Record */}
            <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(12,28,78,0.1)_0%,_transparent_50%)]"></div>
                <div className="container relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">অপরাজিত <span className="gold-gradient-text">নির্বাচনী রেকর্ড</span></h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">বাংলাদেশের একমাত্র রাজনীতিবিদ যিনি ৫টি আসনে একসাথে বিজয়ী হওয়ার রেকর্ড গড়েছেন।</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {electoralSuccess.map((item, idx) => (
                            <div key={idx} className="group p-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] transition-all duration-500 hover:-translate-y-3 hover:bg-white/10 hover:border-gold/30">
                                <h3 className="text-2xl font-black mb-4 text-white group-hover:text-gold transition-colors">{item.seat}</h3>
                                <div className="inline-block px-5 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                                    {item.result}
                                </div>
                                <div className="space-y-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">নির্বাচনী বছর</span>
                                    <p className="text-slate-300 font-bold">{item.years}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-24 max-w-4xl mx-auto p-12 bg-white/5 border border-white/5 rounded-[50px] text-center italic relative">
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-[120px] font-serif text-gold opacity-10 leading-none">"</span>
                        <p className="text-xl md:text-3xl text-slate-300 leading-relaxed font-medium relative z-10">
                            "বেগম খালেদা জিয়া তাঁর রাজনৈতিক জীবনে যতবার নির্বাচনে দাঁড়িয়েছেন, প্রতিবারই বিপুল ভোটে বিজয়ী হয়েছেন। নির্বাচনী ময়দানে তিনি আজ পর্যন্ত অপরাজিত।"
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default PoliticalCareerPage;
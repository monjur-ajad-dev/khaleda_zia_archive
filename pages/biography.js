// pages/biography.js
import Layout from '../components/Layout';
import Link from 'next/link';

const BiographyPage = () => {
    const sections = [
        {
            id: 'early-life',
            title: 'জন্ম ও প্রারম্ভিক জীবন',
            content: `বেগম খালেদা জিয়া ১৫ই আগস্ট ১৯৪৫ সালে (মতামান্তরে ১৯৪৬) তৎকালীন ব্রিটিশ ভারতের জলপাইগুড়িতে জন্মগ্রহণ করেন। তাঁর ডাকনাম ছিল 'পুতুল'। তাঁর পিতা ইস্কান্দার মজুমদার ছিলেন একজন ব্যবসায়ী এবং মাতা তৈয়বা মজুমদার। ১৯৪৭ সালে দেশভাগের পর তাঁর পরিবার দিনাজপুরে স্থায়ীভাবে বসবাস শুরু করে। তিনি দিনাজপুর সরকারি বালিকা উচ্চ বিদ্যালয় থেকে প্রবেশিকা (এসএসসি) পাস করেন এবং পরে দিনাজপুর সুরেন্দ্রনাথ কলেজে পড়াশোনা করেন।`,
            image: '/images/khaleda-zia-portrait.jpg'
        },
        {
            id: 'marriage',
            title: 'বিবাহ ও পারিবারিক জীবন',
            content: `১৯৬০ সালের আগস্ট মাসে তিনি তৎকালীন পাকিস্তান সেনাবাহিনীর ক্যাপ্টেন জিয়াউর রহমানের সাথে বিবাহ বন্ধনে আবদ্ধ হন। জিয়াউর রহমান পরবর্তীকালে বাংলাদেশের সেনাপ্রধান এবং রাষ্ট্রপতি হন এবং বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) প্রতিষ্ঠা করেন। তাঁদের দুই পুত্র সন্তান—তারেক রহমান এবং মরহুম আরাফাত রহমান কোকো। দীর্ঘকাল তিনি একজন সাধারণ গৃহিণী হিসেবে জীবন অতিবাহিত করেন এবং বাংলাদেশের স্বাধীনতা যুদ্ধের সময় পাকিস্তানি বাহিনীর হাতে বন্দি হন।`,
        },
        {
            id: 'politics',
            title: 'রাজনীতিতে পদার্পণ',
            content: `১৯৮১ সালের ৩০শে মে চট্টগ্রামে এক ব্যর্থ সামরিক অভ্যুত্থানে জিয়াউর রহমান নিহত হওয়ার পর বেগম খালেদা জিয়া রাজনীতিতে সক্রিয় হন। ১৯৮২ সালের ২রা জানুয়ারি তিনি বিএনপিতে যোগ দেন এবং ১৯৮৪ সালের ১০ই মে বিনা প্রতিদ্বন্দ্বিতায় দলের চেয়ারপার্সন নির্বাচিত হন। এরপর থেকে তিনি আমৃত্যু এই পদে আসীন ছিলেন। তাঁর নেতৃত্বে বিএনপি দেশের অন্যতম প্রধান রাজনৈতিক শক্তিতে পরিণত হয়।`,
        },
        {
            id: 'struggle',
            title: 'গণতন্ত্রের সংগ্রাম',
            content: `আশির দশকে তৎকালীন সামরিক শাসক এইচ এম এরশাদের স্বৈরশাসনের বিরুদ্ধে তিনি আপসহীন সংগ্রাম পরিচালনা করেন। এই দীর্ঘ আন্দোলনে তিনি বহুবার কারাবরণ করেন এবং গৃহবন্দি হন। ১৯৯০ সালের ডিসেম্বরে ছাত্র-জনতার ঐতিহাসিক অভ্যুত্থানের মাধ্যমে এরশাদ সরকারের পতন ঘটলে তাঁর নেতৃত্বে বিএনপি নির্বাচনে অংশগ্রহণ করে এবং জয়লাভ করে। তাঁর এই আপসহীন মনোভাবের কারণে তিনি 'দেশনেত্রী' এবং 'আপসহীন নেত্রী' হিসেবে পরিচিতি লাভ করেন।`,
            image: '/images/khaleda-zia-oath.jpg'
        },
        {
            id: 'premiership',
            title: 'প্রধানমন্ত্রী হিসেবে তিন মেয়াদ',
            content: `১৯৯১ সালে তিনি বাংলাদেশের প্রথম এবং মুসলিম বিশ্বের দ্বিতীয় নারী প্রধানমন্ত্রী হিসেবে দায়িত্ব গ্রহণ করেন। তাঁর প্রথম মেয়াদের (১৯৯১-১৯৯৬) সবচেয়ে বড় অর্জন ছিল সংসদীয় পদ্ধতির সরকার ব্যবস্থা পুনর্বর্তন। ২০০১ সালের নির্বাচনে তাঁর নেতৃত্বাধীন চার দলীয় জোট বিপুল ভোটে জয়লাভ করে এবং তিনি পুনরায় প্রধানমন্ত্রী হন। তাঁর শাসনামলে শিক্ষা খাতে বিপ্লব ঘটে, বিশেষ করে মেয়েদের শিক্ষা অবৈতনিক করা হয় এবং 'শিক্ষার বিনিময়ে খাদ্য' কর্মসূচি জনপ্রিয়তা পায়।`,
        },
        {
            id: 'later-years',
            title: 'শেষ জীবন ও মহাপ্রয়াণ',
            content: `জীবনের শেষ প্রান্তে এসে তিনি নানা রাজনৈতিক চড়াই-উতরাই এবং আইনি জটিলতার সম্মুখীন হন। ২০১৮ সালে দুর্নীতির অভিযোগে তাঁকে কারাদণ্ড দেওয়া হয়, যা তাঁর দল রাজনৈতিক প্রতিহিংসা হিসেবে দাবি করে। ২০২৪ সালের ৫ই আগস্ট ছাত্র-জনতার অভ্যুত্থানে আওয়ামী লীগ সরকারের পতনের পর তিনি মুক্তি পান এবং সকল মামলা থেকে খালাস পান। দীর্ঘ অসুস্থতার পর ২০২৫ সালের ৩০শে ডিসেম্বর তিনি ঢাকার এভারকেয়ার হাসপাতালে শেষ নিঃশ্বাস ত্যাগ করেন। তাঁকে রাষ্ট্রীয় মর্যাদায় সমাহিত করা হয়।`,
        }
    ];

    const quickFacts = [
        { label: 'পূর্ণ নাম', value: 'খালেদা খানম' },
        { label: 'জন্ম তারিখ', value: '১৫ই আগস্ট, ১৯৪৫' },
        { label: 'জন্মস্থান', value: 'জলপাইগুড়ি, পশ্চিমবঙ্গ' },
        { label: 'স্বামী', value: 'জিয়াউর রহমান' },
        { label: 'সন্তান', value: 'তারেক রহমান, আরাফাত রহমান' },
        { label: 'রাজনৈতিক দল', value: 'বিএনপি' },
        { label: 'মৃত্যু', value: '৩০শে ডিসেম্বর, ২০২৫' }
    ];

    return (
        <Layout 
            title="জীবনী" 
            description="বেগম খালেদা জিয়ার পূর্ণাঙ্গ জীবনী - জন্ম থেকে মহাপ্রয়াণ পর্যন্ত এক ঐতিহাসিক পরিক্রমা।"
        >
            {/* Header Section */}
            <div className="pt-32 pb-16 bg-slate-50 border-b border-slate-200">
                <div className="container">
                    <div className="max-w-4xl">
                        <h1 className="text-4xl md:text-6xl font-black mb-6">
                            পূর্ণাঙ্গ <span className="gold-gradient-text">জীবনী</span>
                        </h1>
                        <p className="text-xl text-slate-500 leading-relaxed">
                            বাংলাদেশের প্রথম নারী প্রধানমন্ত্রী এবং গণতন্ত্র পুনরুদ্ধারের সংগ্রামের এক অনন্য ইতিহাস।
                        </p>
                    </div>
                </div>
            </div>

            <div className="py-20 bg-white">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Main Content */}
                        <div className="lg:col-span-8 space-y-12">
                            {sections.map((section) => (
                                <section key={section.id} id={section.id} className="scroll-mt-32 animate-in fade-in duration-700">
                                    <div className="p-8 md:p-12 bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                                        <h2 className="text-3xl font-black mb-8 text-slate-900 flex items-center gap-4">
                                            <span className="w-12 h-1.5 bg-royal rounded-full"></span>
                                            {section.title}
                                        </h2>
                                        
                                        {section.image && (
                                            <div className="mb-10 rounded-3xl overflow-hidden shadow-2xl">
                                                <img src={section.image} alt={section.title} className="w-full h-[450px] object-cover transition-transform duration-700 hover:scale-105" />
                                            </div>
                                        )}
                                        
                                        <p className="text-xl leading-loose text-slate-600 whitespace-pre-line font-medium">
                                            {section.content}
                                        </p>
                                    </div>
                                </section>
                            ))}
                        </div>

                        {/* Sidebar */}
                        <aside className="lg:col-span-4">
                            <div className="sticky top-32 space-y-8 animate-in fade-in slide-in-from-right-10 duration-700">
                                {/* Quick Facts Card */}
                                <div className="p-10 bg-slate-900 rounded-[40px] text-white shadow-2xl relative overflow-hidden border border-white/5">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl rounded-full"></div>
                                    <h3 className="text-xl font-black mb-10 gold-gradient-text uppercase tracking-widest flex items-center gap-3">
                                        <span className="text-2xl">📋</span> এক নজরে
                                    </h3>
                                    <div className="space-y-6">
                                        {quickFacts.map((fact, idx) => (
                                            <div key={idx} className="group border-b border-white/5 pb-4 last:border-0">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2">{fact.label}</span>
                                                <span className="text-lg font-bold text-slate-200 transition-colors group-hover:text-gold">{fact.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-12">
                                        <Link href="/political-career" className="btn-lux-primary w-full no-underline text-center">
                                            রাজনৈতিক জীবন
                                        </Link>
                                    </div>
                                </div>

                                {/* Navigation Card */}
                                <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-200">
                                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">সূচিপত্র</h4>
                                    <nav className="space-y-2">
                                        {sections.map((s) => (
                                            <a key={s.id} href={`#${s.id}`} className="block p-4 rounded-2xl text-slate-600 font-bold no-underline transition-all duration-300 hover:bg-white hover:text-royal hover:shadow-md hover:translate-x-2">
                                                {s.title}
                                            </a>
                                        ))}
                                    </nav>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default BiographyPage;
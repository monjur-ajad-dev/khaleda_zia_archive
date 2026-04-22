// pages/index.js
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';

const HomePage = () => {
    const [statsVisible, setStatsVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('early');

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setStatsVisible(true);
            },
            { threshold: 0.2 }
        );

        const statsSection = document.getElementById('stats-grid');
        if (statsSection) observer.observe(statsSection);

        return () => {
            if (statsSection) observer.unobserve(statsSection);
        };
    }, []);

    const achievements = [
        {
            title: 'সংসদীয় গণতন্ত্র',
            desc: '১৯৯০-এর গণঅভ্যুত্থানের পর বাংলাদেশে রাষ্ট্রপতির পরিবর্তে সংসদীয় পদ্ধতির সরকার ব্যবস্থা প্রবর্তন ও গণতন্ত্রের প্রাতিষ্ঠানিক রূপদান।',
            icon: '🏛️',
            color: 'bg-blue-900/10 text-blue-900 border-blue-900/20'
        },
        {
            title: 'নারী শিক্ষা বিপ্লব',
            desc: 'মেয়েদের দশম শ্রেণী পর্যন্ত উপবৃত্তি প্রদান ও অবৈতনিক শিক্ষার মাধ্যমে বাংলাদেশে নারী শিক্ষার আমূল পরিবর্তন ও সাক্ষরতার হার বৃদ্ধি।',
            icon: '🎓',
            color: 'bg-gold/10 text-gold-dark border-gold/20'
        },
        {
            title: 'গ্রামীণ উন্নয়ন',
            desc: 'পল্লী বিদ্যুৎ ও গ্রামীণ অবকাঠামো উন্নয়নে বিশেষ গুরুত্বারোপ করে গ্রামীণ অর্থনীতিকে শক্তিশালী করা।',
            icon: '🌾',
            color: 'bg-emerald-900/10 text-emerald-900 border-emerald-900/20'
        },
        {
            title: 'শিল্পায়ন ও রপ্তানি',
            desc: 'তৈরি পোশাক খাতের বিশ্বায়ন এবং মুক্তবাজার অর্থনীতির সফল বাস্তবায়নে বাংলাদেশের রপ্তানি আয়ে বিপ্লব।',
            icon: '💎',
            color: 'bg-purple-900/10 text-purple-900 border-purple-900/20'
        }
    ];

    const timelineData = {
        early: {
            title: 'প্রারম্ভিক জীবন ও বিবাহ',
            content: 'বেগম খালেদা জিয়া ১৫ আগস্ট ১৯৪৫ সালে দিনাজপুরে জন্মগ্রহণ করেন। ১৯৬০ সালে তিনি তৎকালীন পাকিস্তান সেনাবাহিনীর ক্যাপ্টেন জিয়াউর রহমানের সাথে বিবাহবন্ধনে আবদ্ধ হন। তাঁর পিতা ইস্কান্দার মজুমদার ছিলেন একজন বিশিষ্ট ব্যবসায়ী।',
            image: '/images/khaleda-zia-portrait.jpg'
        },
        entry: {
            title: 'রাজনীতিতে পদার্পণ',
            content: '১৯৮১ সালে জিয়াউর রহমানের শাহাদাত বরণের পর তিনি রাজনীতিতে যুক্ত হন। ১৯৮২ সালে বিএনপির ভাইস চেয়ারম্যান এবং ১৯৮৪ সালে বিনাপ্রতিদ্বন্দ্বিতায় চেয়ারপারসন নির্বাচিত হন।',
            image: '/images/khaleda-zia-oath.jpg'
        },
        leadership: {
            title: 'প্রধানমন্ত্রিত্বের কাল',
            content: '১৯৯১ সালে তিনি বাংলাদেশের প্রথম নারী প্রধানমন্ত্রী হিসেবে শপথ নেন। পরবর্তীতে ২০০১ সালে তিনি দ্বিতীয়বারের মতো পূর্ণ মেয়াদে প্রধানমন্ত্রী হিসেবে দায়িত্ব পালন করেন।',
            image: '/images/khaleda-zia-portrait.jpg'
        }
    };

    return (
        <Layout 
            title="হোম" 
            description="বেগম খালেদা জিয়া আর্কাইভ - বাংলাদেশের প্রথম নারী প্রধানমন্ত্রীর জীবন ও রাজনৈতিক সংগ্রামের প্রামাণ্য সংগ্রহশালা।"
        >
            {/* Cinematic Hero Section */}
            <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-10">
                    <img src="/images/khaleda-zia-portrait.jpg" alt="বেগম খালেদা জিয়া" className="w-full h-full object-cover object-[center_20%] opacity-40 ken-burns" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_100%)]"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent"></div>
                </div>
                
                <div className="container relative z-20">
                    <div className="max-w-[850px] p-8 md:p-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] animate-in fade-in slide-in-from-bottom-10 duration-1000">
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-sm font-black uppercase tracking-[4px] gold-gradient-text shimmer-gold">দেশনেত্রী ও গণতন্ত্রের প্রতীক</span>
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-none">
                            বেগম <span className="gold-gradient-text">খালেদা জিয়া</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-12 max-w-[650px]">
                            একটি জীবন, একটি ইতিহাস। বাংলাদেশের তিনবারের সফল প্রধানমন্ত্রী এবং গণতন্ত্র পুনরুদ্ধারের নিরলস সংগ্রামের এক জীবন্ত কিংবদন্তি। তাঁর রাজনৈতিক প্রজ্ঞা ও ত্যাগের এক অনন্য ডিজিটাল সংকলন।
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <Link href="/biography" className="btn-lux-primary no-underline">
                                পূর্ণ জীবনী দেখুন
                            </Link>
                            <Link href="/gallery" className="btn-lux-secondary no-underline">
                                আলোকচিত্র সংগ্রহ
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
                    <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
                        <div className="w-1 h-2 bg-gold rounded-full animate-bounce"></div>
                    </div>
                </div>
            </section>

            {/* Facts Strip */}
            <section className="bg-slate-950 border-t border-white/10 py-10">
                <div className="container">
                    <div className="flex flex-col md:flex-row justify-around items-center gap-10 md:gap-4">
                        {[
                            { l: 'জন্ম তারিখ', v: '১৫ আগস্ট, ১৯৪৫' },
                            { l: 'দল', v: 'বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)' },
                            { l: 'দায়িত্বকাল', v: '৩ বার প্রধানমন্ত্রী' }
                        ].map((f, i) => (
                            <div key={i} className="flex flex-col items-center text-center">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{f.l}</span>
                                <span className="text-lg font-bold text-white">{f.v}</span>
                                {i < 2 && <div className="hidden md:block absolute right-0 w-px h-10 bg-white/10"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Life Chapters */}
            <section className="py-24 bg-slate-50">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">জীবনের <span className="gold-gradient-text">অধ্যায়সমূহ</span></h2>
                        <p className="text-lg text-slate-500">এক নজরে তাঁর রাজনৈতিক ও প্রারম্ভিক জীবনের গুরুত্বপূর্ণ পর্যায়গুলো</p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="flex justify-center gap-4 mb-16 flex-wrap">
                            {[
                                { id: 'early', l: 'প্রারম্ভিক জীবন' },
                                { id: 'entry', l: 'রাজনীতিতে পদার্পণ' },
                                { id: 'leadership', l: 'রাষ্ট্র পরিচালনা' }
                            ].map((tab) => (
                                <button 
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-8 py-4 rounded-full text-base font-black transition-all duration-300 ${
                                        activeTab === tab.id 
                                        ? 'bg-royal text-white shadow-xl -translate-y-1' 
                                        : 'bg-white text-slate-500 hover:bg-slate-100'
                                    }`}
                                >
                                    {tab.l}
                                </button>
                            ))}
                        </div>
                        <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-2xl border border-slate-100 overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <div className="animate-in fade-in slide-in-from-left-10 duration-700">
                                    <h3 className="text-3xl font-black mb-8 text-slate-900">{timelineData[activeTab].title}</h3>
                                    <p className="text-xl leading-loose text-slate-600 mb-10">{timelineData[activeTab].content}</p>
                                    <Link href="/biography" className="text-royal font-black no-underline hover:underline flex items-center gap-2">
                                        বিস্তারিত পড়ুন <span>→</span>
                                    </Link>
                                </div>
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-right-10 duration-700">
                                    <img src={timelineData[activeTab].image} alt={activeTab} className="w-full h-[500px] object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="py-24 bg-white">
                <div className="container">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-black">দেশ গঠনে <span className="gold-gradient-text">অবদান</span></h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {achievements.map((item, idx) => (
                            <div key={idx} className="group relative p-10 bg-white rounded-[35px] shadow-lg border border-slate-50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl text-center flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-8 transition-transform duration-500 group-hover:scale-110 ${item.color}`}>
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-black mb-4 text-slate-900">{item.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                                <div className="absolute bottom-0 left-10 right-10 h-1 bg-royal opacity-0 transition-all duration-500 group-hover:opacity-100 rounded-full"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Archive Heritage Section */}
            <section className="py-24 bg-slate-950 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/10 blur-[100px] rounded-full"></div>
                <div className="container relative z-10">
                    <div className="max-w-5xl mx-auto p-10 md:p-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[50px] text-center">
                        <div className="text-[10px] font-black tracking-[4px] gold-gradient-text mb-8">ARCHIVE HERITAGE</div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-10">আর্কাইভের <span className="gold-gradient-text">পটভূমি</span></h2>
                        <p className="text-xl md:text-2xl text-slate-300 leading-loose max-w-4xl mx-auto mb-16">
                            এই ডিজিটাল আর্কাইভটির ডোমেইন ক্রয় করা হয়েছে এবং কার্যক্রম শুরু করা হয়েছে দেশনেত্রীর আদর্শকে অম্লান রাখার এক বিশেষ অঙ্গীকার নিয়ে। বিশেষ করে, তাঁর জীবন ও রাজনৈতিক সংগ্রামের প্রতিটি মুহূর্ত যেন নতুন প্রজন্মের কাছে সঠিক তথ্যের সাথে পৌঁছায়, সেই লক্ষ্যেই এই প্ল্যাটফর্মটি যাত্রা শুরু করেছে।
                        </p>
                        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-20">
                            <div className="flex flex-col items-center">
                                <span className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">ডোমেইন রেজিষ্ট্রেশন</span>
                                <span className="text-2xl font-black gold-gradient-text">৩০শে ডিসেম্বর, ২০২৫</span>
                            </div>
                            <div className="hidden md:block w-px h-16 bg-white/10"></div>
                            <div className="flex flex-col items-center">
                                <span className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">আনুষ্ঠানিক যাত্রা</span>
                                <span className="text-2xl font-black gold-gradient-text">স্মরণীয় দিবসে নিবেদিত</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visual Stats */}
            <section id="stats-grid" className="py-32 bg-slate-950 border-t border-white/5">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                        {[
                            { val: '০৩', lab: 'প্রধানমন্ত্রিত্ব', sub: 'জনগণের রায়ে নির্বাচিত' },
                            { val: '৪০+', lab: 'বছরের নেতৃত্ব', sub: 'বিরামহীন রাজনৈতিক সংগ্রাম' },
                            { val: '০০', lab: 'পরাজয়', sub: 'নির্বাচনী আসনে কোনো হার নেই' },
                            { val: '১ম', lab: 'নারী প্রধানমন্ত্রী', sub: 'বাংলাদেশের ইতিহাসে প্রথম' }
                        ].map((s, i) => (
                            <div key={i} className={`text-center transition-all duration-1000 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 0.2}s` }}>
                                <div className="text-6xl md:text-8xl font-black gold-gradient-text mb-4 leading-none">{s.val}</div>
                                <div className="text-xl font-black text-white mb-2">{s.lab}</div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{s.sub}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Legacy Statement */}
            <section className="py-32 bg-slate-950 border-t border-white/5">
                <div className="container">
                    <div className="max-w-5xl mx-auto p-12 md:p-24 bg-white/5 backdrop-blur-xl border border-white/5 rounded-[60px] text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-royal/5 to-transparent pointer-events-none"></div>
                        <div className="text-8xl font-serif text-gold opacity-20 leading-none mb-4">"</div>
                        <h2 className="text-3xl md:text-5xl font-black text-white leading-relaxed mb-12 relative z-10 italic">
                            "আমি জনগণের অধিকার আদায়ে কোনোদিন আপস করিনি এবং ভবিষ্যতেও করব না। বাংলাদেশের মানুষের ভাগ্য পরিবর্তনই আমার শেষ লক্ষ্য।"
                        </h2>
                        <div className="flex items-center justify-center gap-6 relative z-10">
                            <div className="w-16 h-px bg-white/20"></div>
                            <span className="text-xl md:text-2xl font-black gold-gradient-text">বেগম খালেদা জিয়া</span>
                            <div className="w-16 h-px bg-white/20"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Digital Repository Preview */}
            <section className="py-32 bg-white overflow-hidden">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-tight">ডিজিটাল <span className="gold-gradient-text">আর্কাইভ</span></h2>
                            <p className="text-xl text-slate-500 leading-loose mb-12 max-w-2xl">
                                আমাদের এই সংগ্রহশালায় রয়েছে তাঁর জীবনের বিরল আলোকচিত্র, ভিডিও ফুটেজ এবং গুরুত্বপূর্ণ রাজনৈতিক দলিলপত্র যা বাংলাদেশের ইতিহাসের অমূল্য অংশ।
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <Link href="/gallery" className="btn-lux-primary no-underline px-12">ফটো গ্যালারি</Link>
                                <Link href="/political-career" className="btn-lux-secondary border-slate-200 text-slate-900 hover:bg-slate-50 px-12">রাজনৈতিক ইতিহাস</Link>
                            </div>
                        </div>
                        <div className="relative h-[600px] w-full">
                            <div className="absolute top-0 left-0 w-3/4 h-3/4 rounded-[40px] overflow-hidden shadow-2xl z-20 border-8 border-white">
                                <img src="/images/khaleda-zia-portrait.jpg" alt="Archive 1" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-[40px] overflow-hidden shadow-2xl z-10 opacity-70">
                                <img src="/images/khaleda-zia-oath.jpg" alt="Archive 2" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default HomePage;
// pages/index.js
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';
import {
    achievements,
    achievementsIntro,
    archiveOrigin,
    factsStrip,
    featuredQuote,
    identity,
    keyStats,
    lifeChapters,
    repositoryPreview,
    siteMeta,
    vitals,
} from '../data';

const archiveHighlights = [
    {
        icon: '📖',
        title: 'পূর্ণাঙ্গ জীবনী',
        desc: 'শৈশব, পারিবারিক জীবন, শিক্ষা ও সংগ্রামী পথচলার বিস্তারিত বিবরণ।',
        path: '/biography',
    },
    {
        icon: '⚖️',
        title: 'রাজনৈতিক ইতিহাস',
        desc: 'তিন মেয়াদের প্রধানমন্ত্রিত্ব, নীতিমালা ও নির্বাচনী অপরাজেয় রেকর্ড।',
        path: '/political-career',
    },
    {
        icon: '🖼️',
        title: 'দুর্লভ গ্যালারি',
        desc: 'ঐতিহাসিক আলোকচিত্র এবং গুরুত্বপূর্ণ ভাষণের ভিডিও সংগ্রহ।',
        path: '/gallery',
    },
    {
        icon: '📰',
        title: 'সংবাদ ও দলিল',
        desc: 'জাতীয় ও আন্তর্জাতিক গণমাধ্যমে প্রকাশিত ঐতিহাসিক প্রতিবেদন।',
        path: '/news',
    },
];

const HomePage = () => {
    const [statsVisible, setStatsVisible] = useState(false);
    const [activeTab, setActiveTab] = useState(lifeChapters.defaultTab);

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

    const activeChapter =
        lifeChapters.tabs.find((tab) => tab.id === activeTab) ?? lifeChapters.tabs[0];

    const extendedFacts = [
        ...factsStrip,
        { label: 'অভিধা', value: identity.titles.join(' • ') },
    ];

    return (
        <Layout
            title="হোম"
            description={`${siteMeta.name} - বাংলাদেশের প্রথম নারী প্রধানমন্ত্রীর জীবন ও রাজনৈতিক সংগ্রামের প্রামাণ্য সংগ্রহশালা।`}
        >
            {/* Cinematic Hero Section */}
            <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-slate-950 pt-28 pb-16 sm:py-28">
                <div className="absolute inset-0 z-10">
                    <img
                        src={identity.heroImage}
                        alt={identity.displayName}
                        className="w-full h-full object-cover object-[center_20%] opacity-40 ken-burns"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_100%)]"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>
                </div>

                <div className="container relative z-20">
                    <div className="max-w-[880px] p-6 sm:p-10 md:p-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[28px] sm:rounded-[40px] shadow-2xl">
                        <div className="flex flex-wrap items-center gap-3 mb-5 sm:mb-7">
                            <span className="text-xs sm:text-sm font-black uppercase tracking-[3px] sm:tracking-[4px] gold-gradient-text shimmer-gold">
                                {identity.heroEyebrow}
                            </span>
                            <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-bold text-gold-light">
                                {vitals.birthDate} — {vitals.deathDate}
                            </span>
                        </div>
                        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 sm:mb-8 leading-[1.08]">
                            {identity.namePrefix} <span className="gold-gradient-text">{identity.nameHighlight}</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed mb-8 sm:mb-12 max-w-[650px]">
                            {identity.heroSummary}
                        </p>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
                            {identity.heroActions.map((action) => (
                                <Link
                                    key={action.path}
                                    href={action.path}
                                    className={`${action.variant === 'primary' ? 'btn-lux-primary' : 'btn-lux-secondary'} no-underline px-7 py-4 sm:px-10 sm:py-5 text-xs sm:text-sm text-center`}
                                >
                                    {action.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
                    <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
                        <div className="w-1 h-2 bg-gold rounded-full animate-bounce"></div>
                    </div>
                </div>
            </section>

            {/* Facts Strip */}
            <section className="bg-slate-950 border-t border-white/10 py-8 sm:py-10">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {extendedFacts.map((fact) => (
                            <div key={fact.label} className="flex flex-col items-center text-center px-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5">{fact.label}</span>
                                <span className="text-sm sm:text-base md:text-lg font-bold text-white leading-snug">{fact.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Archive Directory */}
            <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
                <div className="container">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                        {archiveHighlights.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className="group p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-gold/40 hover:shadow-xl transition-all duration-300 no-underline flex flex-col justify-between"
                            >
                                <div>
                                    <div className="w-12 h-12 rounded-2xl bg-royal/10 text-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-2 group-hover:text-royal transition-colors">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{item.desc}</p>
                                </div>
                                <span className="text-xs font-black text-royal inline-flex items-center gap-1.5 group-hover:gap-3 transition-all">
                                    প্রবেশ করুন <span>→</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Life Chapters */}
            <section className="py-16 sm:py-24 bg-slate-50">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 sm:mb-6">
                            {lifeChapters.heading} <span className="gold-gradient-text">{lifeChapters.headingHighlight}</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-500">{lifeChapters.subheading}</p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="flex justify-center gap-2.5 sm:gap-4 mb-10 sm:mb-14 flex-wrap">
                            {lifeChapters.tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-5 py-2.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-black transition-all duration-300 cursor-pointer ${
                                        activeTab === tab.id
                                            ? 'bg-royal text-white shadow-xl -translate-y-0.5'
                                            : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        <div className="bg-white rounded-[28px] sm:rounded-[40px] p-6 sm:p-10 md:p-14 shadow-2xl border border-slate-100 overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-black mb-5 sm:mb-7 text-slate-900">{activeChapter.title}</h3>
                                    <p className="text-base sm:text-lg md:text-xl leading-relaxed sm:leading-loose text-slate-600 mb-7 sm:mb-9">
                                        {activeChapter.content}
                                    </p>
                                    <Link href="/biography" className="text-royal font-black no-underline hover:underline inline-flex items-center gap-2 text-sm sm:text-base">
                                        বিস্তারিত পড়ুন <span>→</span>
                                    </Link>
                                </div>
                                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src={activeChapter.image}
                                        alt={activeChapter.title}
                                        className="w-full h-[260px] sm:h-[380px] lg:h-[460px] object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="py-16 sm:py-24 bg-white">
                <div className="container">
                    <div className="text-center mb-12 sm:mb-20">
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black">
                            {achievementsIntro.heading} <span className="gold-gradient-text">{achievementsIntro.headingHighlight}</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {achievements.map((item) => (
                            <div
                                key={item.title}
                                className="group relative p-7 sm:p-9 bg-white rounded-[28px] sm:rounded-[35px] shadow-lg border border-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl text-center flex flex-col items-center"
                            >
                                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 ${item.color}`}>
                                    {item.icon}
                                </div>
                                <h3 className="text-lg sm:text-xl font-black mb-3 text-slate-900">{item.title}</h3>
                                <p className="text-sm sm:text-base text-slate-500 leading-relaxed">{item.desc}</p>
                                <div className="absolute bottom-0 left-10 right-10 h-1 bg-royal opacity-0 transition-all duration-500 group-hover:opacity-100 rounded-full"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Archive Heritage Section */}
            <section className="py-16 sm:py-24 bg-slate-950 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/10 blur-[100px] rounded-full"></div>
                <div className="container relative z-10">
                    <div className="max-w-5xl mx-auto p-7 sm:p-12 md:p-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] sm:rounded-[50px] text-center">
                        <div className="text-[10px] font-black tracking-[4px] gold-gradient-text mb-5 sm:mb-8">{archiveOrigin.eyebrow}</div>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-6 sm:mb-10">
                            {archiveOrigin.heading} <span className="gold-gradient-text">{archiveOrigin.headingHighlight}</span>
                        </h2>
                        <p className="text-base sm:text-xl md:text-2xl text-slate-300 leading-relaxed sm:leading-loose max-w-4xl mx-auto mb-10 sm:mb-14">
                            {archiveOrigin.body}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16">
                            {archiveOrigin.milestones.map((milestone, idx) => (
                                <div key={milestone.label} className="contents">
                                    {idx > 0 && <div className="hidden sm:block w-px h-14 bg-white/10"></div>}
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">{milestone.label}</span>
                                        <span className="text-xl sm:text-2xl font-black gold-gradient-text">{milestone.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Visual Stats */}
            <section id="stats-grid" className="py-16 sm:py-28 bg-slate-950 border-t border-white/5">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
                        {keyStats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`text-center transition-all duration-1000 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                style={{ transitionDelay: `${i * 0.15}s` }}
                            >
                                <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black gold-gradient-text mb-3 leading-none">{stat.value}</div>
                                <div className="text-base sm:text-xl font-black text-white mb-1.5">{stat.label}</div>
                                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400">{stat.caption}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Legacy Statement */}
            <section className="py-16 sm:py-28 bg-slate-950 border-t border-white/5">
                <div className="container">
                    <div className="max-w-5xl mx-auto p-8 sm:p-14 md:p-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] sm:rounded-[60px] text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-royal/10 to-transparent pointer-events-none"></div>
                        <div className="text-6xl sm:text-8xl font-serif text-gold opacity-20 leading-none mb-2">&ldquo;</div>
                        <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-relaxed mb-8 sm:mb-12 relative z-10 italic">
                            &ldquo;{featuredQuote.text}&rdquo;
                        </h2>
                        <div className="flex items-center justify-center gap-4 sm:gap-6 relative z-10">
                            <div className="w-10 sm:w-16 h-px bg-white/20"></div>
                            <span className="text-lg sm:text-2xl font-black gold-gradient-text">{featuredQuote.author}</span>
                            <div className="w-10 sm:w-16 h-px bg-white/20"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Digital Repository Preview */}
            <section className="py-16 sm:py-28 bg-white overflow-hidden">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div>
                            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 sm:mb-8 leading-tight">
                                {repositoryPreview.heading} <span className="gold-gradient-text">{repositoryPreview.headingHighlight}</span>
                            </h2>
                            <p className="text-base sm:text-xl text-slate-500 leading-relaxed sm:leading-loose mb-8 sm:mb-10 max-w-2xl">
                                {repositoryPreview.body}
                            </p>
                            <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
                                {repositoryPreview.actions.map((action) => (
                                    <Link
                                        key={action.path}
                                        href={action.path}
                                        className={
                                            action.variant === 'primary'
                                                ? 'btn-lux-primary no-underline px-8 py-4 sm:px-12 sm:py-5 text-xs sm:text-sm text-center'
                                                : 'btn-lux-secondary border-slate-300 text-slate-900 hover:bg-slate-100 px-8 py-4 sm:px-12 sm:py-5 text-xs sm:text-sm text-center no-underline'
                                        }
                                    >
                                        {action.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="relative h-[320px] sm:h-[440px] lg:h-[540px] w-full">
                            <div className="absolute top-0 left-0 w-3/4 h-3/4 rounded-[28px] sm:rounded-[40px] overflow-hidden shadow-2xl z-20 border-4 sm:border-8 border-white">
                                <img src={repositoryPreview.images[0].src} alt={repositoryPreview.images[0].alt} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-[28px] sm:rounded-[40px] overflow-hidden shadow-2xl z-10 opacity-75">
                                <img src={repositoryPreview.images[1].src} alt={repositoryPreview.images[1].alt} className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default HomePage;

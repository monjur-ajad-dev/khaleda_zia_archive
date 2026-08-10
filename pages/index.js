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
} from '../data';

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

    return (
        <Layout
            title="হোম"
            description={`${siteMeta.name} - বাংলাদেশের প্রথম নারী প্রধানমন্ত্রীর জীবন ও রাজনৈতিক সংগ্রামের প্রামাণ্য সংগ্রহশালা।`}
        >
            {/* Cinematic Hero Section */}
            <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-10">
                    <img src={identity.heroImage} alt={identity.displayName} className="w-full h-full object-cover object-[center_20%] opacity-40 ken-burns" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_100%)]"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent"></div>
                </div>

                <div className="container relative z-20">
                    <div className="max-w-[850px] p-8 md:p-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] animate-in fade-in slide-in-from-bottom-10 duration-1000">
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-sm font-black uppercase tracking-[4px] gold-gradient-text shimmer-gold">{identity.heroEyebrow}</span>
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-none">
                            {identity.namePrefix} <span className="gold-gradient-text">{identity.nameHighlight}</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-12 max-w-[650px]">
                            {identity.heroSummary}
                        </p>
                        <div className="flex flex-wrap gap-6">
                            {identity.heroActions.map((action) => (
                                <Link
                                    key={action.path}
                                    href={action.path}
                                    className={`${action.variant === 'primary' ? 'btn-lux-primary' : 'btn-lux-secondary'} no-underline`}
                                >
                                    {action.label}
                                </Link>
                            ))}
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
                        {factsStrip.map((fact) => (
                            <div key={fact.label} className="flex flex-col items-center text-center">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{fact.label}</span>
                                <span className="text-lg font-bold text-white">{fact.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Life Chapters */}
            <section className="py-24 bg-slate-50">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            {lifeChapters.heading} <span className="gold-gradient-text">{lifeChapters.headingHighlight}</span>
                        </h2>
                        <p className="text-lg text-slate-500">{lifeChapters.subheading}</p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="flex justify-center gap-4 mb-16 flex-wrap">
                            {lifeChapters.tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-8 py-4 rounded-full text-base font-black transition-all duration-300 ${
                                        activeTab === tab.id
                                        ? 'bg-royal text-white shadow-xl -translate-y-1'
                                        : 'bg-white text-slate-500 hover:bg-slate-100'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-2xl border border-slate-100 overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <div className="animate-in fade-in slide-in-from-left-10 duration-700">
                                    <h3 className="text-3xl font-black mb-8 text-slate-900">{activeChapter.title}</h3>
                                    <p className="text-xl leading-loose text-slate-600 mb-10">{activeChapter.content}</p>
                                    <Link href="/biography" className="text-royal font-black no-underline hover:underline flex items-center gap-2">
                                        বিস্তারিত পড়ুন <span>→</span>
                                    </Link>
                                </div>
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-right-10 duration-700">
                                    <img src={activeChapter.image} alt={activeChapter.title} className="w-full h-[500px] object-cover" />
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
                        <h2 className="text-4xl md:text-6xl font-black">
                            {achievementsIntro.heading} <span className="gold-gradient-text">{achievementsIntro.headingHighlight}</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {achievements.map((item) => (
                            <div key={item.title} className="group relative p-10 bg-white rounded-[35px] shadow-lg border border-slate-50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl text-center flex flex-col items-center">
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
                        <div className="text-[10px] font-black tracking-[4px] gold-gradient-text mb-8">{archiveOrigin.eyebrow}</div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-10">
                            {archiveOrigin.heading} <span className="gold-gradient-text">{archiveOrigin.headingHighlight}</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-slate-300 leading-loose max-w-4xl mx-auto mb-16">
                            {archiveOrigin.body}
                        </p>
                        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-20">
                            {archiveOrigin.milestones.map((milestone, idx) => (
                                <div key={milestone.label} className="contents">
                                    {idx > 0 && <div className="hidden md:block w-px h-16 bg-white/10"></div>}
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">{milestone.label}</span>
                                        <span className="text-2xl font-black gold-gradient-text">{milestone.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Visual Stats */}
            <section id="stats-grid" className="py-32 bg-slate-950 border-t border-white/5">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                        {keyStats.map((stat, i) => (
                            <div key={stat.label} className={`text-center transition-all duration-1000 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 0.2}s` }}>
                                <div className="text-6xl md:text-8xl font-black gold-gradient-text mb-4 leading-none">{stat.value}</div>
                                <div className="text-xl font-black text-white mb-2">{stat.label}</div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{stat.caption}</p>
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
                        <div className="text-8xl font-serif text-gold opacity-20 leading-none mb-4">&ldquo;</div>
                        <h2 className="text-3xl md:text-5xl font-black text-white leading-relaxed mb-12 relative z-10 italic">
                            &ldquo;{featuredQuote.text}&rdquo;
                        </h2>
                        <div className="flex items-center justify-center gap-6 relative z-10">
                            <div className="w-16 h-px bg-white/20"></div>
                            <span className="text-xl md:text-2xl font-black gold-gradient-text">{featuredQuote.author}</span>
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
                            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-tight">
                                {repositoryPreview.heading} <span className="gold-gradient-text">{repositoryPreview.headingHighlight}</span>
                            </h2>
                            <p className="text-xl text-slate-500 leading-loose mb-12 max-w-2xl">
                                {repositoryPreview.body}
                            </p>
                            <div className="flex flex-wrap gap-6">
                                {repositoryPreview.actions.map((action) => (
                                    <Link
                                        key={action.path}
                                        href={action.path}
                                        className={
                                            action.variant === 'primary'
                                                ? 'btn-lux-primary no-underline px-12'
                                                : 'btn-lux-secondary border-slate-200 text-slate-900 hover:bg-slate-50 px-12'
                                        }
                                    >
                                        {action.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="relative h-[600px] w-full">
                            <div className="absolute top-0 left-0 w-3/4 h-3/4 rounded-[40px] overflow-hidden shadow-2xl z-20 border-8 border-white">
                                <img src={repositoryPreview.images[0].src} alt={repositoryPreview.images[0].alt} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-[40px] overflow-hidden shadow-2xl z-10 opacity-70">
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

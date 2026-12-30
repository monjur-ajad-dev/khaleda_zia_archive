// pages/biography.js
import Layout from '../components/Layout';
import Link from 'next/link';
import {
    biographyIntro,
    biographySections,
    distinctions,
    education,
    family,
    quickFacts,
    vitals,
} from '../data';

const familyMembers = [family.father, family.mother, family.spouse, ...family.children];

const extraSections = [
    { id: 'family-tree', title: 'পরিবার ও শিক্ষা' },
    { id: 'distinctions', title: 'স্বীকৃতি ও রেকর্ড' },
];

const BiographyPage = () => {
    const tableOfContents = [
        ...biographySections.map((section) => ({ id: section.id, title: section.title })),
        ...extraSections,
    ];

    return (
        <Layout
            title="জীবনী"
            description="বেগম খালেদা জিয়ার পূর্ণাঙ্গ জীবনী - জন্ম থেকে মহাপ্রয়াণ পর্যন্ত এক ঐতিহাসিক পরিক্রমা।"
        >
            {/* Header Section */}
            <div className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-slate-50 border-b border-slate-200">
                <div className="container">
                    <div className="max-w-4xl">
                        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-5 sm:mb-6">
                            {biographyIntro.heading} <span className="gold-gradient-text">{biographyIntro.headingHighlight}</span>
                        </h1>
                        <p className="text-base sm:text-xl text-slate-500 leading-relaxed">
                            {biographyIntro.body}
                        </p>
                    </div>
                    {/* Mobile Quick Navigation */}
                    <div className="mt-8 flex lg:hidden gap-2 overflow-x-auto pb-2">
                        {tableOfContents.map((item) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className="shrink-0 rounded-full bg-white border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 no-underline hover:border-royal hover:text-royal transition-colors"
                            >
                                {item.title}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="py-12 sm:py-20 bg-white">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                        {/* Main Content */}
                        <div className="lg:col-span-8 space-y-12">
                            {biographySections.map((section) => (
                                <section key={section.id} id={section.id} className="scroll-mt-32 animate-in fade-in duration-700">
                                    <div className="p-6 sm:p-8 md:p-12 bg-white rounded-[28px] sm:rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                                        <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 text-slate-900 flex items-center gap-3 sm:gap-4">
                                            <span className="w-8 sm:w-12 h-1.5 bg-royal rounded-full shrink-0"></span>
                                            {section.title}
                                        </h2>

                                        {section.image && (
                                            <div className="mb-8 sm:mb-10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                                                <img src={section.image} alt={section.title} className="w-full h-[240px] sm:h-[360px] md:h-[450px] object-cover transition-transform duration-700 hover:scale-105" />
                                            </div>
                                        )}

                                        <p className="text-base sm:text-lg md:text-xl leading-relaxed sm:leading-loose text-slate-600 whitespace-pre-line font-medium">
                                            {section.content}
                                        </p>
                                    </div>
                                </section>
                            ))}

                            {/* Family & Education */}
                            <section id="family-tree" className="scroll-mt-32 animate-in fade-in duration-700">
                                <div className="p-8 md:p-12 bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                                    <h2 className="text-3xl font-black mb-8 text-slate-900 flex items-center gap-4">
                                        <span className="w-12 h-1.5 bg-royal rounded-full"></span>
                                        পরিবার ও শিক্ষা
                                    </h2>

                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">পরিবার</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
                                        {familyMembers.map((member) => (
                                            <div key={member.name} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-royal block mb-2">{member.relation}</span>
                                                <p className="text-lg font-black text-slate-900 mb-1">{member.name}</p>
                                                {member.note && <p className="text-sm text-slate-500 leading-relaxed">{member.note}</p>}
                                            </div>
                                        ))}
                                    </div>

                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">শিক্ষাজীবন</h3>
                                    <div className="space-y-4">
                                        {education.map((item) => (
                                            <div key={item.institution} className="flex gap-5 items-start p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                                <span className="text-2xl">🎓</span>
                                                <div>
                                                    <p className="text-lg font-black text-slate-900 mb-1">{item.institution}</p>
                                                    <p className="text-sm text-slate-500">{item.note}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            {/* Distinctions */}
                            <section id="distinctions" className="scroll-mt-32 animate-in fade-in duration-700">
                                <div className="p-8 md:p-12 bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                                    <h2 className="text-3xl font-black mb-8 text-slate-900 flex items-center gap-4">
                                        <span className="w-12 h-1.5 bg-royal rounded-full"></span>
                                        স্বীকৃতি ও রেকর্ড
                                    </h2>
                                    <div className="space-y-5">
                                        {distinctions.map((item, idx) => (
                                            <div key={item.title} className="flex gap-6 items-start p-6 bg-slate-50 rounded-3xl border border-slate-100 transition-all duration-300 hover:bg-white hover:shadow-md">
                                                <span className="shrink-0 w-12 h-12 rounded-2xl bg-royal text-white flex items-center justify-center font-black">
                                                    {String(idx + 1).padStart(2, '0')}
                                                </span>
                                                <div>
                                                    <h3 className="text-xl font-black text-slate-900 mb-2">{item.title}</h3>
                                                    <p className="text-slate-500 leading-relaxed">{item.detail}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>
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
                                        {quickFacts.map((fact) => (
                                            <div key={fact.label} className="group border-b border-white/5 pb-4 last:border-0">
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

                                {/* Resting Place Card */}
                                <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-200">
                                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">মহাপ্রয়াণ</h4>
                                    <div className="space-y-4 text-slate-600">
                                        <p className="font-bold text-slate-900">{vitals.deathDate}</p>
                                        <p className="text-sm leading-relaxed">{vitals.deathPlace}</p>
                                        <p className="text-sm leading-relaxed">{vitals.burial}</p>
                                    </div>
                                </div>

                                {/* Navigation Card */}
                                <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-200">
                                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">সূচিপত্র</h4>
                                    <nav className="space-y-2">
                                        {tableOfContents.map((item) => (
                                            <a key={item.id} href={`#${item.id}`} className="block p-4 rounded-2xl text-slate-600 font-bold no-underline transition-all duration-300 hover:bg-white hover:text-royal hover:shadow-md hover:translate-x-2">
                                                {item.title}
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

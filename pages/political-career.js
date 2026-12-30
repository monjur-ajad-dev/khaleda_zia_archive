// pages/political-career.js
import Layout from '../components/Layout';
import {
    careerIntro,
    careerTimeline,
    constituencies,
    electoralSummary,
    officeTerms,
    parliamentaryTerms,
    partyRoles,
    policyRecord,
} from '../data';

const PoliticalCareerPage = () => {
    return (
        <Layout
            title="রাজনৈতিক জীবন"
            description="বেগম খালেদা জিয়ার বর্ণাঢ্য রাজনৈতিক জীবন এবং সংগ্রামের ইতিহাস।"
        >
            {/* Career Hero */}
            <section className="pt-28 sm:pt-32 pb-14 sm:pb-20 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 sm:mb-8">
                        {careerIntro.heading} <span className="gold-gradient-text">{careerIntro.headingHighlight}</span>
                    </h1>
                    <p className="max-w-3xl mx-auto text-base sm:text-xl text-slate-500 leading-relaxed">
                        {careerIntro.body}
                    </p>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-16 sm:py-24 bg-white overflow-hidden">
                <div className="container relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-royal via-gold to-royal -translate-x-1/2 hidden md:block"></div>

                    <div className="space-y-10 sm:space-y-16 md:space-y-24">
                        {careerTimeline.map((item, idx) => (
                            <div key={`${item.year}-${item.title}`} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-20 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                {/* Connector Dot */}
                                <div className="absolute left-1/2 top-8 w-6 h-6 bg-white border-4 border-gold rounded-full -translate-x-1/2 z-10 hidden md:block shadow-[0_0_20px_rgba(212,175,55,0.5)]"></div>

                                <div className="w-full md:w-1/2">
                                    <div className="p-6 sm:p-8 md:p-12 bg-white rounded-[28px] sm:rounded-[40px] border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                        <div className="flex justify-between items-center mb-6 sm:mb-8">
                                            <span className="text-3xl sm:text-4xl font-black gold-gradient-text">{item.year}</span>
                                            <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl sm:text-3xl shadow-inner">{item.icon}</span>
                                        </div>
                                        <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-4 sm:mb-6 text-slate-900">{item.title}</h3>
                                        <p className="text-base sm:text-lg text-slate-500 leading-relaxed font-medium">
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

            {/* Party Leadership */}
            <section className="py-24 bg-slate-50 border-t border-slate-200">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            {partyRoles.heading} <span className="gold-gradient-text">{partyRoles.headingHighlight}</span>
                        </h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">{partyRoles.subheading}</p>
                    </div>

                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                        {partyRoles.items.map((item) => (
                            <div key={item.period} className="p-10 bg-white rounded-[40px] border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                                <span className="text-xs font-black uppercase tracking-widest text-royal block mb-4">{item.period}</span>
                                <h3 className="text-2xl font-black text-slate-900 mb-3">{item.role}</h3>
                                <p className="text-slate-500 leading-relaxed">{item.note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Offices Held */}
            <section className="py-24 bg-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            {officeTerms.heading} <span className="gold-gradient-text">{officeTerms.headingHighlight}</span>
                        </h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">{officeTerms.subheading}</p>
                    </div>

                    <div className="max-w-5xl mx-auto space-y-6">
                        {officeTerms.items.map((item) => (
                            <div key={`${item.office}-${item.term}`} className="group flex flex-col md:flex-row gap-8 p-8 md:p-10 bg-slate-50 rounded-[40px] border border-slate-100 transition-all duration-500 hover:bg-white hover:shadow-xl">
                                <div className="md:w-1/3 shrink-0">
                                    <span className={`inline-block px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4 ${item.office === 'প্রধানমন্ত্রী' ? 'bg-royal/10 text-royal' : 'bg-gold/20 text-gold-dark'}`}>
                                        {item.office}
                                    </span>
                                    <p className="text-lg font-black text-slate-900 leading-snug">{item.term}</p>
                                </div>
                                <div className="md:w-2/3">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">{item.parliament}</span>
                                    <p className="text-lg text-slate-600 leading-relaxed font-medium">{item.highlight}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Policy Record */}
            <section className="py-24 bg-slate-50 border-t border-slate-200">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            {policyRecord.heading} <span className="gold-gradient-text">{policyRecord.headingHighlight}</span>
                        </h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">{policyRecord.subheading}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {policyRecord.sectors.map((sector) => (
                            <div key={sector.sector} className="p-10 bg-white rounded-[40px] border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl shadow-inner">{sector.icon}</span>
                                    <h3 className="text-xl font-black text-slate-900">{sector.sector}</h3>
                                </div>
                                <ul className="list-none p-0 m-0 space-y-4">
                                    {sector.items.map((entry) => (
                                        <li key={entry} className="flex gap-3 text-slate-600 leading-relaxed">
                                            <span className="text-gold font-black shrink-0">◆</span>
                                            <span>{entry}</span>
                                        </li>
                                    ))}
                                </ul>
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
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            {electoralSummary.heading} <span className="gold-gradient-text">{electoralSummary.headingHighlight}</span>
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">{electoralSummary.subheading}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {constituencies.map((item) => (
                            <div key={item.seat} className="group p-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] transition-all duration-500 hover:-translate-y-3 hover:bg-white/10 hover:border-gold/30">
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

                    {/* Parliamentary Terms */}
                    <div className="mt-24 max-w-5xl mx-auto">
                        <h3 className="text-2xl md:text-3xl font-black text-center mb-12">
                            সংসদীয় <span className="gold-gradient-text">সদস্যপদ</span>
                        </h3>
                        <div className="overflow-x-auto rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                            <table className="w-full min-w-[560px] text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500">জাতীয় সংসদ</th>
                                        <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500">মেয়াদ</th>
                                        <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-500">দায়িত্ব</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {parliamentaryTerms.map((term) => (
                                        <tr key={term.parliament} className="border-b border-white/5 last:border-0 transition-colors hover:bg-white/5">
                                            <td className="p-6 font-black text-white">{term.parliament}</td>
                                            <td className="p-6 text-slate-300 font-bold whitespace-nowrap">{term.years}</td>
                                            <td className="p-6 text-gold font-bold">{term.role}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-24 max-w-4xl mx-auto p-12 bg-white/5 border border-white/5 rounded-[50px] text-center italic relative">
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-[120px] font-serif text-gold opacity-10 leading-none">&ldquo;</span>
                        <p className="text-xl md:text-3xl text-slate-300 leading-relaxed font-medium relative z-10">
                            &ldquo;{electoralSummary.quote}&rdquo;
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default PoliticalCareerPage;

// pages/gallery.js
import Layout from '../components/Layout';
import { useState } from 'react';
import { filterPhotos, galleryCategories, galleryIntro, getCategoryName, videoArchive } from '../data';

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredImages = filterPhotos(activeCategory);

    return (
        <Layout
            title="গ্যালারি"
            description="বেগম খালেদা জিয়ার দুর্লভ আলোকচিত্র এবং ঐতিহাসিক ভিডিও আর্কাইভ।"
        >
            {/* Gallery Hero */}
            <section className="pt-28 sm:pt-32 pb-14 sm:pb-20 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 sm:mb-8">
                        {galleryIntro.heading} <span className="gold-gradient-text">{galleryIntro.headingHighlight}</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-500 leading-relaxed">
                        {galleryIntro.body}
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-14 sm:py-20 bg-white">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-12 sm:mb-20">
                        {galleryCategories.map(cat => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-full font-black uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 active:scale-95 cursor-pointer ${
                                    activeCategory === cat.id
                                    ? 'bg-royal text-white shadow-xl -translate-y-0.5'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 sm:gap-8 space-y-6 sm:space-y-8">
                        {filteredImages.map((img) => (
                            <div key={img.id} className="break-inside-avoid relative group rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100">
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 sm:p-8">
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <span className="text-gold font-black text-xs uppercase tracking-widest">{getCategoryName(img.category)}</span>
                                        {img.period && (
                                            <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                                                {img.period}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-white text-lg sm:text-2xl font-black leading-tight">{img.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Archive */}
            <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[100px] rounded-full"></div>
                <div className="container relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            {videoArchive.heading} <span className="gold-gradient-text">{videoArchive.headingHighlight}</span>
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">{videoArchive.subheading}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {videoArchive.items.map((v) => (
                            <div key={v.title} className="group relative aspect-video bg-white/5 rounded-[40px] overflow-hidden border border-white/10 backdrop-blur-md shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center transition-all duration-500 group-hover:bg-slate-900/20">
                                    <div className="w-20 h-20 bg-gradient-to-r from-gold-dark to-gold-light rounded-full flex items-center justify-center shadow-2xl transform transition-all duration-500 group-hover:scale-110">
                                        <span className="text-2xl ml-1">▶</span>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-slate-950 to-transparent">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2 block">{v.type}</span>
                                    <h4 className="text-xl font-black text-white leading-snug">{v.title}</h4>
                                    <p className="text-slate-400 text-sm mt-2 font-mono">{v.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default GalleryPage;

// pages/gallery.js
import Layout from '../components/Layout';
import { useState } from 'react';

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'সব' },
        { id: 'political', name: 'রাজনৈতিক' },
        { id: 'family', name: 'পারিবারিক' },
        { id: 'international', name: 'আন্তর্জাতিক' },
        { id: 'historic', name: 'ঐতিহাসিক' }
    ];

    const images = [
        { src: '/images/khaleda-zia-portrait.jpg', category: 'historic', title: 'অফিসিয়াল স্টেট পোর্ট্রেট' },
        { src: '/images/khaleda-zia-oath.jpg', category: 'political', title: '১৯৯১ সালের ঐতিহাসিক শপথ গ্রহণ' },
        { src: '/images/khaleda-zia-portrait.jpg', category: 'political', title: 'স্বৈরাচার বিরোধী গণআন্দোলনের নেতৃত্ব (১৯৮০-এর দশক)' },
        { src: '/images/khaleda-zia-oath.jpg', category: 'historic', title: '২০০১ সালের নির্বাচনী বিজয় মিছিল' },
        { src: '/images/khaleda-zia-portrait.jpg', category: 'family', title: 'শৈশবের স্মৃতি ও পারিবারিক জীবন (দিনাজপুর)' },
        { src: '/images/khaleda-zia-oath.jpg', category: 'international', title: 'হোয়াইট হাউসে সফর ও মার্কিন প্রেসিডেন্টের সাথে বৈঠক (১৯৯২)' },
        { src: '/images/khaleda-zia-portrait.jpg', category: 'political', title: 'বিএনপি চেয়ারপার্সন হিসেবে প্রথম কার্যদিবস (১৯৮৪)' },
        { src: '/images/khaleda-zia-oath.jpg', category: 'international', title: 'জাতিসংঘ সাধারণ পরিষদে ভাষণ প্রদান' },
        { src: '/images/khaleda-zia-portrait.jpg', category: 'family', title: 'শহীদ প্রেসিডেন্ট জিয়াউর রহমানের সাথে একটি বিরল মুহূর্ত' },
        { src: '/images/khaleda-zia-oath.jpg', category: 'historic', title: 'নারী শিক্ষা বিপ্লবের সূচনালগ্ন' },
        { src: '/images/khaleda-zia-portrait.jpg', category: 'political', title: 'রাজপথের আপসহীন সংগ্রাম ও কারাবরণ' },
        { src: '/images/khaleda-zia-oath.jpg', category: 'family', title: 'দুই পুত্র তারেক রহমান ও আরাফাত রহমানের সাথে' }
    ];

    const filteredImages = activeCategory === 'all' 
        ? images 
        : images.filter(img => img.category === activeCategory);

    return (
        <Layout 
            title="গ্যালারি" 
            description="বেগম খালেদা জিয়ার দুর্লভ আলোকচিত্র এবং ঐতিহাসিক ভিডিও আর্কাইভ।"
        >
            {/* Gallery Hero */}
            <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-8 animate-in fade-in slide-in-from-top-10 duration-700">
                        আলোকচিত্র <span className="gold-gradient-text">গ্যালারি</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-slate-500 leading-relaxed">
                        সময়ের ফ্রেমে বন্দি ঐতিহাসিক মুহূর্তগুলো, যা বাংলাদেশের রাজনীতির এক প্রামাণ্য দলিল। এখানে দেশনেত্রীর রাজনৈতিক জীবন থেকে শুরু করে পারিবারিক স্মৃতির বিরল সংকলন রয়েছে।
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-20 bg-white">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-4 mb-20 animate-in fade-in duration-700">
                        {categories.map(cat => (
                            <button 
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all duration-500 active:scale-95 ${
                                    activeCategory === cat.id 
                                    ? 'bg-royal text-white shadow-2xl -translate-y-1' 
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                        {filteredImages.map((img, idx) => (
                            <div key={idx} className="break-inside-avoid relative group rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 border border-slate-100">
                                <img 
                                    src={img.src} 
                                    alt={img.title} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                                    <span className="text-gold font-black text-xs uppercase tracking-widest mb-3 block transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">{img.category}</span>
                                    <h3 className="text-white text-2xl font-black transform translate-y-4 transition-transform duration-500 delay-100 group-hover:translate-y-0 leading-tight">{img.title}</h3>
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
                        <h2 className="text-4xl md:text-6xl font-black mb-6">ভিডিও <span className="gold-gradient-text">আর্কাইভ</span></h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">ঐতিহাসিক মুহূর্তগুলোর জীবন্ত চিত্রসংগ্রহ।</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            { title: '১৯৯১ সালের ঐতিহাসিক বিজয় ভাষণ', date: 'মার্চ, ১৯৯১', type: 'নির্বাচনী' },
                            { title: 'জাতীয় সংসদে সংসদীয় পদ্ধতির ঘোষণা', date: 'সেপ্টেম্বর, ১৯৯১', type: 'রাষ্ট্রীয়' },
                            { title: '২০০১ সালের শপথ গ্রহণ অনুষ্ঠান', date: 'অক্টোবর, ২০০১', type: 'ঐতিহাসিক' },
                            { title: 'জাতিসংঘ সাধারণ পরিষদে ভাষণ (নিউ ইয়র্ক)', date: 'অক্টোবর, ২০০২', type: 'আন্তর্জাতিক' },
                            { title: 'নারী শিক্ষা নিয়ে বিশেষ সাক্ষাৎকার', date: 'জুন, ১৯৯৪', type: 'সামাজিক' },
                            { title: 'গণতন্ত্রের সংগ্রাম বিষয়ক প্রামাণ্যচিত্র', date: 'ঐতিহাসিক সংকলন', type: 'দলীয়' }
                        ].map((v, i) => (
                            <div key={i} className="group relative aspect-video bg-white/5 rounded-[40px] overflow-hidden border border-white/10 backdrop-blur-md shadow-2xl transition-all duration-500 hover:-translate-y-2">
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
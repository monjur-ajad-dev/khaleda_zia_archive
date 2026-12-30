// data/media.js
// আলোকচিত্র ও ভিডিও আর্কাইভের ক্যাটালগ।

export const galleryIntro = {
    heading: 'আলোকচিত্র',
    headingHighlight: 'গ্যালারি',
    body:
        'সময়ের ফ্রেমে বন্দি ঐতিহাসিক মুহূর্তগুলো, যা বাংলাদেশের রাজনীতির এক প্রামাণ্য দলিল। এখানে দেশনেত্রীর পারিবারিক স্মৃতি থেকে শুরু করে রাষ্ট্রীয়, আন্তর্জাতিক ও ঐতিহাসিক সংগ্রামের বাস্তব আলোকচিত্র সংকলিত হয়েছে।',
};

export const galleryCategories = [
    { id: 'all', name: 'সব' },
    { id: 'political', name: 'রাজনৈতিক' },
    { id: 'family', name: 'পারিবারিক' },
    { id: 'international', name: 'আন্তর্জাতিক' },
    { id: 'historic', name: 'ঐতিহাসিক' },
];

export const photos = [
    {
        id: 'state-portrait',
        src: '/images/khaleda-zia-portrait.jpg',
        category: 'historic',
        title: 'অফিসিয়াল স্টেট পোর্ট্রেট',
        period: 'প্রধানমন্ত্রীর দপ্তর',
        icon: '🖼️',
    },
    {
        id: 'oath-1991',
        src: '/images/khaleda-zia-oath.jpg',
        category: 'political',
        title: '১৯৯১ সালের ঐতিহাসিক শপথ গ্রহণ',
        period: '১৯৯১',
        icon: '🏛️',
    },
    {
        id: 'zia-and-khaleda-1979',
        src: '/images/gallery/zia-and-khaleda-1979.jpg',
        category: 'family',
        title: 'শহীদ রাষ্ট্রপতি জিয়াউর রহমানের সাথে বেগম খালেদা জিয়া (১৯৭৯)',
        period: '১৯৭৯',
        icon: '🕯️',
    },
    {
        id: 'koizumi-khaleda-2005',
        src: '/images/gallery/koizumi-khaleda-2005.jpg',
        category: 'international',
        title: 'টোকিওতে জাপানের প্রধানমন্ত্রী জুনিচিরো কোইজুমির সাথে দ্বিপাক্ষিক বৈঠক',
        period: '২০০৫',
        icon: '🤝',
    },
    {
        id: 'new-delhi-2006',
        src: '/images/gallery/new-delhi-2006.jpg',
        category: 'international',
        title: 'নয়াদিল্লিতে রাষ্ট্রীয় সফরে ভারতের বিরোধীদলীয় নেতা এল. কে. আদভানির সাথে সাক্ষাৎ',
        period: '২২শে মার্চ, ২০০৬',
        icon: '🌏',
    },
    {
        id: 'lula-khaleda',
        src: '/images/gallery/lula-khaleda.jpg',
        category: 'international',
        title: 'ব্রাজিলের রাষ্ট্রপতি লুলা দা সিলভার সাথে আন্তর্জাতিক সম্মেলনে সাক্ষাৎ',
        period: 'আন্তর্জাতিক সফর',
        icon: '🌐',
    },
    {
        id: 'khaleda-zia-2011',
        src: '/images/gallery/khaleda-zia-2011.jpg',
        category: 'political',
        title: 'সংসদীয় ও দলীয় নেতৃত্বে দেশনেত্রী বেগম খালেদা জিয়া',
        period: '২০১১',
        icon: '👑',
    },
    {
        id: 'us-embassy-kerry-2016',
        src: '/images/gallery/us-embassy-kerry-2016.jpg',
        category: 'international',
        title: 'ঢাকায় মার্কিন পররাষ্ট্রমন্ত্রী জন কেরির সাথে বৈঠক',
        period: '২৯শে আগস্ট, ২০১৬',
        icon: '🇺🇸',
    },
    {
        id: 'bangabhaban-2016',
        src: '/images/gallery/bangabhaban-2016.jpg',
        category: 'political',
        title: 'বঙ্গভবনে রাষ্ট্রপতি মো. আবদুল হামিদের সাথে নির্বাচন কমিশন বিষয়ক সংলাপ',
        period: '১৮ই ডিসেম্বর, ২০১৬',
        icon: '🏛️',
    },
    {
        id: 'senakunja-2025',
        src: '/images/gallery/senakunja-2025.jpg',
        category: 'historic',
        title: 'সেনাকুঞ্জে সশস্ত্র বাহিনী দিবসের অনুষ্ঠানে প্রধান উপদেষ্টা ড. মুহাম্মদ ইউনূসের সাথে',
        period: '২১শে নভেম্বর, ২০২৫',
        icon: '🎖️',
    },
    {
        id: 'janazah-manik-mia-2025',
        src: '/images/gallery/janazah-manik-mia-2025.jpg',
        category: 'historic',
        title: 'মানিক মিয়া অ্যাভিনিউতে লাখো মানুষের অংশগ্রহণে ঐতিহাসিক জানাজা',
        period: '৩১শে ডিসেম্বর, ২০২৫',
        icon: '🕌',
    },
    {
        id: 'funeral-2025',
        src: '/images/gallery/funeral-2025.jpg',
        category: 'historic',
        title: 'রাষ্ট্রীয় মর্যাদায় শেষ বিদায় ও জানাজা প্রাঙ্গণ',
        period: '৩১শে ডিসেম্বর, ২০২৫',
        icon: '🕊️',
    },
    {
        id: 'independence-award-2026',
        src: '/images/gallery/independence-award-2026.jpg',
        category: 'historic',
        title: 'ওসমানী স্মৃতি মিলনায়তনে মরণোত্তর স্বাধীনতা পুরস্কার ২০২৬ গ্রহণ করছেন নাতনি ব্যারিস্টার জাইমা রহমান',
        period: '১৬ই এপ্রিল, ২০২৬',
        icon: '🏅',
    },
];

export const videoArchive = {
    heading: 'ভিডিও',
    headingHighlight: 'আর্কাইভ',
    subheading: 'ঐতিহাসিক মুহূর্তগুলোর প্রামাণ্য চিত্রসংগ্রহ।',
    items: [
        { title: '১৯৯১ সালের ঐতিহাসিক বিজয় ভাষণ', date: 'মার্চ, ১৯৯১', type: 'নির্বাচনী' },
        { title: 'জাতীয় সংসদে সংসদীয় পদ্ধতির ঘোষণা', date: 'সেপ্টেম্বর, ১৯৯১', type: 'রাষ্ট্রীয়' },
        { title: '২০০১ সালের শপথ গ্রহণ অনুষ্ঠান', date: 'অক্টোবর, ২০০১', type: 'ঐতিহাসিক' },
        { title: 'জাতিসংঘ সাধারণ পরিষদে ভাষণ (নিউ ইয়র্ক)', date: 'অক্টোবর, ২০০২', type: 'আন্তর্জাতিক' },
        { title: 'সেনাকুঞ্জে সশস্ত্র বাহিনী দিবসে উপস্থিতি', date: '২১শে নভেম্বর, ২০২৫', type: 'রাষ্ট্রীয়' },
        { title: 'মানিক মিয়া অ্যাভিনিউতে রাষ্ট্রীয় জানাজা ও দাফন', date: '৩১শে ডিসেম্বর, ২০২৫', type: 'ঐতিহাসিক' },
    ],
};

/** ক্যাটাগরি অনুযায়ী ছবি ফিল্টার — গ্যালারি পেজে ব্যবহৃত। */
export const filterPhotos = (categoryId) =>
    categoryId === 'all' ? photos : photos.filter((photo) => photo.category === categoryId);

/** ক্যাটাগরি আইডি থেকে প্রদর্শনযোগ্য বাংলা নাম। */
export const getCategoryName = (categoryId) =>
    galleryCategories.find((category) => category.id === categoryId)?.name ?? categoryId;

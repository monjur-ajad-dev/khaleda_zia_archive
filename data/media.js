// data/media.js
// আলোকচিত্র ও ভিডিও আর্কাইভের ক্যাটালগ।
//
// সম্পাদনা নোট: `isPlaceholder: true` মানে এন্ট্রির শিরোনাম ও প্রসঙ্গ সঠিক, কিন্তু ছবিটি
// এখনো মূল আলোকচিত্র নয় — `/public/images/gallery/`-এ থাকা প্রতীকী চিত্র ব্যবহার করা হয়েছে।
// এই প্রতীকী চিত্রগুলো এই ফাইলের ডেটা থেকেই তৈরি হয়:
//     node scripts/generate-gallery-placeholders.mjs
// মূল আলোকচিত্র পাওয়া গেলে `/public/images/`-এ যুক্ত করে `src` হালনাগাদ করুন এবং
// `isPlaceholder` ফ্ল্যাগটি সরিয়ে দিন — তাহলে জেনারেটর আর ওই এন্ট্রি স্পর্শ করবে না।

export const galleryIntro = {
    heading: 'আলোকচিত্র',
    headingHighlight: 'গ্যালারি',
    body:
        'সময়ের ফ্রেমে বন্দি ঐতিহাসিক মুহূর্তগুলো, যা বাংলাদেশের রাজনীতির এক প্রামাণ্য দলিল। এখানে দেশনেত্রীর রাজনৈতিক জীবন থেকে শুরু করে পারিবারিক স্মৃতির বিরল সংকলন রয়েছে।',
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
        id: 'anti-autocracy-movement',
        src: '/images/gallery/anti-autocracy-movement.svg',
        category: 'political',
        title: 'স্বৈরাচার বিরোধী গণআন্দোলনের নেতৃত্ব (১৯৮০-এর দশক)',
        period: '১৯৮০-এর দশক',
        icon: '✊',
        isPlaceholder: true,
    },
    {
        id: 'victory-rally-2001',
        src: '/images/gallery/victory-rally-2001.svg',
        category: 'historic',
        title: '২০০১ সালের নির্বাচনী বিজয় মিছিল',
        period: '২০০১',
        icon: '🗳️',
        isPlaceholder: true,
    },
    {
        id: 'dinajpur-childhood',
        src: '/images/gallery/dinajpur-childhood.svg',
        category: 'family',
        title: 'শৈশবের স্মৃতি ও পারিবারিক জীবন (দিনাজপুর)',
        period: 'দিনাজপুর',
        icon: '🏡',
        isPlaceholder: true,
    },
    {
        id: 'white-house-1992',
        src: '/images/gallery/white-house-1992.svg',
        category: 'international',
        title: 'হোয়াইট হাউসে সফর ও মার্কিন প্রেসিডেন্টের সাথে বৈঠক (১৯৯২)',
        period: '১৯৯২',
        icon: '🤝',
        isPlaceholder: true,
    },
    {
        id: 'chairperson-1984',
        src: '/images/gallery/chairperson-1984.svg',
        category: 'political',
        title: 'বিএনপি চেয়ারপার্সন হিসেবে প্রথম কার্যদিবস (১৯৮৪)',
        period: '১৯৮৪',
        icon: '👑',
        isPlaceholder: true,
    },
    {
        id: 'un-general-assembly',
        src: '/images/gallery/un-general-assembly.svg',
        category: 'international',
        title: 'জাতিসংঘ সাধারণ পরিষদে ভাষণ প্রদান',
        period: 'জাতিসংঘ',
        icon: '🌏',
        isPlaceholder: true,
    },
    {
        id: 'with-ziaur-rahman',
        src: '/images/gallery/with-ziaur-rahman.svg',
        category: 'family',
        title: 'শহীদ প্রেসিডেন্ট জিয়াউর রহমানের সাথে একটি বিরল মুহূর্ত',
        period: '১৯৭০-এর দশক',
        icon: '🕯️',
        isPlaceholder: true,
    },
    {
        id: 'female-education',
        src: '/images/gallery/female-education.svg',
        category: 'historic',
        title: 'নারী শিক্ষা বিপ্লবের সূচনালগ্ন',
        period: '১৯৯০-এর দশক',
        icon: '🎓',
        isPlaceholder: true,
    },
    {
        id: 'street-movement',
        src: '/images/gallery/street-movement.svg',
        category: 'political',
        title: 'রাজপথের আপসহীন সংগ্রাম ও কারাবরণ',
        period: 'আন্দোলন',
        icon: '⛓️',
        isPlaceholder: true,
    },
    {
        id: 'with-sons',
        src: '/images/gallery/with-sons.svg',
        category: 'family',
        title: 'দুই পুত্র তারেক রহমান ও আরাফাত রহমানের সাথে',
        period: 'পারিবারিক',
        icon: '👨‍👩‍👦',
        isPlaceholder: true,
    },
];

export const videoArchive = {
    heading: 'ভিডিও',
    headingHighlight: 'আর্কাইভ',
    subheading: 'ঐতিহাসিক মুহূর্তগুলোর জীবন্ত চিত্রসংগ্রহ।',
    items: [
        { title: '১৯৯১ সালের ঐতিহাসিক বিজয় ভাষণ', date: 'মার্চ, ১৯৯১', type: 'নির্বাচনী' },
        { title: 'জাতীয় সংসদে সংসদীয় পদ্ধতির ঘোষণা', date: 'সেপ্টেম্বর, ১৯৯১', type: 'রাষ্ট্রীয়' },
        { title: '২০০১ সালের শপথ গ্রহণ অনুষ্ঠান', date: 'অক্টোবর, ২০০১', type: 'ঐতিহাসিক' },
        { title: 'জাতিসংঘ সাধারণ পরিষদে ভাষণ (নিউ ইয়র্ক)', date: 'অক্টোবর, ২০০২', type: 'আন্তর্জাতিক' },
        { title: 'নারী শিক্ষা নিয়ে বিশেষ সাক্ষাৎকার', date: 'জুন, ১৯৯৪', type: 'সামাজিক' },
        { title: 'গণতন্ত্রের সংগ্রাম বিষয়ক প্রামাণ্যচিত্র', date: 'ঐতিহাসিক সংকলন', type: 'দলীয়' },
    ],
};

/** ক্যাটাগরি অনুযায়ী ছবি ফিল্টার — গ্যালারি পেজে ব্যবহৃত। */
export const filterPhotos = (categoryId) =>
    categoryId === 'all' ? photos : photos.filter((photo) => photo.category === categoryId);

/** ক্যাটাগরি আইডি থেকে প্রদর্শনযোগ্য বাংলা নাম। */
export const getCategoryName = (categoryId) =>
    galleryCategories.find((category) => category.id === categoryId)?.name ?? categoryId;

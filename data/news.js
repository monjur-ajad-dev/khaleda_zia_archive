// data/news.js
// সংবাদ ও আপডেট আর্কাইভ।
//
// সম্পাদনা নোট: নতুন সংবাদ যোগ করার সময় `sortKey` (YYYYMMDD) দিন — এটি দিয়েই
// তালিকাটি নবীন থেকে প্রবীণ ক্রমে সাজানো হয়। `slug` অনন্য হতে হবে।

export const newsIntro = {
    heading: 'সংবাদ ও',
    headingHighlight: 'আর্কাইভ',
    body: 'সাম্প্রতিক ঘটনাবলি এবং অতীতে প্রকাশিত সংবাদের এক ডিজিটাল সংকলন।',
};

export const newsItems = [
    {
        slug: 'tarique-rahman-new-chairman',
        sortKey: 20260101,
        date: '১লা জানুয়ারি, ২০২৬',
        title: 'তারেক রহমান বিএনপির নতুন চেয়ারম্যান',
        category: 'দলীয়',
        excerpt:
            'বেগম খালেদা জিয়ার মৃত্যুর পর দলের গঠনতন্ত্র অনুযায়ী ভারপ্রাপ্ত চেয়ারম্যান তারেক রহমান পূর্ণকালীন চেয়ারম্যান হিসেবে দায়িত্ব গ্রহণ করেছেন।',
        image: '/images/khaleda-zia-portrait.jpg',
    },
    {
        slug: 'state-funeral',
        sortKey: 20251231,
        date: '৩১শে ডিসেম্বর, ২০২৫',
        title: 'রাষ্ট্রীয় মর্যাদায় দাফন সম্পন্ন',
        category: 'জাতীয়',
        excerpt:
            'লাখো মানুষের অংশগ্রহণে বেগম খালেদা জিয়ার জানাজা এবং দাফন সম্পন্ন হয়েছে। তাঁর ইচ্ছানুযায়ী তাঁকে পারিবারিক কবরস্থানে সমাহিত করা হয়।',
        image: '/images/khaleda-zia-oath.jpg',
    },
    {
        slug: 'passing-of-khaleda-zia',
        sortKey: 20251230,
        date: '৩০শে ডিসেম্বর, ২০২৫',
        title: 'বেগম খালেদা জিয়ার জীবনাবসান: এক যুগের অবসান',
        category: 'জাতীয়',
        excerpt:
            'দীর্ঘ অসুস্থতার পর ঢাকার এভারকেয়ার হাসপাতালে শেষ নিঃশ্বাস ত্যাগ করেন দেশনেত্রী বেগম খালেদা জিয়া। তাঁর মৃত্যুতে সারা দেশে শোকের ছায়া নেমে এসেছে।',
        image: '/images/khaleda-zia-portrait.jpg',
        featured: true,
    },
    {
        slug: 'release-after-uprising-2024',
        sortKey: 20240805,
        date: '৫ই আগস্ট, ২০২৪',
        title: 'ঐতিহাসিক বিজয় ও খালেদা জিয়ার মুক্তি',
        category: 'জাতীয়',
        excerpt:
            'ছাত্র-জনতার গণঅভ্যুত্থানের পর বেগম খালেদা জিয়া কারাগার থেকে মুক্তি লাভ করেন এবং বীরের বেশে ঘরে ফিরে আসেন।',
        image: '/images/khaleda-zia-oath.jpg',
    },
];

/** সময় অনুযায়ী নবীন থেকে প্রবীণ ক্রমে সাজানো তালিকা। */
export const sortedNews = [...newsItems].sort((a, b) => b.sortKey - a.sortKey);

/** সংবাদ তালিকার পেজিনেশন সেটিং। */
export const newsPagination = {
    pageSize: 10,
    currentPage: 1,
    totalPages: 2,
};

// data/site.js
// আর্কাইভের সাইট-পর্যায়ের তথ্য: পরিচিতি, মেটা ডেটা, নেভিগেশন ও ফুটার।

export const siteMeta = {
    name: 'বেগম খালেদা জিয়া আর্কাইভ',
    shortName: 'খালেদা জিয়া আর্কাইভ',
    brandLabel: 'আর্কাইভ',
    brandSubLabel: 'খালেদা জিয়া',
    brandEmoji: '🏛️',
    tagline: 'ঐতিহাসিক ডিজিটাল আর্কাইভ',
    description:
        'বাংলাদেশের সাবেক প্রধানমন্ত্রী বেগম খালেদা জিয়ার জীবন ও কর্মের ওপর একটি সম্পূর্ণ আর্কাইভ।',
    intro:
        'বাংলাদেশের প্রথম নারী প্রধানমন্ত্রীর জীবন, রাজনৈতিক সংগ্রাম এবং রাষ্ট্রনায়কত্বের এক প্রামাণ্য ডিজিটাল সংগ্রহশালা। সত্য ও ইতিহাসের সন্ধানে আমাদের এই ক্ষুদ্র প্রয়াস।',
    keywords: [
        'বেগম খালেদা জিয়া',
        'বাংলাদেশ',
        'প্রধানমন্ত্রী',
        'বিএনপি',
        'রাজনীতি',
        'আর্কাইভ',
        'দেশনেত্রী',
        'জিয়াউর রহমান',
    ],
    ogImage: '/images/khaleda-zia-portrait.jpg',
    favicon: '/favicon.ico',
    copyrightHolder: 'বেগম খালেদা জিয়া আর্কাইভ',
};

/** পেজ টাইটেল তৈরির একক নিয়ম — Layout ও অন্য সব জায়গায় একই ফরম্যাট নিশ্চিত করে। */
export const buildPageTitle = (title) => (title ? `${title} - ${siteMeta.name}` : siteMeta.name);

export const navLinks = [
    { name: 'হোম', path: '/', icon: '🏠' },
    { name: 'জীবনী', path: '/biography', icon: '📖' },
    { name: 'রাজনৈতিক জীবন', path: '/political-career', icon: '⚖️' },
    { name: 'গ্যালারি', path: '/gallery', icon: '🖼️' },
    { name: 'সংবাদ', path: '/news', icon: '📰' },
];

/** হেডারের প্রাইমারি কল-টু-অ্যাকশন। */
export const headerCta = { label: 'আর্কাইভ দেখুন', path: '/biography' };

export const footerLinks = {
    archive: {
        heading: 'আর্কাইভ',
        items: [
            { name: 'পূর্ণ জীবনী', path: '/biography' },
            { name: 'রাজনৈতিক ইতিহাস', path: '/political-career' },
            { name: 'আলোকচিত্র', path: '/gallery' },
            { name: 'সংবাদ সংগ্রহ', path: '/news' },
        ],
    },
    support: {
        heading: 'সহযোগিতা',
        items: [
            { name: 'তথ্য প্রদান', path: '#' },
            { name: 'গবেষণা সাহায্য', path: '#' },
            { name: 'আর্কাইভ নীতি', path: '#' },
            { name: 'যোগাযোগ', path: '#' },
        ],
    },
    legal: [
        { name: 'গোপনীয়তা নীতি', path: '#' },
        { name: 'ব্যবহারের শর্তাবলি', path: '#' },
    ],
};

export const socialLinks = [
    { code: 'FB', name: 'ফেসবুক', href: '#' },
    { code: 'TW', name: 'এক্স (টুইটার)', href: '#' },
    { code: 'YT', name: 'ইউটিউব', href: '#' },
    { code: 'IN', name: 'ইনস্টাগ্রাম', href: '#' },
];

export const newsletter = {
    footerHeading: 'নিউজলেটার',
    footerBody: 'নতুন তথ্য ও ছবি যুক্ত হলে জানতে সাবস্ক্রাইব করুন।',
    footerCta: 'যুক্ত হন',
    pageHeading: 'আর্কাইভ আপডেটের জন্য সাবস্ক্রাইব করুন',
    pageBody: 'নতুন কোনো তথ্য বা দুর্লভ আলোকচিত্র যোগ করা হলে সাথে সাথে আপনাকে জানিয়ে দেওয়া হবে।',
    pageCta: 'সাবস্ক্রাইব',
    placeholder: 'আপনার ইমেইল ঠিকানা',
};

/** আর্কাইভটির নিজস্ব পটভূমি ও সূচনার ইতিহাস। */
export const archiveOrigin = {
    eyebrow: 'ARCHIVE HERITAGE',
    heading: 'আর্কাইভের',
    headingHighlight: 'পটভূমি',
    body:
        'এই ডিজিটাল আর্কাইভটির ডোমেইন ক্রয় করা হয়েছে এবং কার্যক্রম শুরু করা হয়েছে দেশনেত্রীর আদর্শকে অম্লান রাখার এক বিশেষ অঙ্গীকার নিয়ে। বিশেষ করে, তাঁর জীবন ও রাজনৈতিক সংগ্রামের প্রতিটি মুহূর্ত যেন নতুন প্রজন্মের কাছে সঠিক তথ্যের সাথে পৌঁছায়, সেই লক্ষ্যেই এই প্ল্যাটফর্মটি যাত্রা শুরু করেছে।',
    milestones: [
        { label: 'ডোমেইন রেজিষ্ট্রেশন', value: '৩০শে ডিসেম্বর, ২০২৫' },
        { label: 'আনুষ্ঠানিক যাত্রা', value: 'স্মরণীয় দিবসে নিবেদিত' },
    ],
};

/** ডিজিটাল সংগ্রহশালার প্রিভিউ ব্লক (হোম পেজ)। */
export const repositoryPreview = {
    heading: 'ডিজিটাল',
    headingHighlight: 'আর্কাইভ',
    body:
        'আমাদের এই সংগ্রহশালায় রয়েছে তাঁর জীবনের বিরল আলোকচিত্র, ভিডিও ফুটেজ এবং গুরুত্বপূর্ণ রাজনৈতিক দলিলপত্র যা বাংলাদেশের ইতিহাসের অমূল্য অংশ।',
    actions: [
        { label: 'ফটো গ্যালারি', path: '/gallery', variant: 'primary' },
        { label: 'রাজনৈতিক ইতিহাস', path: '/political-career', variant: 'secondary' },
    ],
    images: [
        { src: '/images/khaleda-zia-portrait.jpg', alt: 'আর্কাইভ থেকে নেওয়া প্রতিকৃতি' },
        { src: '/images/khaleda-zia-oath.jpg', alt: 'আর্কাইভ থেকে নেওয়া শপথ গ্রহণের মুহূর্ত' },
    ],
};

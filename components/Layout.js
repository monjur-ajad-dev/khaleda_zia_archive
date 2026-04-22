// components/Layout.js
import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import Head from 'next/head';

const Layout = ({ title, description, children }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <Head>
                <title>{title ? `${title} - বেগম খালেদা জিয়া আর্কাইভ` : 'বেগম খালেদা জিয়া আর্কাইভ'}</title>
                <meta name="description" content={description || 'বাংলাদেশের সাবেক প্রধানমন্ত্রী বেগম খালেদা জিয়ার জীবন ও কর্মের ওপর একটি সম্পূর্ণ আর্কাইভ।'} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="keywords" content="বেগম খালেদা জিয়া, বাংলাদেশ, প্রধানমন্ত্রী, বিএনপি, রাজনীতি, আর্কাইভ" />
                <meta property="og:title" content={title ? `${title} - বেগম খালেদা জিয়া আর্কাইভ` : 'বেগম খালেদা জিয়া আর্কাইভ'} />
                <meta property="og:description" content={description || 'বাংলাদেশের সাবেক প্রধানমন্ত্রী বেগম খালেদা জিয়ার জীবন ও কর্মের ওপর একটি সম্পূর্ণ আর্কাইভ।'} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content="/images/khaleda-zia-portrait.jpg" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className={`transition-opacity duration-[1200ms] ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                <Header />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default Layout;
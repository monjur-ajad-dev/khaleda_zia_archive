// components/Layout.js
import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import Head from 'next/head';
import { siteMeta, buildPageTitle } from '../data';

const Layout = ({ title, description, children }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    const pageTitle = buildPageTitle(title);
    const pageDescription = description || siteMeta.description;

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="keywords" content={siteMeta.keywords.join(', ')} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={siteMeta.ogImage} />
                <link rel="icon" href={siteMeta.favicon} />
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
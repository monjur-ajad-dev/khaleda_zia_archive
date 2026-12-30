// components/Layout.js
import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import SaleModal from './SaleModal';
import Head from 'next/head';
import { siteMeta, buildPageTitle } from '../data';

const Layout = ({ title, description, children }) => {
    const [saleModalSignal, setSaleModalSignal] = useState(0);

    const pageTitle = buildPageTitle(title);
    const pageDescription = description || siteMeta.description;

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

            <SaleModal forceOpenSignal={saleModalSignal} />

            <div>
                <Header onOpenSaleModal={() => setSaleModalSignal((n) => n + 1)} />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer onOpenSaleModal={() => setSaleModalSignal((n) => n + 1)} />
            </div>
        </div>
    );
};

export default Layout;

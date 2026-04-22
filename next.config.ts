/** @type {import('next').NextConfig} */
const nextConfig = {
    // App Router বন্ধ করার জন্য এই লাইনটি যোগ করুন
    experimental: {
        appDir: false,
    },
    output:"export"
}

module.exports = nextConfig
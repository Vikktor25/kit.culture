/** @type {import('next').NextConfig} */
const nextConfig = {
    // Ensuring we can use images from the root if needed, or other domains
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
};

export default nextConfig;

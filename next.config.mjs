/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
        ],
    },
    // Mejoras de rendimiento para Vercel
    compress: true,
    poweredByHeader: false,
    // Rutas de API con tiempo de respuesta extendido (Vercel Hobby: 10s, Pro: 60s)
    serverExternalPackages: [],
    // CSP mínima que no rompe scripts inline de Next ni Google OAuth; endurecer script-src con nonces más adelante
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
                ],
            },
        ];
    },
};

export default nextConfig;

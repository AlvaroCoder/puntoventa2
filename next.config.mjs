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
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: false,
  productionBrowserSourceMaps: false,

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
        pathname: '/**',
      },
    ],
  },

  experimental: {
    optimizePackageImports: [
      'antd',
      'react-icons',
      '@ant-design/icons',
      'lucide-react',
      'framer-motion',
      'embla-carousel-react',
    ],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
    styledComponents: true,
  },

  compress: true,
};

export default nextConfig;

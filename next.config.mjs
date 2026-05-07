/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const flaskUrl = process.env.NORMOKONTROL_URL || 'http://localhost:5000';
    return [
      {
        source: '/flask',
        destination: `${flaskUrl}/`,
      },
      {
        source: '/api/scan',
        destination: `${flaskUrl}/api/scan`,
      },
      {
        source: '/api/progress',
        destination: `${flaskUrl}/api/progress`,
      },
      {
        source: '/view-report',
        destination: `${flaskUrl}/view-report`,
      },
      {
        source: '/api/reload-rules',
        destination: `${flaskUrl}/api/reload-rules`,
      },
      {
        source: '/static/:path*',
        destination: `${flaskUrl}/static/:path*`,
      },
    ];
  },
};

export default nextConfig;

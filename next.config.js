/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "dexter-translate\\.vercel\\.app" }],
        destination: "https://dexter.visott.com/:path*",
        permanent: true
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true
      },
      {
        source: "/learn.html",
        destination: "/learn",
        permanent: true
      }
    ];
  }
};

module.exports = nextConfig;

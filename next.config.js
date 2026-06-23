/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: ".next-webpack",
  turbopack: {
    root: __dirname,
  },
};

module.exports = nextConfig;

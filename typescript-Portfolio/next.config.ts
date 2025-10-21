/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img6.arthub.ai',
      },
      {
        protocol: 'https',
        hostname: 'flowbite.com',
      },
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // Uncomment if needed
      // {
      //   protocol: 'https',
      //   hostname: 'www.google.com',
      // },
    ],
  },
};

module.exports = nextConfig;

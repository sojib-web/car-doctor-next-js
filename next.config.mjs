/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co",
        pathname: "/**", // যেকোনো পাথ ম্য়াচ হবে
      },
    ],
  },
};

export default nextConfig;

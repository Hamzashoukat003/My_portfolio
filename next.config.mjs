/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // GLB/GLTF models are served as static files from /public — no loader needed.
};

export default nextConfig;

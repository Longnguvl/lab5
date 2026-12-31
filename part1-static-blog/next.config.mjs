/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NODE_ENV === "production"
    ? { output: "export" }
    : {}),
  reactStrictMode: true,
};

export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The site is opened from this LAN address in the browser.
  allowedDevOrigins: ["192.168.1.41", "192.168.1.43"],
};

export default nextConfig;

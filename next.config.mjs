/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // UploadThing serves files from utfs.io (old) and <app-id>.ufs.sh (new)
    remotePatterns: [
      { protocol: 'https', hostname: 'utfs.io' },
      { protocol: 'https', hostname: '*.ufs.sh' },
    ],
  },
}

export default nextConfig

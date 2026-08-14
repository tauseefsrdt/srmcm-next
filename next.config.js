/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "adminpre.srmcem.ac.in",
      },
      {
        protocol: "https",
        hostname: "crmservices.srmu.ac.in",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      {
        source: "/api-proxy/9031/:path*",
        destination: "https://adminpre.srmcem.ac.in:9031/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/department/cse/cyber-security",
        destination: "/department/cyber-cecurity",
        permanent: true,
      },
      {
        source: "/department/applied-science",
        destination: "/department/applied-science/humanities",
        permanent: true,
      },
      {
        source: "/facilities/academics/all",
        destination: "/facilities/academics",
        permanent: true,
      },
      {
        source: "/download",
        destination: "/",
        permanent: true,
      },
      {
        source: "/T&C",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/blogs/digital-marketing-careers-for-students-skills-jobs-salary-future-scope",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blogs/emerging-careers-in-legal-technology-india-2026",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blogs/aktu-vs-private-university-which-is-better-2026",
        destination: "/blogs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

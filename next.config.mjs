/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/projetos/sw-adv", destination: "/projetos/atrio", permanent: true },
      { source: "/projetos/sw-health", destination: "/projetos/lume", permanent: true },
    ];
  },
};

export default nextConfig;

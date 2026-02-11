import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: 'standalone',
  serverExternalPackages: ['@prisma/client'],
  outputFileTracingIncludes: {
    '/**': [
      './src/generated/**/*',
      './prisma/**/*',
      './node_modules/.prisma/**/*',
    ],
  },
};

export default nextConfig;

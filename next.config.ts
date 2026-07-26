import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Aws-cloud-demo-test",
  assetPrefix: "/Aws-cloud-demo-test/",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

import process from 'node:process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const repoName =
  process.env.GITHUB_REPOSITORY?.split('/')[1] ??
  process.env.NEXT_PUBLIC_BASE_PATH?.replaceAll('/', '') ??
  '';

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === 'true' && repoName ? `/${repoName}` : '');

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  turbopack: {
    root: __dirname,
  },
};

export default withMDX(config);

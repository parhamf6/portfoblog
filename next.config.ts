import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  // Docker builds set NEXT_STANDALONE=1 (see Dockerfile) so the runner stage
  // only needs .next/standalone + .next/static + public. Local `next start`
  // still works because the flag is absent there.
  ...(process.env.NEXT_STANDALONE === "1" ? { output: "standalone" } : {}),
  // Next's file tracer copies only the `cjs` half of @swc/helpers under pnpm,
  // which breaks the standalone server (next/dist/server/require-hook.js
  // requires @swc/helpers/esm/*). Force the whole package in.
  outputFileTracingIncludes: {
    "/**": [
      "./node_modules/.pnpm/@swc+helpers@*/node_modules/@swc/helpers/**/*",
    ],
  },
  images: {
    remotePatterns: [new URL('https://cdn.simpleicons.org/**') , new URL('https://images.unsplash.com/**')],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default withNextIntl(nextConfig);

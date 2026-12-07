// Global 404 — rendered outside of app/[locale]/layout.tsx, so it has to
// provide its own <html>/<body> (the root layout lives under [locale]).
import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className="dark">
      <body
        className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0d0e0b] px-4 font-mono text-[#eae6d9]"
        style={{fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace'}}
      >
        <h1 className="text-7xl font-bold text-[#f5a524]">404</h1>
        <p className="max-w-md text-center text-sm text-[#97937f]">
          This page does not exist — or it lives in a language that isn&apos;t
          supported.
          <br />
          <span dir="rtl">این صفحه وجود ندارد — یا زبانش پشتیبانی نمی‌شود.</span>
        </p>
        <Link
          href="/"
          className="rounded-md border-2 border-[#f5a524] bg-[#f5a524]/10 px-4 py-2 text-sm text-[#f5a524] transition-colors hover:bg-[#f5a524] hover:text-[#191103]"
        >
          back home
        </Link>
      </body>
    </html>
  );
}

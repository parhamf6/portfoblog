import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'fa'],

  // Used when no locale matches
  defaultLocale: 'en',

  // Every URL is prefixed with its locale: /en/..., /fa/...
  localePrefix: 'always'
});

import * as rootParams from 'next/root-params';
import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';
import defaultMessages from '@/messages/en.json';

export default getRequestConfig(async ({locale}) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    // An unknown locale segment is rejected by the layout (notFound), but the
    // request config still needs a valid locale to load messages.
    locale = hasLocale(routing.locales, paramValue)
      ? paramValue
      : routing.defaultLocale;
  }

  const localeMessages = (await import(`@/messages/${locale}.json`)).default;

  return {
    locale,
    // Fall back to English for keys that have not been translated yet.
    messages: {...defaultMessages, ...localeMessages}
  };
});

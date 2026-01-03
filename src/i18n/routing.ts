import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['az', 'ru'],
  
  // Used when no locale matches
  defaultLocale: 'az',
  
  // Completely disable locale prefixes in URLs
  localePrefix: 'never',
  
  // Disable locale detection to prevent redirects
  localeDetection: false
});
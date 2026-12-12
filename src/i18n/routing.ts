import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  // No locale cookie: we pick the language from the URL or the browser,
  // and we don't need to store anything on the visitor's device for that.
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];

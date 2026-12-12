import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { use } from "react";
import { routing, type Locale } from "@/i18n/routing";

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("Home");

  return (
    <main>
      <nav aria-label={t("languageLabel")}>
        {routing.locales.map((l) => (
          <Link
            key={l}
            href={`/${l}`}
            hrefLang={l}
            aria-current={l === locale ? "page" : undefined}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </nav>

      <h1>Allyway</h1>
      <p className="tagline">{t("tagline")}</p>
      <p>{t("intro")}</p>

      <h2>{t("privacyTitle")}</h2>
      <ul>
        <li>{t("privacyPlaces")}</li>
        <li>{t("privacyLocation")}</li>
        <li>{t("privacyAnonymous")}</li>
      </ul>

      <p className="status">{t("status")}</p>
    </main>
  );
}

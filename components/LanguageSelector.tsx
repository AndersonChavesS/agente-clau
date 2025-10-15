import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

const STORAGE_KEY = "clau_lang";

export default function LanguageSelector() {
  const router = useRouter();
  const { locale, locales, asPath } = router;

  const [lang, setLang] = useState<string>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === "en" || v === "pt") return v;
    } catch (e) {
      // ignore
    }
    return locale || "pt";
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      window.dispatchEvent(new CustomEvent("clau:language", { detail: lang }));
    } catch (e) {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    // keep local state in sync if router locale changes
    if (locale && locale !== lang) setLang(locale);
  }, [locale]);

  const changeLanguage = (newLocale: string) => {
    if (!newLocale) return;
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch (e) {
      // ignore
    }
    // use next/router to change locale while staying on same path
    router.push(asPath, asPath, { locale: newLocale });
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {(locales || ["pt", "en"]).map((loc) => (
        <button
          key={loc}
          onClick={() => changeLanguage(loc)}
          aria-pressed={loc === lang}
          style={{
            padding: "6px 8px",
            borderRadius: 6,
            border:
              loc === lang
                ? "2px solid #c084fc"
                : "1px solid rgba(255,255,255,0.08)",
            background: loc === lang ? "rgba(192,132,252,0.06)" : "transparent",
            color: "#f3f4f6",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

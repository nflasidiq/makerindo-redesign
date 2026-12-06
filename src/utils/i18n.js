import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import english from "../data/translations.en.json";
import indonesian from "../data/translations.id.json";

const savedLanguage =
  typeof window !== "undefined" &&
  window.localStorage.getItem("makerindo-language") === "en"
    ? "en"
    : "id";

i18n.use(initReactI18next).init({
  resources: {
    id: { translation: indonesian },
    en: { translation: english },
  },
  lng: savedLanguage,
  fallbackLng: "id",
  supportedLngs: ["id", "en"],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

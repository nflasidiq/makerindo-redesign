import { useTranslation } from "react-i18next";
import articlesEnglish from "../data/articles.en.json";
import articlesIndonesian from "../data/articles.json";
import productsEnglish from "../data/products.en.json";
import productsIndonesian from "../data/products.json";
import projectsEnglish from "../data/projects.en.json";
import projectsIndonesian from "../data/projects.json";
import servicesEnglish from "../data/services.en.json";
import servicesIndonesian from "../data/services.json";

const localizedData = {
  id: {
    articles: articlesIndonesian,
    products: productsIndonesian,
    projects: projectsIndonesian,
    services: servicesIndonesian,
  },
  en: {
    articles: articlesEnglish,
    products: productsEnglish,
    projects: projectsEnglish,
    services: servicesEnglish,
  },
};

function useLocalizedData() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage?.split("-")[0] ?? "id";

  return localizedData[language] ?? localizedData.id;
}

export default useLocalizedData;

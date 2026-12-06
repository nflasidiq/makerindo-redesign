import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  BrainCircuit,
  BookOpen,
  Building2,
  Cpu,
  Factory,
  GraduationCap,
  LayoutGrid,
} from "lucide-react";
import useLocalizedData from "../hooks/useLocalizedData.js";
import ArticleModal from "./ui/ArticleModal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import formatArticleDate from "../utils/formatArticleDate.js";

const articleVisuals = {
  1: { icon: Factory, style: "bg-blue/5 text-blue" },
  2: {
    icon: GraduationCap,
    style: "bg-teal/10 text-navy",
  },
  3: {
    icon: Building2,
    style: "bg-navy/5 text-blue",
  },
  4: { icon: LayoutGrid, style: "bg-blue/10 text-navy" },
  5: { icon: Cpu, style: "bg-teal/5 text-blue" },
  6: {
    icon: BrainCircuit,
    style: "bg-orange/10 text-navy",
  },
};

function ArticleArtwork({ article }) {
  const { t } = useTranslation();
  const visual = articleVisuals[article.id];
  const Icon = visual.icon;

  return (
    <div
      className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden ${visual.style}`}
      role="img"
      aria-label={t("articles.artworkAria", { category: article.category })}
    >
      <div className="absolute -right-7 -top-10 h-40 w-40 rounded-full border border-current/10" />
      <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-current/10" />
      <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">
        <span className="h-1.5 w-1.5 rounded-full bg-teal" />
        Makerindo
      </div>
      <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white/80 shadow-card sm:h-24 sm:w-24">
        <Icon size={38} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className="absolute bottom-5 right-5 h-2 w-14 rounded-full bg-current/10" />
      <div className="absolute bottom-5 right-[5.25rem] h-2 w-5 rounded-full bg-teal/70" />
    </div>
  );
}

function ArticlesSection() {
  const { i18n, t } = useTranslation();
  const { articles } = useLocalizedData();
  const [activeCategory, setActiveCategory] = useState(t("articles.allCategories"));
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const selectedArticle =
    articles.find((article) => article.id === selectedArticleId) ?? null;
  const allCategoriesLabel = t("articles.allCategories");
  const articleCategories = [
    allCategoriesLabel,
    ...new Set(articles.map((article) => article.category)),
  ];
  const filteredArticles =
    activeCategory === allCategoriesLabel
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  useEffect(() => {
    setActiveCategory(allCategoriesLabel);
  }, [allCategoriesLabel, i18n.resolvedLanguage]);

  return (
    <section id="artikel" className="bg-white py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={t("articles.eyebrow")}
          title={t("articles.title")}
          description={t("articles.description")}
        />
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label={t("articles.filterLabel")}
        >
          {articleCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-navy bg-navy text-white"
                  : "border-border bg-white text-body hover:border-blue hover:text-blue"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft"
            >
              <ArticleArtwork article={article} />
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal/10 px-3 py-1 text-[10px] font-semibold text-navy">
                    {article.category}
                  </span>
                  <time
                    dateTime={article.date}
                    className="font-mono text-[10px] font-medium text-muted"
                  >
                    {formatArticleDate(article.date, i18n.resolvedLanguage)}
                  </time>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-navy">
                  {article.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-body">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedArticleId(article.id)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue transition hover:text-navy"
                  aria-label={t("articles.readMoreAria", {
                    title: article.title,
                  })}
                >
                  {t("articles.readMore")}
                  <BookOpen size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticleId(null)}
      />
    </section>
  );
}

export default ArticlesSection;

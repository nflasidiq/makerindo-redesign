import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./ui/SectionHeading.jsx";

function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState(null);
  const { t } = useTranslation();
  const faqItems = t("faq.items", { returnObjects: true });

  return (
    <section id="faq" className="bg-background-light py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
          <SectionHeading
            eyebrow={t("faq.eyebrow")}
            title={t("faq.title")}
            description={t("faq.description")}
          />
          <div className="space-y-3">
            {faqItems.map((item) => {
              const isOpen = openQuestion === item.id;

              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-border bg-white shadow-card"
                >
                  <h3>
                    <button
                      id={`faq-question-${item.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      onClick={() => setOpenQuestion(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-base font-bold text-navy transition hover:text-blue focus:outline-none focus-visible:ring-4 focus-visible:ring-teal/20 sm:p-6"
                    >
                      {item.question}
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-body sm:px-6 sm:pb-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="font-heading text-lg font-bold text-navy">
            {t("faq.contactPrompt")}
          </p>
          <a
            href="#kontak"
            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue sm:self-auto"
          >
            {t("faq.contactButton")}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;

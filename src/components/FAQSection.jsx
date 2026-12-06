import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";

const faqItems = [
  {
    id: "makerindo",
    question: "What is Makerindo?",
    answer:
      "Makerindo is an IT company focused on research and development, product development, and system integration.",
  },
  {
    id: "location",
    question: "Where is Makerindo based?",
    answer: "Makerindo was founded in Bandung, Indonesia, on June 6, 2019.",
  },
  {
    id: "services",
    question: "What services does Makerindo offer?",
    answer:
      "Makerindo provides IT consulting, hardware and software research and development, system integration, and learning partnerships. Its competencies include web, desktop, and mobile programming; IoT; embedded systems; UI/UX and product design; and business optimization.",
  },
  {
    id: "order",
    question: "How can I order Makerindo products?",
    answer:
      "Contact Makerindo by email or WhatsApp through the Contact section to ask about a product and its ordering process. Makerindo also lists Toko Makerindo Online among its marketplaces.",
  },
];

function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState(null);

  return (
    <section id="faq" className="bg-background-light py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Makerindo FAQs"
            description="As a leading IoT Company, we are dedicated to providing comprehensive educational resources and answering frequently asked questions to help our clients."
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
            Still have a question?
          </p>
          <a
            href="#kontak"
            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue sm:self-auto"
          >
            Contact Makerindo
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;

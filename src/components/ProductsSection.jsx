import { CircuitBoard, Package, Sprout } from "lucide-react";
import { useTranslation } from "react-i18next";
import useLocalizedData from "../hooks/useLocalizedData.js";
import SectionHeading from "./ui/SectionHeading.jsx";

const productIcons = {
  trainer: CircuitBoard,
  agriculture: Sprout,
  farming: Sprout,
};

function ProductsSection() {
  const { t } = useTranslation();
  const { products } = useLocalizedData();

  return (
    <section id="produk" className="bg-background-light py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t("products.eyebrow")}
            title={t("products.title")}
            description={t("products.description")}
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = productIcons[product.icon];

            return (
              <article
                key={product.name}
                className="overflow-hidden rounded-2xl border border-border bg-white shadow-card"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-blue/5">
                  <span className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white text-blue shadow-card">
                    <Icon size={42} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-bold leading-snug text-navy">
                      {product.name}
                    </h3>
                    {product.year && (
                      <span className="shrink-0 rounded-full bg-teal/10 px-3 py-1 font-mono text-[10px] font-semibold text-navy">
                        {product.year}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-body">
                    {product.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-teal/10 px-3 py-1 text-[11px] font-semibold text-navy"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProductsSection;

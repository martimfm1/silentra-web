"use client";

import { faqContent } from "@/lib/faq";
import { useI18n } from "@/components/i18n";

export function FAQ() {
  const { locale } = useI18n();
  const items = faqContent[locale];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative border-y border-white/[0.06] bg-white/[0.012] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div className="max-w-xl">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#767676]">
            {locale === "pt" ? "Respostas diretas" : "Straight answers"}
          </p>
          <h2
            id="faq-heading"
            className="text-balance text-[clamp(2.35rem,6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white"
          >
            {locale === "pt" ? "Tens perguntas? Temos respostas." : "Questions? Here are the answers."}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#808080] sm:text-base">
            {locale === "pt"
              ? "O essencial sobre serviços, preços, prazos e a forma como trabalhamos."
              : "The essentials about our services, pricing, timelines and how we work."}
          </p>
          <a
            href="#contact"
            className="mt-7 inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {locale === "pt" ? "Ainda tens dúvidas? Fala connosco." : "Still have questions? Talk to us."}
          </a>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left text-sm font-semibold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#999] transition group-open:rotate-45 group-open:bg-white group-open:text-black"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pt-4 pr-8 text-sm leading-7 text-[#929292]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

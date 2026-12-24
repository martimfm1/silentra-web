import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { ScrollProgress } from "@/components/scroll-progress";
import { I18nProvider } from "@/components/i18n";
import { IntroAnimation } from "@/components/intro-animation";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Why } from "@/components/why";
import { Process } from "@/components/process";
import { FAQ } from "@/components/faq";
import { Technologies } from "@/components/technologies";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";
import { faqContent } from "@/lib/faq";
import { JsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Websites, apps e software à medida para negócios",
  description:
    "A Silentra cria websites, landing pages, aplicações web, SaaS e automações para negócios em qualquer parte do mundo. Projetos a partir de 75 €.",
  alternates: {
    canonical: "/",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqContent.pt.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <I18nProvider>
        <IntroAnimation />
        <ScrollProgress />
        <Navigation />
        <main>
          <Hero />
          <Services />
          <Work />
          <Why />
          <Process />
          <FAQ />
          <Technologies />
          <CTA />
        </main>
        <Footer />
      </I18nProvider>
    </>
  );
}

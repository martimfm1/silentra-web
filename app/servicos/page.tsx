import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, SITE_URL } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Serviços de desenvolvimento digital",
  description:
    "Conhece os serviços da Silentra: websites, landing pages, aplicações web, SaaS, automações, bots e software à medida para negócios.",
  alternates: {
    canonical: "/servicos",
  },
  openGraph: {
    title: "Serviços de desenvolvimento digital | Silentra",
    description:
      "Websites, landing pages, aplicações web, SaaS, automações e software à medida.",
    url: `${SITE_URL}/servicos`,
    type: "website",
    siteName: "Silentra",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Início",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Serviços",
      item: `${SITE_URL}/servicos`,
    },
  ],
};

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <header className="border-b border-white/[0.07] bg-[#050505]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="text-sm font-semibold tracking-wide text-white">Silentra</Link>
          <Link href="/#contact" className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-white/90">
            Falar connosco
          </Link>
        </div>
      </header>
      <main className="min-h-screen bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#666]">
            <Link href="/" className="hover:text-white">Início</Link>
            <span className="px-2">/</span>
            <span className="text-[#aaa]">Serviços</span>
          </nav>
          <div className="max-w-3xl">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#888]">SILENTRA / O QUE FAZEMOS</p>
            <h1 className="text-balance text-[clamp(2.8rem,7vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-white">
              Soluções digitais à medida do teu negócio.
            </h1>
            <p className="mt-7 text-base leading-8 text-[#999] sm:text-lg">
              Criamos websites, landing pages, aplicações web, produtos SaaS, automações e software personalizado. Escolhemos a solução com base no que precisas de resolver.
            </p>
            <p className="mt-4 text-sm text-[#777]">Projetos a partir de 75 € · Trabalho remoto para negócios em todo o mundo.</p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/servicos/${service.slug}`}
                className="group flex min-h-64 flex-col rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <span className="font-mono text-[10px] text-[#555]">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-8 text-xl font-semibold text-white">{service.name}</h2>
                <p className="mt-3 text-sm leading-6 text-[#888]">{service.description}</p>
                <span className="mt-auto pt-6 text-xs font-medium text-[#bbb]">
                  Saber mais <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
          <section className="mt-16 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-white">Não sabes qual é a solução certa?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#999]">
              Explica-nos o objetivo ou o problema. Não precisas de preparar uma especificação técnica; ajudamos a definir os próximos passos.
            </p>
            <Link href="/#contact" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black">
              Falar connosco
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}

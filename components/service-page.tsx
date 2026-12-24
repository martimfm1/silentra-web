import Link from "next/link";
import { Footer } from "@/components/footer";
import { I18nProvider } from "@/components/i18n";
import type { Service } from "@/lib/services";
import { JsonLd, SITE_URL } from "@/lib/seo";

export function ServicePage({ service }: { service: Service }) {
  const url = `${SITE_URL}/servicos/${service.slug}`;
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
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: url,
      },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.title,
    description: service.description,
    url,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: "Worldwide",
  };

  return (
    <I18nProvider>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <header className="border-b border-white/[0.07] bg-[#050505]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="text-sm font-semibold tracking-wide text-white">
            Silentra
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/servicos"
              className="hidden text-sm text-[#999] transition hover:text-white sm:inline"
            >
              Todos os serviços
            </Link>
            <Link
              href="/#contact"
              className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-white/90"
            >
              Falar connosco
            </Link>
          </div>
        </div>
      </header>

      <main className="min-h-[70vh] bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#666]">
            <Link href="/" className="transition hover:text-white">Início</Link>
            <span className="px-2">/</span>
            <Link href="/servicos" className="transition hover:text-white">Serviços</Link>
            <span className="px-2">/</span>
            <span className="text-[#aaa]">{service.name}</span>
          </nav>

          <div className="max-w-4xl">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#888]">
              SILENTRA / SERVIÇOS
            </p>
            <h1 className="text-balance text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-white">
              {service.title}
            </h1>
            <p className="mt-7 max-w-3xl text-pretty text-base leading-8 text-[#999] sm:text-lg">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Pedir orçamento
              </Link>
              <a
                href="https://wa.me/351965671355"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs leading-6 text-[#686868]">
              Projetos a partir de 75 € · {service.timeline}
            </p>
          </div>

          <div className="mt-16 grid gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-2 lg:gap-x-20 lg:gap-y-14">
            {service.sections.map((section, index) => (
              <section key={section.heading} className="max-w-2xl">
                <p className="mb-3 font-mono text-[10px] text-[#555]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mb-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-[#929292] sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section className="mt-20 rounded-3xl border border-white/[0.09] bg-white/[0.035] p-6 sm:p-10 lg:p-14">
            <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#777]">
              Próximo passo
            </p>
            <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              Vamos perceber o que o teu negócio precisa.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#929292]">
              Explica-nos a ideia ou o problema que queres resolver. Ajudamos-te a definir o âmbito e a perceber qual é a solução mais adequada.
            </p>
            <Link
              href="/#contact"
              className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Falar sobre este projeto
            </Link>
          </section>

          <div className="mt-12">
            <Link href="/servicos" className="text-sm text-[#999] underline decoration-white/20 underline-offset-4 transition hover:text-white">
              Explorar todos os serviços
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </I18nProvider>
  );
}

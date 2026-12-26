import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { I18nProvider } from "@/components/i18n";
import { projects } from "@/lib/projects";
import { JsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projetos e portefólio",
  description: "Explora websites, plataformas e experiências digitais desenvolvidas pela Silentra para negócios e profissionais.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projetos e portefólio | Silentra", description: "Websites, plataformas e experiências digitais desenvolvidas pela Silentra.", url: `${SITE_URL}/projects`, type: "website", siteName: "Silentra" },
};

export default function ProjectsPage() {
  const breadcrumb = { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:[
    { "@type":"ListItem", position:1, name:"Início", item:SITE_URL },
    { "@type":"ListItem", position:2, name:"Projetos", item:`${SITE_URL}/projects` },
  ]};
  return <I18nProvider>
    <JsonLd data={breadcrumb} />
    <header className="border-b border-white/[0.07] bg-[#050505]"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
      <Link href="/" className="text-sm font-semibold tracking-wide text-white">Silentra</Link>
      <div className="flex items-center gap-5"><Link href="/servicos" className="text-xs text-[#999] hover:text-white">Serviços</Link><Link href="/#contact" className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black">Falar connosco</Link></div>
    </div></header>
    <main className="min-h-screen bg-[#050505]"><section className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#666]"><Link href="/" className="hover:text-white">Início</Link><span className="px-2">/</span><span className="text-[#aaa]">Projetos</span></nav>
      <div className="max-w-3xl"><p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#888]">SILENTRA / PORTFÓLIO</p>
        <h1 className="text-balance text-[clamp(2.8rem,7vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-white">Ideias transformadas em experiências digitais.</h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-[#999] sm:text-lg">Uma seleção de websites e produtos digitais. Explora cada projeto para conhecer o objetivo, a abordagem e os detalhes da solução.</p>
        <p className="mt-4 text-xs leading-6 text-[#777]">Alguns projetos são conceitos de apresentação e ainda não foram aprovados pelos respetivos proprietários.</p>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2">{projects.map(project=><Link key={project.slug} href={`/projects/${project.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3 transition duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
        <div className="relative aspect-[1900/983] overflow-hidden rounded-xl border border-white/[0.06] bg-[#090909]">
          {project.image ? <Image src={project.image} alt={`Imagem de ${project.name}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.025]" /> : <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-dashed border-white/[0.12] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),transparent_68%)] px-6 text-center"><span className="text-xs text-[#888]">Imagem do projeto</span><code className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-[#aaa]">/projects/{project.imageFile}</code></div>}
          <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-[#ddd] backdrop-blur">{project.category}</span>
        </div>
        <div className="flex flex-1 flex-col px-2 pb-3 pt-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-semibold tracking-[-0.03em] text-white">{project.name}</h2>{project.status==="proposal"&&<span className="rounded-full border border-[#d6b77a]/20 bg-[#d6b77a]/[0.08] px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-[#d6b77a]">Proposta não aprovada</span>}</div><p className="mt-3 text-sm leading-6 text-[#888]">{project.summary}</p><span className="mt-5 text-xs font-medium text-[#bbb]">Explorar projeto</span></div>
      </Link>)}</div>
    </section></main>
    <Footer />
  </I18nProvider>;
}

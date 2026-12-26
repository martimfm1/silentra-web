import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { I18nProvider } from "@/components/i18n";
import { projects } from "@/lib/projects";
import { JsonLd, SITE_URL } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project=>({slug:project.slug})); }

export async function generateMetadata({params}:PageProps):Promise<Metadata>{
  const {slug}=await params; const project=projects.find(item=>item.slug===slug); if(!project)return {};
  const canonical=`/projects/${project.slug}`;
  return { title:`${project.name} — Projeto`, description:project.description, alternates:{canonical},
    openGraph:{title:`${project.name} | Silentra`,description:project.description,url:`${SITE_URL}${canonical}`,siteName:"Silentra",locale:"pt_PT",type:"article",images:[{url:project.image??"/og.png",width:1200,height:630,alt:project.name}]},
    twitter:{card:"summary_large_image",title:`${project.name} | Silentra`,description:project.description,images:[project.image??"/og.png"]},
  };
}

export default async function ProjectDetailPage({params}:PageProps){
  const {slug}=await params; const project=projects.find(item=>item.slug===slug); if(!project)notFound();
  const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"Início",item:SITE_URL},
    {"@type":"ListItem",position:2,name:"Projetos",item:`${SITE_URL}/projects`},
    {"@type":"ListItem",position:3,name:project.name,item:`${SITE_URL}/projects/${project.slug}`}
  ]};
  return <I18nProvider><JsonLd data={breadcrumb}/>
    <header className="border-b border-white/[0.07] bg-[#050505]"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8"><Link href="/" className="text-sm font-semibold tracking-wide text-white">Silentra</Link><div className="flex items-center gap-5"><Link href="/projects" className="text-xs text-[#999] hover:text-white">Todos os projetos</Link><Link href="/#contact" className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black">Falar connosco</Link></div></div></header>
    <main className="min-h-screen bg-[#050505]"><article className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#666]"><Link href="/" className="hover:text-white">Início</Link><span className="px-2">/</span><Link href="/projects" className="hover:text-white">Projetos</Link><span className="px-2">/</span><span className="text-[#aaa]">{project.name}</span></nav>
      <div className="max-w-4xl"><p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[#888]">SILENTRA / {project.category.toUpperCase()}</p>
        {project.status==="proposal"?<span className="rounded-full border border-[#d6b77a]/20 bg-[#d6b77a]/[0.08] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[#d6b77a]">Proposta de apresentação · Não aprovada</span>:<span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] uppercase tracking-[0.12em] text-[#aaa]">Projeto Silentra</span>}
        <h1 className="mt-5 text-balance text-[clamp(2.8rem,7vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-white">{project.name}</h1><p className="mt-6 max-w-3xl text-base leading-8 text-[#999] sm:text-lg">{project.summary}</p>
      </div>
      <div className="relative mt-12 aspect-[1900/983] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090909] sm:mt-16">
        {project.image?<Image src={project.image} alt={`Imagem de apresentação do projeto ${project.name}`} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover"/>:<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-dashed border-white/[0.12] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),transparent_68%)] px-6 text-center"><span className="text-sm text-[#888]">Imagem de apresentação por adicionar</span><code className="rounded-md border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-[#aaa]">/projects/{project.imageFile}</code></div>}
      </div>
      {project.status==="proposal"&&<p className="mt-5 max-w-3xl text-xs leading-6 text-[#777]">Este website é uma proposta de apresentação desenvolvida pela Silentra. Ainda não foi aprovado pelo respetivo proprietário e não representa necessariamente a presença digital oficial do negócio.</p>}
      <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20"><div className="space-y-14">
        <section><p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#777]">01 / Enquadramento</p><h2 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">O projeto</h2><p className="mt-5 max-w-3xl text-sm leading-8 text-[#999] sm:text-base">{project.description}</p></section>
        <section><p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#777]">02 / Objetivo</p><h2 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">O que procurámos resolver</h2><p className="mt-5 max-w-3xl text-sm leading-8 text-[#999] sm:text-base">{project.objective}</p></section>
        <section><p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#777]">03 / Abordagem</p><h2 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">Como foi pensado</h2><p className="mt-5 max-w-3xl text-sm leading-8 text-[#999] sm:text-base">{project.approach}</p></section>
        <section><p className="mb-5 text-[10px] uppercase tracking-[0.18em] text-[#777]">04 / Destaques</p><h2 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">Pontos principais</h2><ul className="mt-6 grid gap-3 sm:grid-cols-2">{project.highlights.map(item=><li key={item} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm leading-6 text-[#aaa]">{item}</li>)}</ul></section>
      </div><aside className="h-fit rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 lg:sticky lg:top-8"><p className="text-[10px] uppercase tracking-[0.18em] text-[#777]">Ficha do projeto</p><dl className="mt-6 space-y-5"><div><dt className="text-[10px] uppercase tracking-[0.12em] text-[#666]">Categoria</dt><dd className="mt-1 text-sm text-white">{project.category}</dd></div><div><dt className="text-[10px] uppercase tracking-[0.12em] text-[#666]">Área</dt><dd className="mt-1 text-sm text-white">{project.industry}</dd></div><div><dt className="text-[10px] uppercase tracking-[0.12em] text-[#666]">Estado</dt><dd className="mt-1 text-sm text-white">{project.status==="proposal"?"Proposta não aprovada":"Projeto apresentado"}</dd></div></dl><div className="mt-6 flex flex-wrap gap-2">{project.tags.map(tag=><span key={tag} className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[9px] uppercase tracking-[0.08em] text-[#888]">{tag}</span>)}</div><a href={project.externalUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black hover:bg-white/90">Visitar website</a><Link href="/projects" className="mt-4 inline-flex text-xs text-[#999] hover:text-white">Voltar a todos os projetos</Link></aside></div>
      <section className="mt-20 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-10"><p className="text-[10px] uppercase tracking-[0.18em] text-[#777]">Próximo passo</p><h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Queres algo pensado para o teu negócio?</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#999]">Conta-nos o que precisas. Podemos ajudar a transformar a ideia numa experiência digital clara, útil e feita à tua medida.</p><Link href="/#contact" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black">Falar connosco</Link></section>
    </article></main><Footer/>
  </I18nProvider>;
}

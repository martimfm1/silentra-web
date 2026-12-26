"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

type Locale = "pt" | "en";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);
const localeListeners = new Set<() => void>();

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "pt";
  const stored = window.localStorage.getItem("silentra-locale");
  if (stored === "pt" || stored === "en") return stored;
  return window.navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

let currentLocale: Locale = getInitialLocale();

function subscribeToLocale(callback: () => void) {
  localeListeners.add(callback);
  return () => localeListeners.delete(callback);
}

function getLocaleSnapshot() {
  return currentLocale;
}

function getServerLocaleSnapshot() {
  return "pt" as const;
}

function updateDocumentLanguage(locale: Locale) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale === "pt" ? "pt-PT" : "en";
  }
}

function setStoredLocale(next: Locale) {
  currentLocale = next;
  window.localStorage.setItem("silentra-locale", next);
  updateDocumentLanguage(next);
  localeListeners.forEach((listener) => listener());
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    updateDocumentLanguage(locale);
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale: setStoredLocale,
      toggleLocale: () => setStoredLocale(locale === "pt" ? "en" : "pt"),
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}

export const copy = {
  pt: {
    nav: {
      home: "Início",
      services: "Serviços",
      work: "Projetos",
      about: "Sobre",
      contact: "Contacto",
      talk: "Falar connosco",
      instagram: "Instagram @silentra.barbers",
    },
    hero: {
      badge: "Websites · Apps · SaaS · Automação",
      title: (
        <>
          Websites, apps e software
          <br />
          <span>à medida do teu negócio.</span>
        </>
      ),
      body: "Criamos websites, landing pages, aplicações web, SaaS e automações para negócios em qualquer parte do mundo. Projetos a partir de 75 €, com prazo típico de 3 dias — ajustado à complexidade.",
      contact: "Falar sobre o meu projeto",
      instagram: "Instagram @silentra.barbers",
      stats: [
        ["100%", "feito à medida"],
        ["Mobile", "desde o início"],
        ["Global", "trabalho remoto"],
      ],
    },
    services: {
      eyebrow: "O que fazemos",
      title: "Construímos o que o teu negócio precisa.",
      body: "Sem complicar. Escolhemos a solução certa para o objetivo e fazemos tudo para ela ser fácil de usar.",
      note: "Não sabes exatamente do que precisas?",
      link: "Explica-nos a ideia.",
      cards: [
        ["Websites", "Sites rápidos e claros que mostram o teu negócio, explicam o que fazes e facilitam o contacto."],
        ["Landing pages", "Páginas feitas para uma ação: pedir contacto, marcar, comprar ou apresentar um serviço."],
        ["Web apps", "Ferramentas online para gerir clientes, reservas, dinheiro, equipas ou processos do dia a dia."],
        ["SaaS", "Produtos completos, desde a primeira ideia até à versão que os teus clientes podem usar."],
        ["Automação & bots", "Tarefas repetitivas passam a acontecer sozinhas, poupando tempo à tua equipa."],
        ["Software à medida", "Quando uma solução pronta não chega, construímos exatamente o que o teu negócio precisa."],
      ],
    },
    work: {
      eyebrow: "Projetos selecionados",
      title: (
        <>
          Trabalho feito para <span>negócios reais.</span>
        </>
      ),
      body: "Websites e produtos digitais pensados para responder a objetivos concretos, com uma experiência cuidada em qualquer ecrã.",
      more: "Ver mais no GitHub",
      proposal: "Proposta de apresentação",
      categories: [
        "Plataforma SaaS",
        "Website de produto",
        "Portefólio profissional",
        "Website de barbearia",
        "Website de salão",
        "Website de cabeleireiro",
        "Website de barbearia",
      ],
      descriptions: [
        "Plataforma SaaS para gestão de barbearias, criada para reunir marcações, clientes, equipa e operação num único espaço. Inclui reservas online, agenda, gestão de clientes, fidelização, automações e ferramentas de análise.",
        "Website de apresentação para uma marca especializada em produtos e serviços de grooming, com foco na identidade da marca, clareza da oferta e contacto.",
        "Portefólio digital com uma apresentação cinematográfica, galeria interativa e navegação visual para dar destaque ao percurso e ao trabalho de Ricardo Vicente.",
        "Website para uma barbearia em Aveiro, com apresentação da equipa, serviços, preços, horários e acesso direto à marcação online.",
        "Website para o JB Studio Capilar, com duas localizações — Alcabideche e Sintra — e encaminhamento para a marcação na loja escolhida.",
        "Website institucional para um negócio de cabeleireiro e estética, organizado para apresentar serviços, equipa, trabalhos e informações essenciais.",
        "Website para a Cortes Belverde, pensado para apresentar a barbearia, os serviços, os preços e facilitar o contacto e a marcação.",
      ],
      tags: [
        ["Next.js", "UX/UI", "Reservas", "SaaS"],
        ["Next.js", "Identidade", "Landing page", "SEO"],
        ["Next.js", "GSAP", "Portefólio", "Experiência 3D"],
        ["Next.js", "Barbearia", "Marcações", "SEO"],
        ["Next.js", "Fresha", "Duas localizações", "SEO"],
        ["Next.js", "Cabeleireiro", "Estética", "SEO"],
        ["Next.js", "Barbearia", "Mobile-first", "SEO"],
      ],
    },
    why: {
      eyebrow: "Porque a Silentra",
      title: (
        <>
          Um site bonito <span>não chega.</span>
        </>
      ),
      body: "Tem de ser fácil de usar, rápido e levar as pessoas a fazer aquilo que procuras.",
      cards: [
        ["Feito à medida", "Nada de modelos iguais para toda a gente. Construímos a solução de acordo com o teu negócio."],
        ["Pensado para vender", "Cada página tem um objetivo claro: explicar, gerar confiança e levar a pessoa ao próximo passo."],
        ["Rápido", "Sites leves e rápidos, pensados para funcionar bem tanto no computador como no telemóvel."],
        ["Boa experiência", "Informação fácil de encontrar, botões claros e menos passos desnecessários para o utilizador."],
        ["Acompanhamento", "Depois de publicar, continuamos disponíveis para corrigir, melhorar e acrescentar o que for preciso."],
      ],
    },
    process: {
      eyebrow: "Como trabalhamos",
      title: (
        <>
          Simples de perceber. <span>Simples de começar.</span>
        </>
      ),
      steps: [
        ["01", "Falamos", "Percebemos o teu negócio, o que precisas e o que queres conseguir."],
        ["02", "Planeamos", "Definimos o que vai ser feito e qual é a forma mais simples de chegar ao resultado."],
        ["03", "Construímos", "Tratamos do design e do desenvolvimento, com foco no que realmente vai ser usado."],
        ["04", "Publicamos", "Colocamos tudo online e confirmamos que funciona como deve em computador e telemóvel."],
        ["05", "Continuamos", "Depois do lançamento, continuamos disponíveis para melhorias, alterações e suporte."],
      ],
    },
    tech: {
      eyebrow: "Tecnologia",
      title: "Ferramentas certas para cada projeto.",
    },
    cta: {
      eyebrow: "Vamos falar",
      title: (
        <>
          Tens uma ideia?
          <br />
          <span>Vamos fazê-la.</span>
        </>
      ),
      body: "Diz-nos o que precisas, mesmo que ainda não tenhas tudo definido. Respondemos, percebemos o problema e vemos contigo o melhor caminho.",
      email: "Enviar email",
      whatsapp: "Falar pelo WhatsApp",
      call: "Ligar",
      note: "Sem formulários longos. Sem complicar.",
    },
    footer: {
      description:
        "Websites, aplicações e software feitos à medida para negócios em qualquer parte do mundo.",
      company: "Empresa",
      services: "Serviços",
      projects: "Projetos",
      legal: "Legal",
      contact: "Contacto",
      privacy: "Política de privacidade",
      terms: "Termos de serviço",
      rights: "Todos os direitos reservados.",
    },
    language: "Idioma",
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      work: "Work",
      about: "About",
      contact: "Contact",
      talk: "Let's talk",
      instagram: "Instagram @silentra.barbers",
    },
    hero: {
      badge: "Websites · Apps · SaaS · Automation",
      title: (
        <>
          Websites, apps and software
          <br />
          <span>built around your business.</span>
        </>
      ),
      body: "We build websites, landing pages, web apps, SaaS products and automations for businesses worldwide. Projects start at €75, with a typical 3-day timeframe depending on complexity.",
      contact: "Talk about my project",
      instagram: "Instagram @silentra.barbers",
      stats: [
        ["100%", "made to fit"],
        ["Mobile", "from day one"],
        ["Global", "remote delivery"],
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "We build what your business needs.",
      body: "No unnecessary complexity. We choose the right solution for the goal and make it easy to use.",
      note: "Not sure exactly what you need?",
      link: "Tell us the idea.",
      cards: [
        ["Websites", "Fast, clear sites that show your business, explain what you do and make contact easy."],
        ["Landing pages", "Pages built for one action: get a lead, book, buy or present a service."],
        ["Web apps", "Online tools for managing customers, bookings, money, teams or day-to-day processes."],
        ["SaaS", "Complete products, from the first idea to a version your customers can actually use."],
        ["Automation & bots", "Repetitive tasks happen automatically, saving time for your team."],
        ["Custom software", "When off-the-shelf is not enough, we build exactly what your business needs."],
      ],
    },
    work: {
      eyebrow: "Selected work",
      title: (
        <>
          Built for <span>real businesses.</span>
        </>
      ),
      body: "Websites and digital products designed around clear goals, with a considered experience on every screen.",
      more: "See more on GitHub",
      proposal: "Presentation concept",
      categories: [
        "SaaS platform",
        "Product website",
        "Professional portfolio",
        "Barbershop website",
        "Salon website",
        "Hair & beauty website",
        "Barbershop website",
      ],
      descriptions: [
        "A SaaS platform for barbershop management, bringing bookings, clients, staff and daily operations together. Includes online booking, scheduling, client management, loyalty features, automations and analytics.",
        "A presentation website for a brand focused on grooming products and services, built around brand identity, a clear offer and easy contact.",
        "A digital portfolio with a cinematic introduction, interactive gallery and visual navigation to showcase Ricardo Vicente's background and work.",
        "A website for a barbershop in Aveiro, presenting its team, services, prices and opening hours, with a direct path to online booking.",
        "A website for JB Studio Capilar, covering two locations — Alcabideche and Sintra — and directing visitors to book at their chosen shop.",
        "An institutional website for a hair and beauty business, structured to present services, team, work and essential information.",
        "A website for Cortes Belverde, designed to present the barbershop, its services and prices, while making contact and booking easier.",
      ],
      tags: [
        ["Next.js", "UX/UI", "Bookings", "SaaS"],
        ["Next.js", "Branding", "Landing page", "SEO"],
        ["Next.js", "GSAP", "Portfolio", "3D experience"],
        ["Next.js", "Barbershop", "Bookings", "SEO"],
        ["Next.js", "Fresha", "Two locations", "SEO"],
        ["Next.js", "Hair salon", "Beauty", "SEO"],
        ["Next.js", "Barbershop", "Mobile-first", "SEO"],
      ],
    },
    why: {
      eyebrow: "Why Silentra",
      title: (
        <>
          A good-looking site <span>isn&apos;t enough.</span>
        </>
      ),
      body: "It needs to be easy to use, fast and guide people to the action you actually want.",
      cards: [
        ["Made to fit", "No one-size-fits-all templates. We build around your business and its needs."],
        ["Built to sell", "Every page has a clear job: explain, build trust and move people to the next step."],
        ["Fast", "Lightweight, fast sites designed to work well on both desktop and mobile."],
        ["Good experience", "Information is easy to find, buttons are clear and there are fewer unnecessary steps."],
        ["Ongoing support", "After launch, we stay available to fix, improve and add what you need."],
      ],
    },
    process: {
      eyebrow: "How we work",
      title: (
        <>
          Simple to understand. <span>Simple to start.</span>
        </>
      ),
      steps: [
        ["01", "Talk", "We understand your business, what you need and what you want to achieve."],
        ["02", "Plan", "We define what needs to be built and the simplest way to reach the result."],
        ["03", "Build", "We handle design and development with focus on what people will actually use."],
        ["04", "Launch", "We put everything online and make sure it works properly on desktop and mobile."],
        ["05", "Stay close", "After launch, we remain available for improvements, changes and support."],
      ],
    },
    tech: { eyebrow: "Technology", title: "The right tools for each project." },
    cta: {
      eyebrow: "Let's talk",
      title: (
        <>
          Have an idea?
          <br />
          <span>Let&apos;s build it.</span>
        </>
      ),
      body: "Tell us what you need, even if you have not figured everything out yet. We listen, understand the problem and help find the best path.",
      email: "Send email",
      whatsapp: "Chat on WhatsApp",
      call: "Call",
      note: "No long forms. No unnecessary steps.",
    },
    footer: {
      description:
        "Websites, applications and custom software for businesses worldwide.",
      company: "Company",
      services: "Services",
      projects: "Projects",
      legal: "Legal",
      contact: "Contact",
      privacy: "Privacy policy",
      terms: "Terms of service",
      rights: "All rights reserved.",
    },
    language: "Language",
  },
} as const;

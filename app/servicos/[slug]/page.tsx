import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service-page";
import { services } from "@/lib/services";

const SITE_URL = "https://www.silentra.me";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) return {};

  const canonical = `/servicos/${service.slug}`;

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      title: `${service.title} | Silentra`,
      description: service.description,
      url: `${SITE_URL}${canonical}`,
      siteName: "Silentra",
      locale: "pt_PT",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `Silentra — ${service.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Silentra`,
      description: service.description,
      images: ["/og.png"],
    },
  };
}

export default async function ServiceRoute({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  return <ServicePage service={service} />;
}

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { STUDIOS } from "@/data/studios";
import DetailingStudioLanding from "@/components/DetailingStudioLanding";

export async function generateStaticParams() {
  return Object.keys(STUDIOS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const studio = STUDIOS[slug];
  if (!studio) {
    return { title: "Studio Detailingu" };
  }
  return {
    title: `${studio.name} (${studio.city}) — Cennik Online & Rezerwacja`,
    description: studio.heroSubtitle,
  };
}

export default async function StudioSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const studio = STUDIOS[slug];

  if (!studio) {
    notFound();
  }

  return <DetailingStudioLanding studio={studio} />;
}

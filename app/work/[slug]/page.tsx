import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/work/CaseStudyDetail";
import {
  caseStudies,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
} from "@/lib/work";

type WorkDetailPageProps = {
  params: Promise<{ slug: string }>;
};

// Only the five real case study slugs are valid routes; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {};
  }

  const title = caseStudy.title;
  const description = caseStudy.heroDescription;
  const url = `/work/${caseStudy.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: `${title} | Nilo`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Nilo`,
      description,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(slug);

  return <CaseStudyDetail caseStudy={caseStudy} prev={prev} next={next} />;
}

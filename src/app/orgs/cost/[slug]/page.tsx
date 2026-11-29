import { notFound } from "next/navigation";

import { COST_PAGES } from "@/components/sites/kuaijing/app/data";
import { CostShell } from "@/components/sites/kuaijing/app/CostShell";
import { CostPageRenderer } from "@/components/sites/kuaijing/cost/CostPages";

export function generateStaticParams() {
  return COST_PAGES.map((page) => ({ slug: page.slug }));
}

export default async function CostRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = COST_PAGES.find((item) => item.slug === slug);
  if (!page) notFound();
  return (
    <CostShell page={page}>
      <CostPageRenderer slug={slug} />
    </CostShell>
  );
}

import { notFound } from "next/navigation";

import { RENT_PAGES } from "@/components/sites/kuaijing/app/data";
import { RentShell } from "@/components/sites/kuaijing/app/RentShell";
import { RentPageRenderer } from "@/components/sites/kuaijing/rent/RentPages";

export function generateStaticParams() {
  return RENT_PAGES.map((page) => ({ slug: page.slug }));
}

export default async function RentRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = RENT_PAGES.find((item) => item.slug === slug);
  if (!page) notFound();
  return (
    <RentShell page={page}>
      <RentPageRenderer slug={slug} />
    </RentShell>
  );
}

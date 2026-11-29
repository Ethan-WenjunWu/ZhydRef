import { notFound } from "next/navigation";

import { IOT_PAGES } from "@/components/sites/kuaijing/app/data";
import { IotShell } from "@/components/sites/kuaijing/app/IotShell";
import {
  IotPageRenderer,
  IotStandalone,
} from "@/components/sites/kuaijing/iot/IotPages";

const IOT_STANDALONE_SLUGS = ["park-gate", "park-monitor", "park-screen"];

export function generateStaticParams() {
  return [
    ...IOT_PAGES.map((page) => ({ slug: page.slug })),
    ...IOT_STANDALONE_SLUGS.map((slug) => ({ slug })),
  ];
}

export default async function IotPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (IOT_STANDALONE_SLUGS.includes(slug)) {
    return <IotStandalone slug={slug} />;
  }

  const page = IOT_PAGES.find((item) => item.slug === slug);
  if (!page) notFound();

  return (
    <IotShell page={page}>
      <IotPageRenderer slug={slug} />
    </IotShell>
  );
}

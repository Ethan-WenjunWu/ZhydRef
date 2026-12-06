import { notFound } from "next/navigation";

import {
  SETTINGS_APPLICATIONS_PAGE,
  SETTINGS_PAGES,
  SETTINGS_SPLIT_PAGE,
} from "@/components/sites/kuaijing/app/data";
import { SettingsPageRenderer } from "@/components/sites/kuaijing/app/SettingsPages";
import { SettingsShell } from "@/components/sites/kuaijing/app/SettingsShell";

const ALL_PAGES = [
  ...SETTINGS_PAGES,
  SETTINGS_SPLIT_PAGE,
  SETTINGS_APPLICATIONS_PAGE,
];

export function generateStaticParams() {
  return ALL_PAGES.map((page) => ({ slug: page.slug }));
}

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ALL_PAGES.find((item) => item.slug === slug);
  if (!page) notFound();

  return (
    <SettingsShell page={page}>
      <SettingsPageRenderer slug={slug} />
    </SettingsShell>
  );
}

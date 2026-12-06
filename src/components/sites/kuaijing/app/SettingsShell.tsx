"use client";

import { AppShell } from "./AppShell";
import {
  SETTINGS_SIDEBAR,
  settingsHref,
  type SettingsPage,
} from "./data";

export function SettingsShell({
  page,
  children,
}: {
  page: SettingsPage;
  children: React.ReactNode;
}) {
  const leafKey =
    page.slug === "payment-split"
      ? "menu-companyPayList-50003"
      : page.slug === "member-applications"
        ? "menu-companyDepartmentUser-30090"
        : page.key;

  return (
    <AppShell
      activeTopKey="menu-setting-30002"
      sidebar={SETTINGS_SIDEBAR}
      sidebarTitle="系统设置"
      sidebarTitleIcon="org-menu-system-setting"
      activeLeafKey={leafKey}
      activeTabKey={
        page.slug === "payment-split" || page.slug === "member-applications"
          ? page.key
          : undefined
      }
      tabTitle={page.name}
      tabIcon={page.icon}
      leafHref={settingsHref}
    >
      {children}
    </AppShell>
  );
}

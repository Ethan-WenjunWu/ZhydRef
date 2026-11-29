"use client";

import { AppShell } from "./AppShell";
import { RENT_SIDEBAR, rentHref, type RentPage } from "./data";

export function RentShell({ page, children }: { page: RentPage; children: React.ReactNode }) {
  return (
    <AppShell
      activeTopKey="menu-rent-30003"
      sidebar={RENT_SIDEBAR}
      sidebarTitle="租赁管理"
      sidebarTitleIcon="org-zulinguanli1"
      activeLeafKey={page.sidebarKey}
      activeTabKey={page.key}
      tabTitle={page.name}
      tabIcon={page.icon}
      leafHref={rentHref}
    >
      {children}
    </AppShell>
  );
}

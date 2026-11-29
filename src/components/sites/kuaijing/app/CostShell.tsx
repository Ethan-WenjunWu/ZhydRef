"use client";

import { AppShell } from "./AppShell";
import { COST_SIDEBAR, costHref, type CostPage } from "./data";

export function CostShell({ page, children }: { page: CostPage; children: React.ReactNode }) {
  return (
    <AppShell
      activeTopKey="menu-costManagement-31224"
      sidebar={COST_SIDEBAR}
      sidebarTitle="成本管理"
      sidebarTitleIcon="org-menu-chengbenguanli"
      activeLeafKey={page.sidebarKey}
      activeTabKey={page.key}
      tabTitle={page.name}
      tabIcon={page.icon}
      leafHref={costHref}
    >
      {children}
    </AppShell>
  );
}

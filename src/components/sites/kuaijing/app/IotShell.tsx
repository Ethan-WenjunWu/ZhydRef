"use client";

import { AppShell } from "./AppShell";
import { IOT_SIDEBAR, iotHref, type IotPage } from "./data";

export function IotShell({ page, children }: { page: IotPage; children: React.ReactNode }) {
  return (
    <AppShell
      activeTopKey="menu-iot-30011"
      sidebar={IOT_SIDEBAR}
      sidebarTitle="智慧物联"
      sidebarTitleIcon="org-menu-wulianwang"
      activeLeafKey={page.key}
      activeTabKey={page.key}
      tabTitle={page.name}
      tabIcon={page.icon}
      leafHref={iotHref}
    >
      {children}
    </AppShell>
  );
}

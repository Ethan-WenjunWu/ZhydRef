"use client";

import { useState, type ReactNode } from "react";

import { SkSelect } from "../app/SettingsUI";
import { FinPage } from "../finance/common";
import { CostFilterCard, type CostField } from "../cost/common";
import "./rent.css";

export function RentPage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <FinPage className={`rent-page${className ? ` ${className}` : ""}`}>{children}</FinPage>;
}

export function RentStats({ items }: { items: Array<{ label: string; value: ReactNode; hint?: boolean }> }) {
  return (
    <div className="rent-stats" style={{ "--cols": items.length } as React.CSSProperties}>
      {items.map((item) => (
        <div key={item.label} className="rent-stat">
          <span className="rent-stat-label">
            {item.label}
            {item.hint ? <i className="rent-hint">?</i> : null}
          </span>
          <strong className="rent-stat-value">{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

export function RentOrgTree({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState<Record<string, boolean>>({
    wisdom: defaultOpen,
    test: defaultOpen,
  });
  const toggle = (key: string) => setOpen((current) => ({ ...current, [key]: !current[key] }));
  return (
    <div className="rent-org-tree">
      <div className="rent-org-row is-root">
        <span className="rent-org-caret">▾</span>
        <span className="rent-org-icon">▤</span>
        <span className="rent-org-name">大连华安物业管理有限公司</span>
      </div>
      <div className="rent-org-children">
        <div className="rent-org-branch">
          <button type="button" className="rent-org-row is-child" onClick={() => toggle("wisdom")}>
            <span className="rent-org-caret">{open.wisdom ? "▾" : "▸"}</span>
            <span className="rent-org-icon">🏢</span>
            <span className="rent-org-name">智慧园区</span>
          </button>
          {open.wisdom ? <div className="rent-org-leaf-row">🏠 宿舍楼01</div> : null}
        </div>
        <div className="rent-org-branch">
          <button type="button" className="rent-org-row is-child" onClick={() => toggle("test")}>
            <span className="rent-org-caret">{open.test ? "▾" : "▸"}</span>
            <span className="rent-org-icon">🏢</span>
            <span className="rent-org-name">测试项目</span>
          </button>
          {open.test ? <div className="rent-org-leaf-row">🏠 测试楼宇</div> : null}
        </div>
      </div>
    </div>
  );
}

export function RentOrgPanel() {
  return (
    <div className="rent-org-panel">
      <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} className="rent-org-select" />
      <RentOrgTree />
    </div>
  );
}

export function RentStatusTree({
  root,
  statuses,
  active,
  onChange,
}: {
  root: string;
  statuses: string[];
  active: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="rent-status-tree">
      <button
        type="button"
        className={`rent-status-root${active === 0 ? " is-active" : ""}`}
        onClick={() => onChange(0)}
      >
        <span className="rent-status-caret">▾</span>
        <span className="rent-status-icon">▤</span>
        {root}
      </button>
      <div className="rent-status-children">
        {statuses.map((status, index) => (
          <button
            key={status}
            type="button"
            className={`rent-status-item${active === index + 1 ? " is-active" : ""}`}
            onClick={() => onChange(index + 1)}
          >
            <span className="rent-status-branch">├</span>
            <span className="rent-status-icon">▤</span>
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RentSplit({
  status,
  children,
}: {
  status?: { root: string; statuses: string[]; active: number; onChange: (index: number) => void };
  children: ReactNode;
}) {
  return (
    <div className="rent-split">
      <aside className="rent-split-side">
        {status ? <RentStatusTree {...status} /> : null}
        <RentOrgPanel />
      </aside>
      <section className="rent-split-main">{children}</section>
    </div>
  );
}

export function RentFullSplit({ children }: { children: ReactNode }) {
  return (
    <div className="rent-split rent-split-org-only">
      <aside className="rent-split-side">
        <RentOrgPanel />
      </aside>
      <section className="rent-split-main">{children}</section>
    </div>
  );
}

export { CostFilterCard as RentFilterCard };
export type RentField = CostField;

"use client";

import { useState, type ReactNode } from "react";

import { DownIcon } from "../app/icons";
import { SkButton, SkInput, SkSelect } from "../app/SettingsUI";
import { FinPage, FinSearchTop } from "../finance/common";
import { OfficeField } from "../office/common";
import "./cost.css";

export function CostPage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <FinPage className={`cost-page${className ? ` ${className}` : ""}`}>{children}</FinPage>;
}

export { FinSearchTop as CostSearchTop };

export type CostField = {
  label: string;
  kind?: "input" | "select" | "date" | "range" | "amount";
  placeholder?: string;
  options?: string[];
  value?: string;
};

function CostControl({ field }: { field: CostField }) {
  if (field.kind === "range") {
    return (
      <div className="cost-range">
        <SkInput type="date" placeholder="开始日期" />
        <span className="cost-range-arrow">→</span>
        <SkInput type="date" placeholder="结束日期" />
      </div>
    );
  }
  if (field.kind === "amount") {
    return (
      <div className="cost-range">
        <SkInput placeholder="起数" />
        <span className="cost-range-arrow">~</span>
        <SkInput placeholder="至数" />
      </div>
    );
  }
  if (field.kind === "date") return <SkInput type="date" placeholder={field.placeholder ?? "请选择日期"} />;
  if (field.kind === "select") {
    return <SkSelect placeholder={field.placeholder ?? "请选择"} options={field.options} defaultValue={field.value} />;
  }
  return <SkInput placeholder={field.placeholder ?? `请输入${field.label}`} defaultValue={field.value} />;
}

export function CostFieldGrid({ fields, cols = 4 }: { fields: CostField[]; cols?: number }) {
  return (
    <div className="fin-filter-grid cost-filter-grid" style={{ "--cols": cols } as React.CSSProperties}>
      {fields.map((field) => (
        <OfficeField key={field.label} label={field.label}>
          <CostControl field={field} />
        </OfficeField>
      ))}
    </div>
  );
}

export function CostFilterCard({
  fields,
  cols = 4,
  chips,
  collapsible = false,
  defaultExpanded = true,
  footer = "search",
  quickFilter = false,
  onSearch,
}: {
  fields: CostField[];
  cols?: number;
  chips?: string[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
  footer?: "search" | "contract" | "none";
  quickFilter?: boolean;
  onSearch?: () => void;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const toggle = (
    <button type="button" className="cost-text-link" onClick={() => setExpanded((value) => !value)}>
      {expanded ? "收起" : "展开"} <DownIcon className={expanded ? "cost-caret is-up" : "cost-caret"} />
    </button>
  );
  return (
    <div className="op-card is-plain cost-filter-card">
      {chips ? (
        <div className="fin-chips cost-filter-chips">
          <div className="fin-chip-list">
            {chips.map((chip) => (
              <span key={chip} className="fin-chip">{chip}<i>×</i></span>
            ))}
          </div>
          <div className="fin-chip-actions">
            <button type="button" className="fin-clear">清除选项</button>
            <button type="button" className="fin-link">快捷筛选管理</button>
            {collapsible ? toggle : null}
          </div>
        </div>
      ) : (
        <div className="cost-filter-head">
          <span className="cost-filter-ghost">未选择筛选字段</span>
          <div className="cost-filter-actions">
            <button type="button" className="cost-text-link is-danger">清除选项</button>
            {quickFilter ? <button type="button" className="cost-text-link">快捷筛选管理</button> : null}
            {collapsible ? toggle : null}
          </div>
        </div>
      )}
      {expanded ? (
        <>
          <CostFieldGrid fields={fields} cols={cols} />
          {footer === "search" ? (
            <div className="cost-filter-footer">
              <SkButton variant="primary" onClick={onSearch}>搜索</SkButton>
              <SkButton>重置</SkButton>
            </div>
          ) : null}
          {footer === "contract" ? (
            <div className="cost-filter-footer">
              <SkButton>设 置</SkButton>
              <SkButton>设为快捷筛选</SkButton>
              <SkButton variant="primary" onClick={onSearch}>搜索</SkButton>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

export function CostInlineSearch({
  placeholder,
  action,
  onAction,
  extra,
}: {
  placeholder: string;
  action?: string;
  onAction?: () => void;
  extra?: ReactNode;
}) {
  return (
    <div className="cost-inline-search">
      <div className="fin-search-input">
        <SkInput placeholder={placeholder} />
        <button type="button" className="fin-search-btn" aria-label="search">
          ⌕
        </button>
      </div>
      <div className="cost-inline-actions">
        {extra}
        {action ? <SkButton variant="primary" onClick={onAction}>{action}</SkButton> : null}
      </div>
    </div>
  );
}

export function CostDropdown({
  label,
  items,
  variant = "default",
}: {
  label: ReactNode;
  items: Array<{ label: string; onClick?: () => void }>;
  variant?: "primary" | "default";
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="cost-dropdown">
      <SkButton variant={variant} onClick={() => setOpen((value) => !value)}>{label}</SkButton>
      {open ? (
        <div className="cost-dropdown-list">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setOpen(false);
                item.onClick?.();
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function CostSimpleTableCard({
  title,
  action,
  onAction,
  columns,
  rows = [],
  total,
  extra,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  columns: string[];
  rows?: ReactNode[][];
  total?: number;
  extra?: ReactNode;
}) {
  return (
    <div className="op-card fin-table-card cost-simple-card">
      <div className="fin-table-head">
        <strong>{title}</strong>
        <div className="op-actions">
          {extra}
          {action ? <SkButton variant="primary" onClick={onAction}>{action}</SkButton> : null}
        </div>
      </div>
      <table className="cost-simple-table">
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((row, rowIndex) => (
            <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
          )) : (
            <tr>
              <td colSpan={columns.length}>
                <div className="cost-empty-inline">
                  <span className="cost-empty-icon">▱</span>
                  <span>暂无数据</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {total ? <div className="cost-simple-footer">共{total}条 <span className="fin-page-box">1</span> 10 条/页</div> : null}
    </div>
  );
}

export function CostSection({ title, extra, children }: { title: string; extra?: ReactNode; children: ReactNode }) {
  return (
    <section className="op-card cost-section">
      <div className="cost-section-head">
        <strong><i className="cost-section-bar" />{title}</strong>
        {extra}
      </div>
      {children}
    </section>
  );
}

export function statusDot(text: string, on = true) {
  return <span className={`cost-status ${on ? "is-on" : "is-off"}`}><i />{text}</span>;
}

export function companyTree() {
  return (
    <div className="cost-company-tree">
      <div className="cost-tree-row is-root">▾ 大连华安物业管理有限公司</div>
      <div className="cost-tree-row is-child">🏢 智慧园区</div>
      <div className="cost-tree-row is-child">🏢 测试项目</div>
    </div>
  );
}

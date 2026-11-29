"use client";

import { useState, type ReactNode } from "react";

import { SpriteIcon } from "../app/icons";
import {
  SkButton,
  SkModal,
  SkSelect,
  SkTable,
  type SkColumn,
} from "../app/SettingsUI";

import "./iot.css";

export type IotMenuItem = {
  name: string;
  icon?: string;
  children?: IotMenuItem[];
  external?: boolean;
};

export function IotSidebar({
  brand,
  icon,
  items,
  active,
  onChange,
  defaultOpen = [],
}: {
  brand: string;
  icon?: string;
  items: IotMenuItem[];
  active: string;
  onChange: (name: string) => void;
  defaultOpen?: string[];
}) {
  const [open, setOpen] = useState<string[]>(defaultOpen);

  const render = (list: IotMenuItem[], depth = 0) =>
    list.map((item) =>
      item.children?.length ? (
        <div key={item.name}>
          <button
            type="button"
            className={`io-sub-group${open.includes(item.name) ? " is-open" : ""}`}
            style={{ paddingLeft: 12 + depth * 14 }}
            onClick={() =>
              setOpen((current) =>
                current.includes(item.name)
                  ? current.filter((name) => name !== item.name)
                  : [...current, item.name],
              )
            }
          >
            <span>{item.name}</span>
            <span className="io-sub-caret">⌃</span>
          </button>
          {open.includes(item.name) ? render(item.children, depth + 1) : null}
        </div>
      ) : (
        <button
          key={item.name}
          type="button"
          className={`io-sub-item${active === item.name ? " is-active" : ""}`}
          style={{ paddingLeft: 12 + depth * 18 }}
          onClick={() => onChange(item.name)}
        >
          {item.icon ? <SpriteIcon name={item.icon} className="io-sub-item-icon" /> : null}
          <span>{item.name}</span>
        </button>
      ),
    );

  return (
    <aside className="io-sub-side">
      <div className="io-sub-brand">
        {icon ? <SpriteIcon name={icon} className="io-sub-brand-icon" /> : null}
        <strong>{brand}</strong>
      </div>
      <div className="io-sub-menu">{render(items)}</div>
    </aside>
  );
}

export function IoField({
  label,
  required = false,
  children,
}: {
  label?: ReactNode;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="io-field">
      {label ? (
        <label className="io-field-label">
          {required ? <span className="sk-required-mark">*</span> : null}
          {label}
        </label>
      ) : null}
      {children}
    </div>
  );
}

export function IotSearch({
  fields,
  columns = 4,
  onSearch,
  onReset,
  actions,
}: {
  fields: ReactNode[];
  columns?: 3 | 4 | 5 | 6;
  onSearch?: () => void;
  onReset?: () => void;
  actions?: ReactNode;
}) {
  return (
    <div className="io-search">
      <div className="io-search-top">
        <span>未选择筛选字段</span>
        <span className="io-search-actions">
          <button type="button" className="io-link" onClick={onReset}>清除选项</button>
          <span>⌃ 收起</span>
        </span>
      </div>
      <div className={`io-filter-grid${columns === 4 ? "" : ` cols-${columns}`}`}>
        {fields}
        <div className="io-filter-actions">
          {actions ?? (
            <>
              <SkButton variant="primary" onClick={onSearch}>搜 索</SkButton>
              <SkButton onClick={onReset}>重 置</SkButton>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function IotListCard({
  title,
  actions,
  columns,
  rows = [],
  className = "",
  emptyText = "暂无数据",
}: {
  title: ReactNode;
  actions?: ReactNode;
  columns: SkColumn[];
  rows?: ReactNode[][];
  className?: string;
  emptyText?: string;
}) {
  return (
    <div className="io-list-card">
      <div className="io-list-head">
        <strong>{title}</strong>
        <div className="io-toolbar-actions">{actions}</div>
      </div>
      <SkTable columns={columns} rows={rows} emptyText={emptyText} className={className} />
    </div>
  );
}

export function IotStats({
  items,
}: {
  items: { label: string; value: ReactNode; sub?: ReactNode; tone?: string; icon?: string }[];
}) {
  return (
    <div className="io-stats">
      {items.map((item) => (
        <div key={item.label} className={`io-stat-card${item.tone ? ` is-${item.tone}` : ""}`}>
          <span className="io-stat-icon">
            {item.icon ? <SpriteIcon name={item.icon} /> : "◎"}
          </span>
          <div>
            <div className="label">{item.label}</div>
            <div className="value">{item.value}</div>
            {item.sub ? <div className="sub">{item.sub}</div> : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export function IotFormDialog({
  open,
  title,
  onClose,
  onSubmit,
  width = 620,
  children,
  okText = "确 定",
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit?: () => void;
  width?: number;
  children: ReactNode;
  okText?: string;
}) {
  return (
    <SkModal
      open={open}
      title={title}
      width={width}
      onClose={onClose}
      footer={
        <>
          <SkButton onClick={onClose}>取 消</SkButton>
          <SkButton variant="primary" onClick={onSubmit ?? onClose}>{okText}</SkButton>
        </>
      }
    >
      {children}
    </SkModal>
  );
}

export function IotSelect({ placeholder, options = [], value, defaultValue, onChange, disabled }: {
  placeholder: string;
  options?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <SkSelect
      placeholder={placeholder}
      options={options}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      disabled={disabled}
    />
  );
}

export function IotFormGrid({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={`io-form-grid${cols === 3 ? " cols-3" : ""}`}>{children}</div>;
}

export function IotRadioRow({
  label,
  name,
  options,
  defaultValue,
}: {
  label: ReactNode;
  name: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div className="io-field">
      <label className="io-field-label">{label}</label>
      <div className="io-radio-row">
        {options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              defaultChecked={
                defaultValue ? option === defaultValue : index === 0
              }
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export function IotSectionTitle({ children }: { children: ReactNode }) {
  return <div className="io-form-section">{children}</div>;
}

export function IotTabsLine({
  items,
  active,
  onChange,
}: {
  items: string[];
  active: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="io-tabs-line" role="tablist">
      {items.map((item, index) => (
        <button
          key={item}
          type="button"
          role="tab"
          aria-selected={index === active}
          className={index === active ? "is-active" : ""}
          onClick={() => onChange(index)}
        >
          <span className="io-tab-dot" />
          {item}
        </button>
      ))}
    </div>
  );
}

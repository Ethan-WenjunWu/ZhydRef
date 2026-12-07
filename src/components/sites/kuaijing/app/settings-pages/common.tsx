"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { DownIcon } from "../icons";
import {
  SkButton,
  SkCheckbox,
  SkModal,
  SkSelect,
  SkUpload,
} from "../SettingsUI";

export const NOW = "2026-11-27 16:45:00";

export const MODULES = [
  "数据中心",
  "资产管理",
  "资源管理",
  "招商管理",
  "客商管理",
  "租赁管理",
  "业务财务",
  "运营管理",
  "成本管理",
  "物业管理",
  "行政办公",
  "智慧物联",
  "系统设置",
  "个人设置",
];

export type DirectoryUser = {
  name: string;
  phone: string;
  dept: string;
  no: string;
};

export const ALL_USERS: DirectoryUser[] = [
  { name: "王", phone: "+86 155****6033", dept: "大连华安物业管理有限公司、维修组", no: "1" },
  { name: "AAA", phone: "+86 138****5678", dept: "大连华安物业管理有限公司", no: "13" },
  { name: "李保洁", phone: "+86 139****0001", dept: "保洁组", no: "2" },
  { name: "张保洁", phone: "+86 139****0002", dept: "保洁组", no: "3" },
  { name: "宋保洁", phone: "+86 139****0003", dept: "保洁组", no: "4" },
  { name: "王保洁长", phone: "+86 139****0005", dept: "保洁组", no: "5" },
  { name: "李安保", phone: "+86 139****0006", dept: "安保组", no: "6" },
  { name: "张安保", phone: "+86 139****0007", dept: "安保组", no: "7" },
  { name: "刘安保", phone: "+86 139****0008", dept: "安保组", no: "8" },
  { name: "常安保长", phone: "+86 139****0009", dept: "安保组", no: "9" },
  { name: "周维修", phone: "+86 139****0010", dept: "维修组", no: "10" },
  { name: "吴维修", phone: "+86 139****0011", dept: "维修组", no: "11" },
  { name: "郑维修长", phone: "+86 139****0012", dept: "维修组", no: "12" },
  { name: "ttt", phone: "+86 132****5678", dept: "物资组", no: "14" },
];

export function Field({
  label,
  required = false,
  children,
  className = "",
}: {
  label?: ReactNode;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`sk-field${className ? ` ${className}` : ""}`}>
      {label ? (
        <label className="sk-field-label">
          {required ? <span className="sk-required-mark">*</span> : null}
          {label}
        </label>
      ) : null}
      {children}
    </div>
  );
}

export function SearchActions({
  onClear,
  collapsed = false,
  onToggle,
}: {
  onClear?: () => void;
  collapsed?: boolean;
  onToggle?: () => void;
}) {
  return (
    <span className="sk-search-actions">
      <span className="sk-link" onClick={onClear}>
        清除选项
      </span>
      <span className="sk-collapse" onClick={onToggle}>
        {collapsed ? (
          <DownIcon />
        ) : (
          <svg
            viewBox="64 64 896 896"
            fill="currentColor"
            aria-hidden
            width="12"
            height="12"
          >
            <path d="M890.5 755.3L537.9 269.2c-12.8-17.6-39-17.6-51.7 0L133.5 755.3A8 8 0 00140 768h75c5.1 0 9.9-2.5 12.9-6.6L512 369.8l284.1 391.6c3 4.1 7.8 6.6 12.9 6.6h75c6.5 0 10.3-7.4 6.5-12.7z" />
          </svg>
        )}
        <span>{collapsed ? "展开" : "收起"}</span>
      </span>
    </span>
  );
}

export function InnerMenu({
  items,
  active = 0,
  onChange,
  className = "",
}: {
  items: ReactNode[];
  active?: number;
  onChange?: (index: number) => void;
  className?: string;
}) {
  return (
    <div className={`sk-inner-menu${className ? ` ${className}` : ""}`}>
      {items.map((item, index) => (
        <button
          key={index}
          type="button"
          className={`sk-inner-item${index === active ? " is-active" : ""}`}
          onClick={() => onChange?.(index)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function HelpTip({ text }: { text: string }) {
  const iconRef = useRef<HTMLSpanElement>(null);
  const [position, setPosition] = useState<{ left: number; bottom: number } | null>(
    null,
  );

  const show = () => {
    const rect = iconRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition({
      left: rect.left + rect.width / 2 - 125,
      bottom: window.innerHeight - rect.top + 15,
    });
  };

  return (
    <>
      <span
        ref={iconRef}
        className="sk-help-tip"
        onMouseEnter={show}
        onMouseLeave={() => setPosition(null)}
      >
        <svg viewBox="64 64 896 896" aria-hidden="true">
          <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" />
          <path d="M623.6 316.7C593.6 290.4 554 276 512 276s-81.6 14.5-111.6 40.7C369.2 344 352 380.7 352 420v7.6c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V420c0-44.1 43.1-80 96-80s96 35.9 96 80c0 31.1-22 59.6-56.1 72.7-21.2 8.1-39.2 22.3-52.1 40.9-13.1 19-19.9 41.8-19.9 64.9V620c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8v-22.7a48.3 48.3 0 0130.9-44.8c59-22.7 97.1-74.7 97.1-132.5.1-39.3-17.1-76-48.3-103.3zM472 732a40 40 0 1080 0 40 40 0 10-80 0z" />
        </svg>
      </span>
      {position
        ? createPortal(
            <div
              className="sk-tooltip"
              role="tooltip"
              style={{ left: position.left, bottom: position.bottom }}
            >
              {text}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

export function FormRow({
  label,
  required = false,
  children,
  hint,
}: {
  label: ReactNode;
  required?: boolean;
  children: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div className="sk-form-row">
      <div className="sk-form-label">
        {required ? <span className="sk-required-mark">*</span> : null}
        {label}
      </div>
      <div className="sk-form-control">
        {children}
        {hint ? <div className="sk-form-hint">{hint}</div> : null}
      </div>
    </div>
  );
}

export function UploadTile({
  square = false,
  label = "上传",
  value,
  onChange,
}: {
  square?: boolean;
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <SkUpload square={square} label={label} value={value} onChange={onChange} />
  );
}

export function CheckCell({
  checked,
  onChange,
  disabled = false,
  indeterminate = false,
}: {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  indeterminate?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : checked}
      disabled={disabled}
      className={`sk-checkbox-box${checked ? " is-checked" : ""}${
        indeterminate ? " is-indeterminate" : ""
      }`}
      onClick={onChange}
    />
  );
}

export type MoreItem = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  tone?: "primary" | "danger";
};

export function MoreMenu({
  items,
  label = "更多",
  className = "",
  buttonVariant = "default",
  showCaret = true,
  icon,
  menuWidth = 118,
  menuClassName = "",
}: {
  items: MoreItem[];
  label?: ReactNode;
  className?: string;
  buttonVariant?: "default" | "text";
  showCaret?: boolean;
  icon?: ReactNode;
  menuWidth?: number;
  menuClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  const openMenu = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (!open) {
      const rect = ref.current?.getBoundingClientRect();
      if (rect) {
        setMenuPos({
          top: rect.bottom + 4,
          left: Math.max(
            8,
            Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8),
          ),
        });
      }
      setPortalTarget(
        (ref.current?.closest(".kuaijing-app") as HTMLElement | null) ?? document.body,
      );
      setOpen(true);
    }
  };

  const scheduleClose = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setOpen(false);
    }, 100);
  };

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  return (
    <div
      className={`sk-more-wrap${className ? ` ${className}` : ""}`}
      ref={ref}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <SkButton variant={buttonVariant} onClick={openMenu}>
        {icon}
        {label}
        {showCaret ? <DownIcon /> : null}
      </SkButton>
      {open && portalTarget
        ? createPortal(
            <div
              className={`sk-more-menu${menuClassName ? ` ${menuClassName}` : ""}`}
              role="menu"
              style={menuPos ? { top: menuPos.top, left: menuPos.left } : undefined}
              onMouseDown={(event) => event.stopPropagation()}
              onMouseEnter={openMenu}
              onMouseLeave={scheduleClose}
            >
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  className={`sk-more-item${item.tone ? ` is-${item.tone}` : ""}`}
                  disabled={item.disabled}
                  onClick={() => {
                    setOpen(false);
                    item.onClick();
                  }}
                >
                  {item.icon}
                  <span className="sk-more-item-text">{item.label}</span>
                </button>
              ))}
            </div>,
            portalTarget,
          )
        : null}
    </div>
  );
}

export function PickerModal({
  open,
  title,
  people = ALL_USERS,
  exclude = [],
  selected,
  onChange,
  onClose,
  onOk,
  okText = "确 定",
}: {
  open: boolean;
  title: string;
  people?: DirectoryUser[];
  exclude?: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  onClose: () => void;
  onOk: () => void;
  okText?: string;
  showDeptPicker?: boolean;
}) {
  const [keyword, setKeyword] = useState("");
  const visible = people.filter((person) => person.name.includes(keyword));
  const selectable = visible.filter((person) => !exclude.includes(person.name));
  const allSelected =
    selectable.length > 0 &&
    selectable.every((person) => selected.includes(person.name));

  const toggle = (name: string) => {
    onChange(
      selected.includes(name)
        ? selected.filter((item) => item !== name)
        : [...selected, name],
    );
  };

  return (
    <SkModal
      open={open}
      title={title}
      width={800}
      className="sk-role-picker-modal"
      onClose={onClose}
      footer={
        <>
          <SkButton onClick={onClose}>取 消</SkButton>
          <SkButton variant="primary" onClick={onOk}>
            {okText}
          </SkButton>
        </>
      }
    >
      <div className="sk-rp-card">
        <div className="sk-rp-left">
          <div className="sk-rp-tools">
            <div className="sk-rp-type">
              <span>成员</span>
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z" />
              </svg>
            </div>
            <div className="sk-rp-search">
              <input
                placeholder="请输入姓名"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
              />
              <button type="button" className="sk-rp-search-btn" aria-label="search">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="sk-rp-crumb">
            全部
            <span className="sk-rp-crumb-sep">/</span>
          </div>
          <SkCheckbox
            label="全选"
            className="sk-rp-all"
            checked={allSelected}
            onChange={(checked) => {
              if (checked) {
                onChange(
                  Array.from(
                    new Set([...selected, ...selectable.map((person) => person.name)]),
                  ),
                );
              } else {
                onChange(
                  selected.filter(
                    (name) => !selectable.some((person) => person.name === name),
                  ),
                );
              }
            }}
          />
          <div className="sk-rp-dept-row">
            <span className="sk-rp-avatar is-dept">
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M640.6 429.8h257.1c7.9 0 14.3-6.4 14.3-14.3V158.3c0-7.9-6.4-14.3-14.3-14.3H640.6c-7.9 0-14.3 6.4-14.3 14.3v92.9H490.6c-3.9 0-7.1 3.2-7.1 7.1v221.5h-85.7v-96.5c0-7.9-6.4-14.3-14.3-14.3H126.3c-7.9 0-14.3 6.4-14.3 14.3v257.2c0 7.9 6.4 14.3 14.3 14.3h257.1c7.9 0 14.3-6.4 14.3-14.3V544h85.7v221.5c0 3.9 3.2 7.1 7.1 7.1h135.7v92.9c0 7.9 6.4 14.3 14.3 14.3h257.1c7.9 0 14.3-6.4 14.3-14.3v-257c0-7.9-6.4-14.3-14.3-14.3h-257c-7.9 0-14.3 6.4-14.3 14.3v100h-78.6v-393h78.6v100c0 7.9 6.4 14.3 14.3 14.3zm53.5-217.9h150V362h-150V211.9zM329.9 587h-150V437h150v150zm364.2 75.1h150v150.1h-150V662.1z" />
              </svg>
            </span>
            <span className="sk-rp-name">后勤部</span>
            <button type="button" className="sk-rp-dept-btn" aria-label="department">
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M908 640H804V488c0-4.4-3.6-8-8-8H548v-96h108c8.8 0 16-7.2 16-16V80c0-8.8-7.2-16-16-16H368c-8.8 0-16 7.2-16 16v288c0 8.8 7.2 16 16 16h108v96H228c-4.4 0-8 3.6-8 8v152H116c-8.8 0-16 7.2-16 16v288c0 8.8 7.2 16 16 16h288c8.8 0 16-7.2 16-16V656c0-8.8-7.2-16-16-16H292v-88h440v88H620c-8.8 0-16 7.2-16 16v288c0 8.8 7.2 16 16 16h288c8.8 0 16-7.2 16-16V656c0-8.8-7.2-16-16-16zm-564 76v168H176V716h168zm84-408V140h168v168H428zm420 576H680V716h168v168z" />
              </svg>
            </button>
          </div>
          {visible.map((person) => {
            const disabled = exclude.includes(person.name);
            return (
              <label key={person.name} className="sk-rp-row">
                <SkCheckbox
                  checked={!disabled && selected.includes(person.name)}
                  disabled={disabled}
                  onChange={() => toggle(person.name)}
                />
                <span className="sk-rp-avatar">{person.name.slice(0, 1)}</span>
                <span className="sk-rp-name">{person.name}</span>
              </label>
            );
          })}
        </div>
        <div className="sk-rp-right">
          <div className="sk-rp-right-head">
            <span>已选择：</span>
            {selected.length ? (
              <button
                type="button"
                className="sk-rp-clear"
                onClick={() => onChange([])}
              >
                清空
              </button>
            ) : null}
          </div>
          {selected.map((name) => (
            <div key={name} className="sk-rp-row is-selected">
              <span className="sk-rp-avatar">{name.slice(0, 1)}</span>
              <span className="sk-rp-name">{name}</span>
              <button
                type="button"
                className="sk-rp-remove"
                aria-label="remove"
                onClick={() => toggle(name)}
              >
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M512 64c247.4 0 448 200.6 448 448S759.4 960 512 960 64 759.4 64 512 264.6 64 512 64zm127.98 274.82h-.04l-.08.06L512 466.75 384.14 338.88c-.04-.05-.06-.06-.08-.06a.12.12 0 00-.07 0c-.03 0-.05.01-.09.05l-45.02 45.02a.2.2 0 00-.05.09.12.12 0 000 .07v.02a.27.27 0 00.06.06L466.75 512 338.88 639.86c-.05.04-.06.06-.06.08a.12.12 0 000 .07c0 .03.01.05.05.09l45.02 45.02a.2.2 0 00.09.05.12.12 0 00.07 0c.02 0 .04-.01.08-.05L512 557.25l127.86 127.87c.04.04.06.05.08.05a.12.12 0 00.07 0c.03 0 .05-.01.09-.05l45.02-45.02a.2.2 0 00.05-.09.12.12 0 000-.07v-.02a.27.27 0 00-.05-.06L557.25 512l127.87-127.86c.04-.04.05-.06.05-.08a.12.12 0 000-.07c0-.03-.01-.05-.05-.09l-45.02-45.02a.2.2 0 00-.09-.05.12.12 0 00-.07 0z" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </SkModal>
  );
}

export function StatusSelect({
  value,
  onChange,
  placeholder = "请选择状态",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <SkSelect
      placeholder={placeholder}
      value={value}
      options={["开启", "关闭"]}
      onChange={onChange}
    />
  );
}

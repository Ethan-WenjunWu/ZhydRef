"use client";

/* eslint-disable @next/next/no-img-element */

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { createPortal } from "react-dom";
import { EMPTY_SVG } from "./empty-svg";
import { CloseCircleIcon, CloseIcon, DownIcon, ReloadIcon } from "./icons";
import "./kuaijing-settings.css";

export function SkButton({
  children,
  variant = "default",
  size = "md",
  disabled = false,
  className = "",
  onClick,
  title,
}: {
  children: ReactNode;
  variant?: "default" | "primary" | "outline" | "text" | "danger";
  size?: "md" | "sm";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <button
      type="button"
      className={`sk-btn sk-btn-${variant} sk-btn-${size}${className ? ` ${className}` : ""}`}
      disabled={disabled}
      title={title}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function SkInput({
  placeholder,
  defaultValue,
  value,
  onChange,
  onEnter,
  className = "",
  type = "text",
  disabled = false,
  min,
}: {
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  onEnter?: () => void;
  className?: string;
  type?: string;
  disabled?: boolean;
  min?: number;
}) {
  return (
    <input
      className={`sk-input${className ? ` ${className}` : ""}`}
      placeholder={placeholder}
      defaultValue={value === undefined ? defaultValue : undefined}
      value={value}
      type={type}
      min={min}
      disabled={disabled}
      onChange={(event) => onChange?.(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") onEnter?.();
      }}
    />
  );
}

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

export function SkDatePicker({
  value,
  onChange,
  placeholder = "请选择日期",
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => {
    const parsed = value ? new Date(`${value}T00:00:00`) : new Date();
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  });
  const [position, setPosition] = useState<{ top: number; left: number } | null>(
    null,
  );
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const openPanel = () => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) {
      setPosition({
        top: rect.bottom + 4,
        left: Math.max(8, Math.min(rect.left, window.innerWidth - 288)),
      });
    }
    setPortalTarget(
      (wrapRef.current?.closest(".kuaijing-app") as HTMLElement | null) ??
        document.body,
    );
    if (value) {
      const parsed = new Date(`${value}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) setView(parsed);
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (
        !wrapRef.current?.contains(event.target as Node) &&
        !panelRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const startDate = new Date(year, month, 1 - firstWeekday);
  const cells = Array.from(
    { length: 42 },
    (_, index) =>
      new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate() + index,
      ),
  );
  const today = new Date();
  const selectedDate = value ? new Date(`${value}T00:00:00`) : null;

  const pick = (date: Date) => {
    onChange(
      `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`,
    );
    setOpen(false);
  };

  return (
    <div className={`sk-datepicker${className ? ` ${className}` : ""}`} ref={wrapRef}>
      <input
        className="sk-input sk-datepicker-input"
        readOnly
        value={value}
        placeholder={placeholder}
        onClick={openPanel}
      />
      <span className="sk-datepicker-icon" onClick={openPanel}>
        <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
          <path d="M880 184H712v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H384v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H144c-17.7 0-32 14.3-32 32v664c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V216c0-17.7-14.3-32-32-32zm-40 656H184V460h656v380zm0-448H184v-96h128v40c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-40h256v40c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-40h128v96z" />
        </svg>
      </span>
      {open && portalTarget && position
        ? createPortal(
            <div
              className="sk-datepicker-panel"
              ref={panelRef}
              style={{ top: position.top, left: position.left }}
            >
              <div className="sk-datepicker-head">
                <div className="sk-datepicker-nav">
                  <button
                    type="button"
                    aria-label="上一年"
                    onClick={() => setView(new Date(year - 1, month, 1))}
                  >
                    «
                  </button>
                  <button
                    type="button"
                    aria-label="上个月"
                    onClick={() => setView(new Date(year, month - 1, 1))}
                  >
                    ‹
                  </button>
                </div>
                <span className="sk-datepicker-title">
                  {year}年{month + 1}月
                </span>
                <div className="sk-datepicker-nav">
                  <button
                    type="button"
                    aria-label="下个月"
                    onClick={() => setView(new Date(year, month + 1, 1))}
                  >
                    ›
                  </button>
                  <button
                    type="button"
                    aria-label="下一年"
                    onClick={() => setView(new Date(year + 1, month, 1))}
                  >
                    »
                  </button>
                </div>
              </div>
              <div className="sk-datepicker-week">
                {["一", "二", "三", "四", "五", "六", "日"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="sk-datepicker-grid">
                {cells.map((date, index) => {
                  const outside = date.getMonth() !== month;
                  const isToday =
                    date.getFullYear() === today.getFullYear() &&
                    date.getMonth() === today.getMonth() &&
                    date.getDate() === today.getDate();
                  const isSelected =
                    !!selectedDate &&
                    date.getFullYear() === selectedDate.getFullYear() &&
                    date.getMonth() === selectedDate.getMonth() &&
                    date.getDate() === selectedDate.getDate();
                  return (
                    <button
                      key={index}
                      type="button"
                      className={`sk-datepicker-cell${outside ? " is-outside" : ""}${
                        isToday ? " is-today" : ""
                      }${isSelected ? " is-selected" : ""}`}
                      onClick={() => pick(date)}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
              <div className="sk-datepicker-foot">
                <button
                  type="button"
                  onClick={() => {
                    pick(today);
                    setView(today);
                  }}
                >
                  今天
                </button>
              </div>
            </div>,
            portalTarget,
          )
        : null}
    </div>
  );
}

export type SkSelectOption = string | { label: string; value: string };

function optionLabel(option: SkSelectOption) {
  return typeof option === "string" ? option : option.label;
}

function optionValue(option: SkSelectOption) {
  return typeof option === "string" ? option : option.value;
}

export function SkSelect({
  placeholder,
  value: controlledValue,
  defaultValue = "",
  options = [],
  onChange,
  className = "",
  disabled = false,
}: {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  options?: SkSelectOption[];
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}) {
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const value = controlledValue === undefined ? internal : controlledValue;

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const choose = (option: SkSelectOption) => {
    if (disabled) return;
    const next = optionValue(option);
    if (controlledValue === undefined) setInternal(next);
    onChange?.(next);
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={`sk-select${open ? " is-open" : ""}${disabled ? " is-disabled" : ""}${
        className ? ` ${className}` : ""
      }`}
      role="combobox"
      aria-expanded={open}
      aria-controls={listId}
      aria-haspopup="listbox"
      tabIndex={disabled ? -1 : 0}
      onClick={() => {
        if (!disabled) setOpen((current) => !current);
      }}
      onKeyDown={(event) => {
        if (disabled) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setOpen((current) => !current);
        }
      }}
    >
      <span className={value ? "sk-select-value" : "sk-placeholder"}>
        {value || placeholder}
      </span>
      <DownIcon />
      {open ? (
        <div className="sk-select-dropdown" role="listbox" id={listId}>
          {options.length ? (
            options.map((option) => {
              const optionVal = optionValue(option);
              return (
                <button
                  key={optionVal}
                  type="button"
                  role="option"
                  aria-selected={optionVal === value}
                  className={`sk-select-option${optionVal === value ? " is-selected" : ""}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    choose(option);
                  }}
                >
                  {optionLabel(option)}
                </button>
              );
            })
          ) : (
            <div className="sk-select-empty">暂无数据</div>
          )}
        </div>
      ) : null}
    </div>
  );
}

export type SkCascaderOption = {
  label: string;
  value: string;
  children?: SkCascaderOption[];
};

function findCascaderPath(
  options: SkCascaderOption[],
  value?: string,
): SkCascaderOption[] | null {
  if (!value) return null;
  for (const option of options) {
    if (option.value === value) return [option];
    const child = option.children?.find((item) => item.value === value);
    if (child) return [option, child];
  }
  return null;
}

export function SkCascader({
  value,
  options,
  placeholder = "请选择",
  changeOnSelect = false,
  onChange,
}: {
  value?: string;
  options: SkCascaderOption[];
  placeholder?: string;
  changeOnSelect?: boolean;
  onChange?: (value: string, path: SkCascaderOption[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeValue, setActiveValue] = useState("");
  const [position, setPosition] = useState<{ top: number; left: number } | null>(
    null,
  );
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const firstColumnRef = useRef<HTMLDivElement>(null);
  const secondColumnRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selectedPath = useMemo(
    () => findCascaderPath(options, value),
    [options, value],
  );
  const active =
    options.find((option) => option.value === activeValue) ?? options[0];
  const display = selectedPath?.map((item) => item.label).join(" / ") ?? "";

  const openMenu = () => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (rect) {
      const width = 280;
      const height = 240;
      const gap = 4;
      const left =
        rect.left + width > window.innerWidth - 8
          ? Math.max(8, window.innerWidth - width - 8)
          : rect.left;
      const below = window.innerHeight - rect.bottom;
      const top =
        below >= height + gap || below >= rect.top
          ? rect.bottom + gap
          : Math.max(8, rect.top - gap - height);
      setPosition({ top, left });
    }
    setPortalTarget(
      (rootRef.current?.closest(".kuaijing-app") as HTMLElement | null) ??
        document.body,
    );
    setActiveValue(selectedPath?.[0]?.value ?? options[0]?.value ?? "");
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        !rootRef.current?.contains(event.target as Node) &&
        !dropdownRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleScroll = (event: Event) => {
      if (
        rootRef.current?.contains(event.target as Node) ||
        dropdownRef.current?.contains(event.target as Node)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleResize = () => setOpen(false);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const scrollActiveIntoView = (column: HTMLDivElement | null) => {
      const target = column?.querySelector(
        ".is-active, .is-selected",
      ) as HTMLElement | null;
      if (!column || !target) return;
      const columnRect = column.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      if (targetRect.top < columnRect.top || targetRect.bottom > columnRect.bottom) {
        column.scrollTop +=
          targetRect.top -
          columnRect.top -
          (column.clientHeight - targetRect.height) / 2;
      }
    };
    scrollActiveIntoView(firstColumnRef.current);
    scrollActiveIntoView(secondColumnRef.current);
  }, [open, activeValue]);

  const choose = (option: SkCascaderOption) => {
    if (!active) return;
    onChange?.(option.value, [active, option]);
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      id={listId}
      className={`sk-cascader${open ? " is-open" : ""}${value ? " has-value" : ""}`}
      role="combobox"
      aria-expanded={open}
      aria-controls={`${listId}-list`}
      aria-haspopup="listbox"
      tabIndex={0}
      onClick={() => (open ? setOpen(false) : openMenu())}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (open) setOpen(false);
          else openMenu();
        }
      }}
    >
      {display ? (
        <span className="sk-cascader-value">{display}</span>
      ) : (
        <span className="sk-placeholder">{placeholder}</span>
      )}
      {value ? (
        <span
          className="sk-cascader-clear"
          role="button"
          aria-label="clear"
          onClick={(event) => {
            event.stopPropagation();
            onChange?.("", []);
            setOpen(false);
          }}
        >
          <CloseCircleIcon />
        </span>
      ) : null}
      <DownIcon className="sk-cascader-arrow" />
      {open && position && portalTarget
        ? createPortal(
        <div
          ref={dropdownRef}
          className="sk-cascader-dropdown"
          id={`${listId}-list`}
          role="listbox"
          style={{ top: position.top, left: position.left }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="sk-cascader-column" ref={firstColumnRef}>
            {options.map((option) => (
              <div
                key={option.value}
                role="option"
                aria-selected={option.value === active?.value}
                className={`sk-cascader-option${
                  option.value === active?.value ? " is-active" : ""
                }`}
                onClick={() => {
                  setActiveValue(option.value);
                  if (secondColumnRef.current) secondColumnRef.current.scrollTop = 0;
                  if (changeOnSelect) onChange?.(option.value, [option]);
                }}
              >
                <span className="sk-cascader-option-text">{option.label}</span>
                {option.children?.length ? (
                  <svg
                    className="sk-cascader-expand"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z" />
                  </svg>
                ) : null}
              </div>
            ))}
          </div>
          <div className="sk-cascader-column" ref={secondColumnRef}>
            {(active?.children ?? []).map((option) => (
              <div
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                className={`sk-cascader-option${
                  option.value === value ? " is-selected" : ""
                }`}
                onClick={() => choose(option)}
              >
                <span className="sk-cascader-option-text">{option.label}</span>
              </div>
            ))}
          </div>
        </div>,
            portalTarget,
          )
        : null}
    </div>
  );
}

export function SkRadio({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  label: ReactNode;
  checked: boolean;
  onChange?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      className={`sk-radio${checked ? " is-checked" : ""}`}
      disabled={disabled}
      onClick={onChange}
    >
      <span className="sk-radio-dot" />
      <span>{label}</span>
    </button>
  );
}

export function SkSwitch({
  defaultChecked = false,
  checked: controlled,
  onChange,
  disabled = false,
  showText = false,
}: {
  defaultChecked?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  showText?: boolean;
}) {
  const [internal, setInternal] = useState(defaultChecked);
  const checked = controlled === undefined ? internal : controlled;
  const toggle = () => {
    if (disabled) return;
    if (controlled === undefined) setInternal((value) => !value);
    onChange?.(!checked);
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={`sk-switch${checked ? " is-checked" : ""}${
        showText ? " has-text" : ""
      }`}
      onClick={toggle}
    >
      <span className="sk-switch-inner">
        {showText ? (checked ? "开启" : "关闭") : checked ? "开启" : ""}
      </span>
      <span className="sk-switch-handle" />
    </button>
  );
}

export function SkCheckbox({
  label,
  defaultChecked = false,
  checked: controlled,
  onChange,
  disabled = false,
  className = "",
}: {
  label?: ReactNode;
  defaultChecked?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}) {
  const [internal, setInternal] = useState(defaultChecked);
  const checked = controlled === undefined ? internal : controlled;
  const toggle = () => {
    if (disabled) return;
    if (controlled === undefined) setInternal((value) => !value);
    onChange?.(!checked);
  };
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      className={`sk-checkbox${checked ? " is-checked" : ""}${
        className ? ` ${className}` : ""
      }`}
      onClick={toggle}
    >
      <span className="sk-checkbox-box" />
      {label ? <span className="sk-checkbox-label">{label}</span> : null}
    </button>
  );
}

export function SkTabs({
  items,
  active,
  onChange,
}: {
  items: string[];
  active: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="sk-page-tabs" role="tablist">
      {items.map((item, index) => (
        <button
          key={item}
          type="button"
          role="tab"
          aria-selected={index === active}
          className={`sk-page-tab${index === active ? " is-active" : ""}`}
          onClick={() => onChange(index)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function SkEmpty({ text = "暂无数据" }: { text?: string }) {
  return (
    <div className="sk-empty">
      <div className="sk-empty-image" dangerouslySetInnerHTML={{ __html: EMPTY_SVG }} />
      <p>{text}</p>
    </div>
  );
}

export type SkColumn = {
  title: ReactNode;
  key: string;
  width?: number | string;
  align?: "left" | "center" | "right";
  fixed?: "left" | "right";
};

function columnWidth(width?: number | string) {
  if (typeof width === "number") return width;
  if (typeof width === "string") return Number.parseFloat(width) || 0;
  return 0;
}

export function SkTable({
  columns,
  rows,
  emptyText = "暂无数据",
  emptyContent,
  className = "",
  rowClassName,
}: {
  columns: SkColumn[];
  rows: ReactNode[][];
  emptyText?: string;
  emptyContent?: ReactNode;
  className?: string;
  rowClassName?: (index: number) => string;
}) {
  const hasFixed = columns.some((column) => column.fixed);
  const totalWidth = columns.reduce(
    (sum, column) => sum + columnWidth(column.width),
    0,
  );

  const fixedLeft = columns.map((column, index) =>
    column.fixed === "left"
      ? columns
          .slice(0, index)
          .reduce(
            (sum, item) =>
              item.fixed === "left" ? sum + columnWidth(item.width) : sum,
            0,
          )
      : null,
  );
  const fixedRight = columns.map((column, index) =>
    column.fixed === "right"
      ? columns
          .slice(index + 1)
          .reduce(
            (sum, item) =>
              item.fixed === "right" ? sum + columnWidth(item.width) : sum,
            0,
          )
      : null,
  );

  const cellStyle = (
    column: SkColumn,
    index: number,
  ): CSSProperties | undefined => {
    const style: CSSProperties = {};
    if (column.width) style.width = column.width;
    if (column.align) style.textAlign = column.align;
    const left = fixedLeft[index];
    const right = fixedRight[index];
    if (left !== null && left !== undefined) {
      style.position = "sticky";
      style.left = left;
      style.zIndex = 2;
    }
    if (right !== null && right !== undefined) {
      style.position = "sticky";
      style.right = right;
      style.zIndex = 2;
    }
    return Object.keys(style).length ? style : undefined;
  };

  const lastFixedLeft = fixedLeft.reduce(
    (acc, offset, index) => (offset !== null ? index : acc),
    -1,
  );
  const firstFixedRight = fixedRight.findIndex((offset) => offset !== null);

  const cellClass = (column: SkColumn, index: number) => {
    const classes: string[] = [];
    if (fixedLeft[index] !== null && fixedLeft[index] !== undefined) {
      classes.push("sk-cell-fixed-left");
      if (index === lastFixedLeft) classes.push("sk-cell-fixed-left-last");
    }
    if (fixedRight[index] !== null && fixedRight[index] !== undefined) {
      classes.push("sk-cell-fixed-right");
      if (index === firstFixedRight) classes.push("sk-cell-fixed-right-first");
    }
    return classes.length ? ` ${classes.join(" ")}` : "";
  };

  const wrapRef = useRef<HTMLDivElement>(null);
  const [ping, setPing] = useState({ left: false, right: false });

  useEffect(() => {
    const element = wrapRef.current;
    if (!element || !hasFixed) return;
    const update = () => {
      setPing({
        left: element.scrollLeft > 0,
        right:
          element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
      });
    };
    update();
    element.addEventListener("scroll", update);
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [hasFixed]);

  return (
    <div
      ref={wrapRef}
      className={`sk-table-wrap${ping.left ? " is-ping-left" : ""}${
        ping.right ? " is-ping-right" : ""
      }`}
    >
      <table
        className={`sk-table${hasFixed ? " sk-table-fixed" : ""}${
          className ? ` ${className}` : ""
        }`}
        style={hasFixed ? { minWidth: totalWidth } : undefined}
      >
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={column.key} style={cellStyle(column, index)} className={cellClass(column, index).trim() || undefined}>
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={rowClassName?.(rowIndex)}>
                {row.map((cell, cellIndex) => {
                  const cellColumn = columns[cellIndex];
                  return (
                    <td
                      key={cellIndex}
                      style={
                        cellColumn ? cellStyle(cellColumn, cellIndex) : undefined
                      }
                      className={
                        cellColumn
                          ? cellClass(cellColumn, cellIndex).trim() || undefined
                          : undefined
                      }
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="sk-empty-cell">
                {emptyContent ?? <SkEmpty text={emptyText} />}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function SkPagination({
  total,
  pageSize: controlledPageSize,
  showTotal = true,
  page: controlledPage,
  onPageChange,
  onPageSizeChange,
}: {
  total: number;
  pageSize?: number;
  showTotal?: boolean;
  page?: number;
  onPageChange?: (page: number, pageSize: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}) {
  const [innerPage, setInnerPage] = useState(1);
  const [innerSize, setInnerSize] = useState(controlledPageSize ?? 10);
  const [sizeOpen, setSizeOpen] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);
  const page = controlledPage === undefined ? innerPage : controlledPage;
  const pageSize = controlledPageSize ?? innerSize;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  useEffect(() => {
    if (!sizeOpen) return;
    const close = (event: MouseEvent) => {
      if (!sizeRef.current?.contains(event.target as Node)) setSizeOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [sizeOpen]);

  const go = (next: number) => {
    const target = Math.min(Math.max(1, next), pageCount);
    if (controlledPage === undefined) setInnerPage(target);
    onPageChange?.(target, pageSize);
  };

  const numbers: number[] = [];
  for (let current = 1; current <= pageCount; current += 1) {
    if (
      pageCount <= 7 ||
      current === 1 ||
      current === pageCount ||
      Math.abs(current - page) <= 1
    ) {
      numbers.push(current);
    }
  }

  return (
    <div className="sk-pagination">
      {showTotal ? <span className="sk-pagination-total">共{total}条</span> : null}
      <button
        type="button"
        className="sk-page-btn"
        aria-label="left"
        disabled={page <= 1}
        onClick={() => go(page - 1)}
      >
        ‹
      </button>
      {numbers.map((number, index) => (
        <span key={number} className="sk-page-number-wrap">
          {index > 0 && number - numbers[index - 1] > 1 ? (
            <span className="sk-page-ellipsis">…</span>
          ) : null}
          <button
            type="button"
            className={`sk-page-btn${number === page ? " is-active" : ""}`}
            onClick={() => go(number)}
          >
            {number}
          </button>
        </span>
      ))}
      <button
        type="button"
        className="sk-page-btn"
        aria-label="right"
        disabled={page >= pageCount}
        onClick={() => go(page + 1)}
      >
        ›
      </button>
      <div className="sk-page-size" ref={sizeRef}>
        <button
          type="button"
          className="sk-page-size-trigger"
          onClick={() => setSizeOpen((open) => !open)}
        >
          <span>{pageSize} 条/页</span>
          <DownIcon />
        </button>
        {sizeOpen ? (
          <div className="sk-page-size-dropdown">
            {[10, 20, 50, 100].map((size) => (
              <button
                key={size}
                type="button"
                className={`sk-select-option${size === pageSize ? " is-selected" : ""}`}
                onClick={() => {
                  if (controlledPage === undefined) {
                    setInnerSize(size);
                    setInnerPage(1);
                  }
                  onPageSizeChange?.(size);
                  onPageChange?.(1, size);
                  setSizeOpen(false);
                }}
              >
                {size} 条/页
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function SkSearchTop({
  disabled = false,
  onClear,
  collapsed = false,
  onToggle,
}: {
  disabled?: boolean;
  onClear?: () => void;
  collapsed?: boolean;
  onToggle?: () => void;
}) {
  return (
    <div className="sk-search-top">
      <span className={disabled ? "sk-muted" : ""}>
        {disabled ? "未选择筛选字段" : "未选择筛选字段"}
      </span>
      <span className="sk-search-actions">
        <span className="sk-link" onClick={onClear}>
          清除选项
        </span>
        <span className="sk-collapse" onClick={onToggle}>
          <span>{collapsed ? "展开" : "收起"}</span>
          <span className={`sk-up-arrow${collapsed ? " is-down" : ""}`} />
        </span>
      </span>
    </div>
  );
}

export function SkCard({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`sk-card${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </div>
  );
}

export function SkSearchButtonGroup({
  onSearch,
  onReset,
}: {
  onSearch?: () => void;
  onReset?: () => void;
}) {
  return (
    <div className="sk-search-buttons">
      <SkButton variant="primary" onClick={onSearch}>
        <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden className="sk-btn-icon">
          <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
        </svg>
        搜索
      </SkButton>
      <SkButton onClick={onReset}>
        <ReloadIcon className="sk-btn-icon" />
        重置
      </SkButton>
    </div>
  );
}

export function SkActionLink({
  children,
  danger = false,
  disabled = false,
  onClick,
}: {
  children: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={`sk-action-link${danger ? " is-danger" : ""}${
        disabled ? " is-disabled" : ""
      }`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function SkRequired({ children }: { children: ReactNode }) {
  return (
    <span className="sk-required">
      <span className="sk-required-mark">*</span>
      {children}
    </span>
  );
}

export function SkUpload({
  square = false,
  label = "上传",
  value,
  onChange,
}: {
  square?: boolean;
  label?: string;
  value?: string;
  onChange?: (dataUrl: string) => void;
}) {
  return (
    <label className={`sk-upload${square ? " is-square" : ""}${value ? " has-image" : ""}`}>
      {value ? (
        <img src={value} alt="" className="sk-upload-preview" />
      ) : (
        <>
          <svg
            className="sk-upload-plus"
            viewBox="64 64 896 896"
            fill="currentColor"
            aria-hidden
          >
            <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
            <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
          </svg>
          <span>{label}</span>
        </>
      )}
      <input
        type="file"
        accept="image/*"
        className="sk-upload-input"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => onChange?.(String(reader.result ?? ""));
          reader.readAsDataURL(file);
          event.target.value = "";
        }}
      />
    </label>
  );
}

export function SkModal({
  open,
  title,
  width = 520,
  onClose,
  children,
  footer,
  className = "",
  bodyStyle,
}: {
  open: boolean;
  title?: ReactNode;
  width?: number | string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  bodyStyle?: CSSProperties;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="sk-modal-root">
      <div className="sk-modal-mask" onClick={onClose} />
      <div
        className={`sk-modal-panel${className ? ` ${className}` : ""}`}
        style={{ width }}
        role="dialog"
        aria-modal="true"
      >
        <div className="sk-modal-header">
          <div className="sk-modal-title">{title}</div>
          <button type="button" className="sk-modal-close" aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <div className="sk-modal-body" style={bodyStyle}>
          {children}
        </div>
        {footer ? <div className="sk-modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

export function SkDrawer({
  open,
  title,
  width = 450,
  onClose,
  children,
  footer,
  className = "",
}: {
  open: boolean;
  title?: ReactNode;
  width?: number;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="sk-drawer-root">
      <div className="sk-drawer-mask" onClick={onClose} />
      <div
        className={`sk-drawer-panel${className ? ` ${className}` : ""}`}
        style={{ width }}
        role="dialog"
        aria-modal="true"
      >
        <div className="sk-drawer-header">
          <div className="sk-drawer-title">{title}</div>
          <button type="button" className="sk-drawer-close" aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <div className="sk-drawer-body">{children}</div>
        {footer ? <div className="sk-drawer-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

export function SkConfirm({
  open,
  title = "提示",
  content,
  okText = "确 定",
  cancelText = "取 消",
  danger = false,
  onCancel,
  onOk,
}: {
  open: boolean;
  title?: string;
  content: ReactNode;
  okText?: string;
  cancelText?: string;
  danger?: boolean;
  onCancel: () => void;
  onOk: () => void;
}) {
  return (
    <SkModal
      open={open}
      title={title}
      width={416}
      onClose={onCancel}
      className="sk-confirm"
      footer={
        <>
          <SkButton onClick={onCancel}>{cancelText}</SkButton>
          <SkButton variant={danger ? "danger" : "primary"} onClick={onOk}>
            {okText}
          </SkButton>
        </>
      }
    >
      <div className="sk-confirm-content">
        <span className="sk-confirm-icon">!</span>
        <span>{content}</span>
      </div>
    </SkModal>
  );
}

export function useSkMessage() {
  const [message, setMessage] = useState("");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const show = (text: string) => {
    setMessage(text);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setMessage(""), 2000);
  };

  const node = message ? (
    <div className="sk-message" role="status">
      <span className="sk-message-icon">✓</span>
      <span>{message}</span>
    </div>
  ) : null;

  return { show, node };
}

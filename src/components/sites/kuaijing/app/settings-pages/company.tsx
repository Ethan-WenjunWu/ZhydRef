"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { ACCOUNT } from "../data";
import { DownIcon, ReloadIcon, SpriteIcon, SyncIcon } from "../icons";
import {
  SkActionLink,
  SkButton,
  SkCard,
  SkCascader,
  SkCheckbox,
  SkConfirm,
  SkDrawer,
  SkInput,
  SkModal,
  SkPagination,
  SkRadio,
  SkSearchButtonGroup,
  SkSelect,
  SkSwitch,
  SkTable,
  useSkMessage,
} from "../SettingsUI";
import {
  CheckCell,
  Field,
  FormRow,
  HelpTip,
  InnerMenu,
  MoreMenu,
  SearchActions,
  UploadTile,
} from "./common";
import { REGION_OPTIONS } from "./regions";

/* 01 企业信息 ------------------------------------------------------------- */

const PORTAL_OPTIONS = ["不启用", "登录后先进入门户", "在后台首页中使用门户"];
const NOTICE_OPTIONS = ["全部", "待办类", "待阅类", "关闭"];

export function CompanyInfoPage() {
  const [active, setActive] = useState(0);
  const [invite, setInvite] = useState("ZHJA1W1A");
  const [logo, setLogo] = useState("");
  const [squareLogo, setSquareLogo] = useState("");
  const [portalMode, setPortalMode] = useState(PORTAL_OPTIONS[0]);
  const [region, setRegion] = useState("210200000000");
  const [watermark, setWatermark] = useState(false);
  const [realName, setRealName] = useState(false);
  const [emailNoticeMode, setEmailNoticeMode] = useState(NOTICE_OPTIONS[3]);
  const [smsNoticeMode, setSmsNoticeMode] = useState(NOTICE_OPTIONS[3]);
  const { show, node } = useSkMessage();

  const copyInvite = async () => {
    try {
      await navigator.clipboard?.writeText(invite);
      show("复制成功");
    } catch {
      show(`邀请码：${invite}`);
    }
  };

  const refreshInvite = () => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let next = "";
    for (let index = 0; index < 8; index += 1) {
      next += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    setInvite(next);
    show("邀请码已刷新");
  };

  const save = () => show("保存成功");

  return (
    <div className="sk-page sk-page-inner">
      <div className="sk-inner-layout">
        <InnerMenu
          items={["基本设置", "门户设置", "安全设置", "通知设置"]}
          active={active}
          onChange={setActive}
        />
        <div className="sk-inner-content sk-inner-content-company">
          {active === 0 ? (
            <form
              className="sk-form sk-company-form"
              onSubmit={(event) => {
                event.preventDefault();
                save();
              }}
            >
              <FormRow label="企业名称" required>
                <SkInput placeholder="请输入企业名称" defaultValue={ACCOUNT.company} />
              </FormRow>
              <FormRow label="企业简称">
                <SkInput placeholder="请输入企业简称" />
              </FormRow>
              <FormRow label="企业邀请码">
                <div className="sk-invite-code">
                  <span className="sk-invite-code-value">{invite}</span>
                  <button
                    type="button"
                    className="sk-invite-sync"
                    onClick={refreshInvite}
                    aria-label="刷新邀请码"
                  >
                    <SyncIcon />
                  </button>
                  <SkButton className="sk-invite-copy" onClick={copyInvite}>
                    <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                      <path d="M832 64H296c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h496v688c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V96c0-17.7-14.3-32-32-32zM704 192H192c-17.7 0-32 14.3-32 32v530.7c0 8.5 3.4 16.6 9.4 22.6l173.3 173.3c2.2 2.2 4.7 4 7.4 5.5v1.9h4.2c3.5 1.3 7.2 2 11 2H704c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32zM350 856.2L263.9 770H350v86.2zM664 888H414V746c0-22.1-17.9-40-40-40H232V264h432v624z" />
                    </svg>
                    复制
                  </SkButton>
                </div>
              </FormRow>
              <FormRow label="企业介绍">
                <textarea className="sk-textarea" placeholder="请输入企业介绍" />
              </FormRow>
              <FormRow
                label={
                  <>
                    Logo
                    <HelpTip text="建议上传白底图片，用于在招商平台展示" />
                  </>
                }
              >
                <UploadTile value={logo} onChange={setLogo} />
              </FormRow>
              <FormRow
                label={
                  <>
                    正方形Logo
                    <HelpTip text="建议上传 200 * 200 的透明背景白色图片" />
                  </>
                }
              >
                <UploadTile square value={squareLogo} onChange={setSquareLogo} />
              </FormRow>
              <FormRow label="所属地" required>
                <SkCascader
                  value={region}
                  options={REGION_OPTIONS}
                  onChange={(next) => setRegion(next)}
                />
              </FormRow>
              <FormRow label="联系方式">
                <SkInput placeholder="请输入企业联系方式" />
              </FormRow>
              <FormRow label="联系地址">
                <SkInput placeholder="请输入企业联系地址" />
              </FormRow>
              <FormRow
                label={
                  <>
                    招商热线
                    <HelpTip text="用于在招商平台作为热线电话，不使用招商平台请忽略" />
                  </>
                }
              >
                <div className="sk-split-row">
                  <SkInput placeholder="请输入招商热线" />
                  <span className="sk-split-sep">--</span>
                  <SkInput placeholder="请输入招商时间，例：早9:00 — 晚8：30" />
                </div>
              </FormRow>
              <FormRow label="域名前缀">
                <SkInput placeholder="请输入企业域名前缀" />
                <div className="sk-form-hint">企业的域名前缀提交后将不可更改</div>
              </FormRow>
              <FormRow label="工号前缀">
                <SkInput />
              </FormRow>
              <div className="sk-form-actions">
                <SkButton variant="primary" size="md" className="sk-save-btn" onClick={save}>
                  保 存
                </SkButton>
              </div>
            </form>
          ) : null}

          {active === 1 ? (
            <form
              className="sk-form sk-company-form"
              onSubmit={(event) => {
                event.preventDefault();
                save();
              }}
            >
              <FormRow label="是否启用门户">
                <SkSelect
                  value={portalMode}
                  options={PORTAL_OPTIONS}
                  onChange={setPortalMode}
                />
              </FormRow>
              <div className="sk-form-actions">
                <SkButton variant="primary" className="sk-save-btn" onClick={save}>
                  保 存
                </SkButton>
              </div>
            </form>
          ) : null}

          {active === 2 ? (
            <form
              className="sk-form sk-company-form"
              onSubmit={(event) => {
                event.preventDefault();
                save();
              }}
            >
              <FormRow
                label={
                  <>
                    企业水印
                    <HelpTip text="机构后台页面背景是否添加企业水印，修改配置后手动刷新页面即可生效。" />
                  </>
                }
              >
                <div className="sk-inner-switch-row">
                  <SkSwitch checked={watermark} onChange={setWatermark} />
                </div>
              </FormRow>
              <FormRow label="是否可修改真实姓名">
                <div className="sk-inner-switch-row">
                  <SkSwitch checked={realName} onChange={setRealName} />
                </div>
              </FormRow>
              <div className="sk-form-actions">
                <SkButton variant="primary" className="sk-save-btn" onClick={save}>
                  保 存
                </SkButton>
              </div>
            </form>
          ) : null}

          {active === 3 ? (
            <form
              className="sk-form sk-company-form"
              onSubmit={(event) => {
                event.preventDefault();
                save();
              }}
            >
              <FormRow label="站内信邮件通知">
                <SkSelect
                  value={emailNoticeMode}
                  options={NOTICE_OPTIONS}
                  onChange={setEmailNoticeMode}
                />
              </FormRow>
              <FormRow label="站内信短信通知">
                <SkSelect
                  value={smsNoticeMode}
                  options={NOTICE_OPTIONS}
                  onChange={setSmsNoticeMode}
                />
              </FormRow>
              <div className="sk-form-actions">
                <SkButton variant="primary" className="sk-save-btn" onClick={save}>
                  保 存
                </SkButton>
              </div>
            </form>
          ) : null}
        </div>
      </div>
      {node}
    </div>
  );
}

/* 02 公司列表 ------------------------------------------------------------- */

type CompanyRow = {
  name: string;
  short: string;
  tax: string;
  owner: string;
  phone: string;
  legal: string;
  region: string;
  address: string;
  accounts: string;
  status: boolean;
};

type FieldRow = {
  id: number;
  name: string;
  type: string;
  required: boolean;
  sort: string;
};

type FieldOption = { id: number; text: string };

const PAYMENT_ENVS = ["微信网页", "微信小程序", "APP", "微信付款码"];

const FIELD_TYPES = [
  "单行文本",
  "多行文本",
  "数字",
  "日期时间",
  "下拉单选",
  "下拉多选",
  "图片",
  "附件",
];

const EMPTY_FIELD_FORM = {
  name: "",
  type: FIELD_TYPES[0],
  sort: "1",
  required: false,
  defaultValue: "",
  rangeMin: "",
  rangeMax: "",
  placeholder: "",
  dateType: "1",
  options: [{ id: 1, text: "" }] as FieldOption[],
  maxSelect: "",
  maxCount: "",
};

const EMPTY_COMPANY: CompanyRow = {
  name: "",
  short: "",
  tax: "",
  owner: "--",
  phone: "",
  legal: "",
  region: "",
  address: "",
  accounts: "0",
  status: true,
};

const COMPANY_FILTERS = { name: "", owner: "", phone: "", status: "" };

export function CompanyListPage() {
  const [companies, setCompanies] = useState<CompanyRow[]>([
    {
      name: ACCOUNT.company,
      short: "--",
      tax: "--",
      owner: "--",
      phone: "--",
      legal: "--",
      region: "辽宁 / 大连",
      address: "--",
      accounts: "1",
      status: true,
    },
  ]);
  const [draft, setDraft] = useState(COMPANY_FILTERS);
  const [filters, setFilters] = useState(COMPANY_FILTERS);
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [importFileName, setImportFileName] = useState("");
  const [fieldsOpen, setFieldsOpen] = useState(false);
  const [fieldModalOpen, setFieldModalOpen] = useState(false);
  const [fieldSearch, setFieldSearch] = useState("");
  const [fields, setFields] = useState<FieldRow[]>([]);
  const [fieldForm, setFieldForm] = useState({ ...EMPTY_FIELD_FORM });
  const [draggingOptionId, setDraggingOptionId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selected, setSelected] = useState<string[]>([]);
  const [modal, setModal] = useState<{ mode: "add" | "edit"; name?: string } | null>(null);
  const [form, setForm] = useState<CompanyRow>(EMPTY_COMPANY);
  const [addressOpen, setAddressOpen] = useState(false);
  const [addressDraft, setAddressDraft] = useState("");
  const [addressSearch, setAddressSearch] = useState("");
  const [mapPoint, setMapPoint] = useState({ x: 50, y: 50 });
  const [removeTarget, setRemoveTarget] = useState<string[] | null>(null);
  const { show, node } = useSkMessage();

  const filtered = companies.filter((company) => {
    if (filters.name) {
      const key = filters.name.toLowerCase();
      if (
        !company.name.toLowerCase().includes(key) &&
        !company.short.toLowerCase().includes(key)
      ) {
        return false;
      }
    }
    if (filters.owner && !company.owner.includes(filters.owner)) return false;
    if (filters.phone && !company.phone.includes(filters.phone)) return false;
    if (filters.status && filters.status !== "全部") {
      if (company.status !== (filters.status === "正常")) return false;
    }
    return true;
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const allSelected = pageRows.length > 0 && pageRows.every((row) => selected.includes(row.name));

  const openAdd = () => {
    setForm(EMPTY_COMPANY);
    setAddressOpen(false);
    setModal({ mode: "add" });
  };

  const openEdit = (company: CompanyRow) => {
    setForm({ ...company });
    setAddressOpen(false);
    setModal({ mode: "edit", name: company.name });
  };

  const regionPath = (() => {
    for (const province of REGION_OPTIONS) {
      if (province.value === form.region) return [province];
      const city = province.children?.find((item) => item.value === form.region);
      if (city) return [province, city];
    }
    return [];
  })();
  const districtLabel = regionPath[regionPath.length - 1]?.label ?? "";
  const addressSuggestions = ["人民路", "中山路", "解放路", "长江路", "黄河路", "胜利路"].map(
    (street, index) => `${districtLabel}${street}${9 + index * 11}号`,
  );
  const visibleSuggestions = addressSuggestions.filter(
    (address) => !addressSearch.trim() || address.includes(addressSearch.trim()),
  );

  const openAddressPicker = () => {
    if (!form.region) {
      show("请先选择所属地区");
      return;
    }
    setAddressDraft(form.address === "--" ? "" : form.address);
    setAddressSearch("");
    setMapPoint({ x: 50, y: 50 });
    setAddressOpen(true);
  };

  const searchAddress = () => {
    const keyword = addressSearch.trim();
    const match =
      addressSuggestions.find((address) => keyword && address.includes(keyword)) ??
      visibleSuggestions[0];
    if (!match) {
      show("未找到相关地址");
      return;
    }
    setAddressDraft(match);
  };

  const confirmAddress = () => {
    if (!addressDraft) {
      show("请选择地址");
      return;
    }
    setForm((current) => ({ ...current, address: addressDraft }));
    setAddressOpen(false);
  };

  const downloadTemplate = () => {
    const csv = "字段名称,字段类型,是否必填,排序\n";
    const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "公司导入模板.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const confirmImport = () => {
    if (!importFileName) {
      show("请选择要导入的文件");
      return;
    }
    setImportOpen(false);
    setImportFileName("");
    show("导入成功");
  };

  const openFieldEditor = () => {
    setFieldForm({ ...EMPTY_FIELD_FORM, sort: String(fields.length + 1) });
    setFieldModalOpen(true);
  };

  const changeFieldType = (value: string) => {
    setFieldForm((current) => ({
      ...current,
      type: value,
      defaultValue: "",
      rangeMin: "",
      rangeMax: "",
      placeholder: "",
      dateType: "1",
      maxSelect: "",
      maxCount: value === "附件" ? "1" : "",
      options:
        value.startsWith("下拉") && current.options.length === 0
          ? [{ id: Date.now(), text: "" }]
          : current.options,
    }));
  };

  const moveOption = (fromId: number, toId: number) => {
    setFieldForm((current) => {
      const fromIndex = current.options.findIndex((item) => item.id === fromId);
      const toIndex = current.options.findIndex((item) => item.id === toId);
      if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return current;
      const next = [...current.options];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return { ...current, options: next };
    });
  };

  const submitField = () => {
    if (!fieldForm.name.trim()) {
      show("请输入字段名称");
      return;
    }
    setFields((current) => [
      ...current,
      {
        id: Date.now(),
        name: fieldForm.name.trim(),
        type: fieldForm.type,
        required: fieldForm.required,
        sort: fieldForm.sort || "1",
      },
    ]);
    setFieldModalOpen(false);
    show("添加成功");
  };

  const filteredFields = fields.filter(
    (field) => !fieldSearch.trim() || field.name.includes(fieldSearch.trim()),
  );

  const submitCompany = () => {
    const required: Array<[keyof CompanyRow, string]> = [
      ["name", "公司名称"],
      ["short", "公司简称"],
      ["tax", "纳税人识别号"],
      ["region", "所属地区"],
      ["address", "详细地址"],
    ];
    const missing = required.find(([key]) => !String(form[key]).trim());
    if (missing) {
      show(`请填写${missing[1]}`);
      return;
    }
    if (modal?.mode === "edit" && modal.name) {
      setCompanies((rows) =>
        rows.map((row) => (row.name === modal.name ? { ...form } : row)),
      );
      show("编辑成功");
    } else {
      setCompanies((rows) => [...rows, { ...form, accounts: "0" }]);
      show("添加成功");
    }
    setModal(null);
  };

  const removeCompanies = (targets: string[]) => {
    const removable = targets.filter((name) => name !== ACCOUNT.company);
    setCompanies((rows) => rows.filter((row) => !removable.includes(row.name)));
    setSelected((current) => current.filter((name) => !removable.includes(name)));
    setRemoveTarget(null);
    show("删除成功");
  };

  return (
    <div className="sk-page sk-company-list">
      <SkCard className={`sk-search-card${filtersCollapsed ? " is-collapsed" : ""}`}>
        <div className="sk-search-top">
          <span>未选择筛选字段</span>
          <SearchActions
            collapsed={filtersCollapsed}
            onToggle={() => setFiltersCollapsed((value) => !value)}
            onClear={() => {
              setDraft(COMPANY_FILTERS);
              setFilters(COMPANY_FILTERS);
            }}
          />
        </div>
        {filtersCollapsed ? null : (
        <div className="sk-search-row">
          <Field label="公司名称">
            <SkInput
              placeholder="请输入公司名称或简称"
              value={draft.name}
              onChange={(value) => setDraft((current) => ({ ...current, name: value }))}
              onEnter={() => setFilters(draft)}
            />
          </Field>
          <Field label="负责人">
            <SkInput
              placeholder="请输入负责人"
              value={draft.owner}
              onChange={(value) => setDraft((current) => ({ ...current, owner: value }))}
              onEnter={() => setFilters(draft)}
            />
          </Field>
          <Field label="联系方式">
            <SkInput
              placeholder="请输入联系方式"
              value={draft.phone}
              onChange={(value) => setDraft((current) => ({ ...current, phone: value }))}
              onEnter={() => setFilters(draft)}
            />
          </Field>
          <Field label="状态">
            <SkSelect
              placeholder="请选择状态"
              value={draft.status}
              options={["全部", "正常", "禁用"]}
              onChange={(value) => setDraft((current) => ({ ...current, status: value }))}
            />
          </Field>
          <SkSearchButtonGroup
            onSearch={() => {
              setFilters(draft);
              setPage(1);
            }}
            onReset={() => {
              setDraft(COMPANY_FILTERS);
              setFilters(COMPANY_FILTERS);
              setPage(1);
            }}
          />
        </div>
        )}
      </SkCard>

      <SkCard className="sk-company-table-card">
        <div className="sk-toolbar">
          <div className="sk-title">公司列表</div>
          <div className="sk-toolbar-actions">
            <SkButton variant="primary" className="sk-company-add" onClick={openAdd}>
              <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
              </svg>
              新增
            </SkButton>
            <MoreMenu
              icon={
                <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M464 144H160c-8.8 0-16 7.2-16 16v304c0 8.8 7.2 16 16 16h304c8.8 0 16-7.2 16-16V160c0-8.8-7.2-16-16-16zm-52 268H212V212h200v200zm452-268H560c-8.8 0-16 7.2-16 16v304c0 8.8 7.2 16 16 16h304c8.8 0 16-7.2 16-16V160c0-8.8-7.2-16-16-16zm-52 268H612V212h200v200zM464 544H160c-8.8 0-16 7.2-16 16v304c0 8.8 7.2 16 16 16h304c8.8 0 16-7.2 16-16V560c0-8.8-7.2-16-16-16zm-52 268H212V612h200v200zm452-268H560c-8.8 0-16 7.2-16 16v304c0 8.8 7.2 16 16 16h304c8.8 0 16-7.2 16-16V560c0-8.8-7.2-16-16-16zm-52 268H612V612h200v200z" />
                </svg>
              }
              items={[
                {
                  label: "导入数据",
                  icon: (
                    <svg className="sk-more-item-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
                      <path d="M135.63636347 500.34090869v309.19090957c0 43.52727305 35.30454521 78.83181826 78.83181827 78.83181827h595.06363652a78.83181826 78.83181826 0 0 0 78.83181826-78.83181827V214.46818174A78.83181826 78.83181826 0 0 0 809.53181826 135.63636347h-284.27727305a32.72727305 32.72727305 0 0 1 0-65.45454521h284.27727305A144.28636348 144.28636348 0 0 1 953.81818174 214.46818174v595.06363652a144.28636348 144.28636348 0 0 1-144.28636348 144.28636348H214.46818174A144.28636348 144.28636348 0 0 1 70.18181826 809.53181826v-309.19090957a32.72727305 32.72727305 0 1 1 65.45454522 0z" />
                      <path d="M101.15 176.50454521l15.13636347 0.81818174a423.9 423.9 0 0 1 396.24545479 358.56818174 32.72727305 32.72727305 0 0 0 64.67727305-9.98181738A489.35454521 489.35454521 0 0 0 119.84545479 111.95l-15.17727305-0.81818174A32.72727305 32.72727305 0 0 0 101.15 176.54545479z" />
                      <path d="M542.96818174 525.54090869l-139.90909043-76.45909043a32.72727305 32.72727305 0 0 0-31.37727305 57.43636348l149.89090869 81.94090957a53.18181826 53.18181826 0 0 0 70.15909131-17.79545479l93.68181827-144.81818173a32.72727305 32.72727305 0 0 0-54.98181827-35.59090958l-87.46363652 135.28636348z" />
                    </svg>
                  ),
                  onClick: () => setImportOpen(true),
                },
                {
                  label: "导出数据",
                  icon: (
                    <svg className="sk-more-item-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
                      <path d="M846.28 924.13H182.41c-44.7 0-81.07-36.37-81.07-81.07V179.19c0-44.7 36.37-81.07 81.07-81.07h332.6c16.57 0 30 13.43 30 30s-13.43 30-30 30h-332.6c-11.62 0-21.07 9.45-21.07 21.07v663.87c0 11.62 9.45 21.07 21.07 21.07h663.87c11.62 0 21.07-9.45 21.07-21.07V491.04c0-16.57 13.43-30 30-30s30 13.43 30 30v352.02c0 44.7-36.37 81.07-81.07 81.07zM861.61 171.62H665.17c-16.57 0-30-13.43-30-30s13.43-30 30-30h196.44c16.57 0 30 13.43 30 30s-13.43 30-30 30z" />
                      <path d="M864.95 372.84c-16.57 0-30-13.43-30-30V146.4c0-16.57 13.43-30 30-30s30 13.43 30 30v196.44c0 16.57-13.43 30-30 30z" />
                      <path d="M498.01 540.99c-8.12 0-15.9-3.35-21.37-8.81-11.72-11.72-11.71-30.71 0-42.43L796.99 169.4l0.04-0.04 0.18-0.18c12.03-11.8 30.61-11.83 42.43-0.01 11.81 11.81 11.78 30.37-0.01 42.43l-0.22 0.22-0.05 0.05-0.05 0.05L519.43 531.8l-0.37 0.37c-6.34 6.17-13.83 8.82-21.05 8.82zM735.58 777.7H352.9c-16.57 0-30-13.43-30-30s13.43-30 30-30h382.68c16.57 0 30 13.43 30 30s-13.43 30-30 30z" />
                    </svg>
                  ),
                  onClick: () => show(`已导出 ${filtered.length} 条公司数据`),
                },
                {
                  label: "拓展字段",
                  icon: (
                    <svg className="sk-more-item-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
                      <path d="M256 256h341.333333v59.733333H256z" />
                      <path d="M285.866667 362.666667a29.866667 29.866667 0 0 1-29.866667-29.866667V256h59.733333v76.8a29.866667 29.866667 0 0 1-29.866666 29.866667zM567.552 362.666667a29.866667 29.866667 0 0 1-29.866667-29.866667V256h59.733334v76.8a29.866667 29.866667 0 0 1-29.866667 29.866667z" />
                      <path d="M426.538667 682.666667a29.866667 29.866667 0 0 1-29.866667-29.866667V285.866667a29.866667 29.866667 0 1 1 59.733333 0v366.933333a29.866667 29.866667 0 0 1-29.866666 29.866667z" />
                      <path d="M128.128 200.618667A72.533333 72.533333 0 0 1 200.661333 128H823.466667A72.533333 72.533333 0 0 1 896 200.618667l-0.256 281.173333a29.866667 29.866667 0 0 1-59.690667-0.042667l0.256-281.173333a12.8 12.8 0 0 0-12.8-12.8H200.618667a12.8 12.8 0 0 0-12.8 12.842667L187.733333 823.381333a12.8 12.8 0 0 0 12.8 12.8h281.557334a29.866667 29.866667 0 1 1 0 59.818667H200.490667A72.533333 72.533333 0 0 1 128 823.381333l0.128-622.762666z" />
                      <path d="M703.872 896a29.866667 29.866667 0 0 1-29.866667-29.866667v-324.266666a29.866667 29.866667 0 1 1 59.733334 0v324.266666a29.866667 29.866667 0 0 1-29.866667 29.866667z" />
                      <path d="M896 704a29.866667 29.866667 0 0 1-29.866667 29.866667h-324.266666a29.866667 29.866667 0 1 1 0-59.733334h324.266666a29.866667 29.866667 0 0 1 29.866667 29.866667z" />
                    </svg>
                  ),
                  onClick: () => setFieldsOpen(true),
                },
              ]}
            />
          </div>
        </div>
        <SkTable
          columns={[
            {
              key: "check",
              title: (
                <CheckCell
                  checked={allSelected}
                  onChange={() => {
                    if (allSelected) {
                      setSelected((current) =>
                        current.filter((name) => !pageRows.some((row) => row.name === name)),
                      );
                    } else {
                      setSelected((current) =>
                        Array.from(new Set([...current, ...pageRows.map((row) => row.name)])),
                      );
                    }
                  }}
                />
              ),
              width: 50,
              align: "center",
              fixed: "left",
            },
            { key: "name", title: "公司名称", width: 180, align: "center", fixed: "left" },
            { key: "short", title: "公司简称", width: 180, align: "center" },
            { key: "tax", title: "纳税识别号", width: 200, align: "center" },
            { key: "dept", title: "绑定部门", width: 150, align: "center" },
            { key: "owner", title: "负责人", width: 180, align: "center" },
            { key: "phone", title: "联系方式", width: 150, align: "center" },
            { key: "address", title: "公司地址", width: 150, align: "center" },
            { key: "accounts", title: "收支账户数量", width: 150, align: "center" },
            { key: "status", title: "状态", width: 150, align: "center" },
            { key: "op", title: "操作", width: 180, align: "center", fixed: "right" },
          ]}
          className="sk-table-company"
          rowClassName={(index) =>
            pageRows[index] && selected.includes(pageRows[index].name) ? "sk-row-selected" : ""
          }
          rows={pageRows.map((company) => [
            <CheckCell
              key="c"
              checked={selected.includes(company.name)}
              onChange={() =>
                setSelected((current) =>
                  current.includes(company.name)
                    ? current.filter((name) => name !== company.name)
                    : [...current, company.name],
                )
              }
            />,
            company.name,
            company.short,
            company.tax,
            "--",
            company.owner,
            company.phone,
            company.address,
            <span key="a" className="sk-table-link">
              {company.accounts}
            </span>,
            <SkSwitch
              key="s"
              showText
              checked={company.status}
              onChange={(checked) =>
                setCompanies((rows) =>
                  rows.map((row) =>
                    row.name === company.name ? { ...row, status: checked } : row,
                  ),
                )
              }
            />,
            <span key="op">
              <SkActionLink onClick={() => openEdit(company)}>编辑</SkActionLink>
              <SkActionLink
                danger
                disabled={company.name === ACCOUNT.company}
                onClick={() => setRemoveTarget([company.name])}
              >
                删除
              </SkActionLink>
            </span>,
          ])}
        />
        <SkPagination
          total={filtered.length}
          page={currentPage}
          pageSize={pageSize}
          onPageChange={(next) => setPage(next)}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      </SkCard>

      <SkModal
        open={modal !== null}
        title={modal?.mode === "edit" ? "编辑公司" : "添加公司"}
        width={900}
        className="sk-company-modal"
        onClose={() => setModal(null)}
        footer={
          <>
            <SkButton onClick={() => setModal(null)}>取 消</SkButton>
            <SkButton variant="primary" onClick={submitCompany}>
              提 交
            </SkButton>
          </>
        }
      >
        <div className="sk-modal-form">
          <div className="sk-modal-section-title">基础信息</div>
          <div className="sk-form-grid">
            <Field label="公司名称" required>
              <SkInput
                placeholder="请填写公司名称"
                value={form.name}
                onChange={(value) => setForm((current) => ({ ...current, name: value }))}
              />
            </Field>
            <Field label="公司简称" required>
              <SkInput
                placeholder="请填写公司简称"
                value={form.short}
                onChange={(value) => setForm((current) => ({ ...current, short: value }))}
              />
            </Field>
            <Field label="纳税人识别号" required>
              <SkInput
                placeholder="请输入纳税人识别号"
                value={form.tax}
                onChange={(value) => setForm((current) => ({ ...current, tax: value }))}
              />
            </Field>
            <Field label="公司联系电话">
              <SkInput
                placeholder="请输入公司联系电话"
                value={form.phone}
                onChange={(value) => setForm((current) => ({ ...current, phone: value }))}
              />
            </Field>
            <Field label="法人姓名">
              <SkInput
                placeholder="请输入法人姓名"
                value={form.legal}
                onChange={(value) => setForm((current) => ({ ...current, legal: value }))}
              />
            </Field>
            <Field label="所属地区" required>
              <SkCascader
                placeholder="请选择位置"
                value={form.region}
                options={REGION_OPTIONS}
                changeOnSelect
                onChange={(value) => setForm((current) => ({ ...current, region: value }))}
              />
            </Field>
            <Field label="详细地址" required className="is-full">
              <div className="sk-map-picker" onClick={openAddressPicker}>
                {form.address ? (
                  <span className="sk-map-picker-value" title={form.address}>
                    {form.address}
                  </span>
                ) : (
                  <span className="sk-map-picker-placeholder">
                    点击打开地图选取详细地址
                  </span>
                )}
              </div>
            </Field>
            <Field label="状态">
              <SkSwitch
                showText
                checked={form.status}
                onChange={(checked) => setForm((current) => ({ ...current, status: checked }))}
              />
            </Field>
          </div>
        </div>
      </SkModal>

      <SkModal
        open={addressOpen}
        title="选择地址"
        width={720}
        className="sk-map-modal"
        onClose={() => setAddressOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setAddressOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={confirmAddress}>
              确 定
            </SkButton>
          </>
        }
      >
        <div className="sk-map-search">
          <SkInput
            placeholder="请输入地址关键词"
            value={addressSearch}
            onChange={setAddressSearch}
            onEnter={searchAddress}
          />
          <SkButton variant="primary" onClick={searchAddress}>
            搜索
          </SkButton>
        </div>
        <div
          className="sk-map-canvas"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = Math.min(
              95,
              Math.max(5, ((event.clientX - rect.left) / rect.width) * 100),
            );
            const y = Math.min(
              90,
              Math.max(10, ((event.clientY - rect.top) / rect.height) * 100),
            );
            setMapPoint({ x, y });
            const pool = visibleSuggestions.length
              ? visibleSuggestions
              : addressSuggestions;
            const index = Math.min(
              pool.length - 1,
              Math.floor((x / 100) * Math.max(1, pool.length)),
            );
            if (pool[index]) setAddressDraft(pool[index]);
          }}
        >
          <span className="sk-map-road sk-map-road-h" />
          <span className="sk-map-road sk-map-road-v" />
          <span className="sk-map-pin" style={{ left: `${mapPoint.x}%`, top: `${mapPoint.y}%` }} />
        </div>
        <div className="sk-map-suggestions">
          {(visibleSuggestions.length ? visibleSuggestions : addressSuggestions).map(
            (address) => (
              <button
                key={address}
                type="button"
                className={`sk-map-suggestion${address === addressDraft ? " is-active" : ""}`}
                onClick={() => {
                  setAddressDraft(address);
                  setMapPoint({ x: 50, y: 50 });
                }}
              >
                {address}
              </button>
            ),
          )}
        </div>
        <div className="sk-map-selected">
          已选地址：<span>{addressDraft || "未选择"}</span>
        </div>
      </SkModal>

      <SkModal
        open={importOpen}
        title="导入文件"
        width={520}
        className="sk-import-modal"
        onClose={() => setImportOpen(false)}
        footer={
          <div className="sk-import-footer">
            <SkButton onClick={downloadTemplate}>
              <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M505.7 661a8 8 0 0012.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z" />
              </svg>
              模板下载
            </SkButton>
            <div className="sk-import-actions">
              <SkButton onClick={() => setImportOpen(false)}>取 消</SkButton>
              <SkButton variant="primary" onClick={confirmImport}>
                确 认
              </SkButton>
            </div>
          </div>
        }
      >
        <label className="sk-import-drop">
          <input
            type="file"
            accept=".xlsx"
            hidden
            onChange={(event) => {
              setImportFileName(event.target.files?.[0]?.name ?? "");
              event.target.value = "";
            }}
          />
          <svg className="sk-import-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
            <path d="M885.2 446.3l-.2-.8-112.2-285.1c-5-16.1-19.9-27.2-36.8-27.2H281.2c-17 0-32.1 11.3-36.9 27.6L139.4 443l-.3.7-.2.8c-1.3 4.9-1.7 9.9-1 14.8-.1 1.6-.2 3.2-.2 4.8V830a60.9 60.9 0 0060.8 60.8h627.2c33.5 0 60.8-27.3 60.9-60.8V464.1c0-1.3 0-2.6-.1-3.7.4-4.9 0-9.6-1.3-14.1zM512 623.9l-79.1-79.1h46.4V368h65.4v176.8h46.4L512 623.9zM840.8 464.1l-.1 1.3v364.4H183.3V465.4c0-.4-.1-.9-.1-1.3h145.2V341.3h367.2v122.8h145.2z" />
          </svg>
          <div className="sk-import-main">
            {importFileName || "点击或将文件拖拽到这里上传"}
          </div>
          <div className="sk-import-sub">支持扩展名: .xlsx</div>
        </label>
      </SkModal>

      <SkDrawer
        open={fieldsOpen}
        title="拓展字段"
        width={1040}
        className="sk-field-drawer"
        onClose={() => setFieldsOpen(false)}
      >
        <div className="sk-field-alert">统一配置字段名称、类型及填写规则。</div>
        <div className="sk-field-card">
          <div className="sk-field-toolbar">
            <span className="sk-field-count">
              已配置字段 <b>{fields.length}</b>
            </span>
            <div className="sk-field-search">
              <SkInput
                placeholder="请输入字段名称"
                value={fieldSearch}
                onChange={setFieldSearch}
              />
              <button type="button" className="sk-field-search-btn" aria-label="search">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                </svg>
              </button>
            </div>
            <SkButton variant="primary" className="sk-field-add" onClick={openFieldEditor}>
              + 新增
            </SkButton>
          </div>
          <div className="sk-field-table">
            <div className="sk-field-tr sk-field-th">
              <span>字段名称</span>
              <span>字段类型</span>
              <span>是否必填</span>
              <span>排序</span>
              <span>操作</span>
            </div>
            {filteredFields.length ? (
              filteredFields.map((field) => (
                <div key={field.id} className="sk-field-tr">
                  <span>{field.name}</span>
                  <span>{field.type}</span>
                  <span>{field.required ? "是" : "否"}</span>
                  <span>{field.sort}</span>
                  <span>
                    <SkActionLink
                      danger
                      onClick={() =>
                        setFields((current) => current.filter((item) => item.id !== field.id))
                      }
                    >
                      删除
                    </SkActionLink>
                  </span>
                </div>
              ))
            ) : (
              <div className="sk-field-empty">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M832 320H192c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V352c0-17.7-14.3-32-32-32zm-40 416H232V392h560v344zM760 256H264c-4.4 0-8 3.6-8 8v32c0 4.4 3.6 8 8 8h496c4.4 0 8-3.6 8-8v-32c0-4.4-3.6-8-8-8z" />
                </svg>
                <span>暂无数据</span>
              </div>
            )}
          </div>
        </div>
      </SkDrawer>

      <SkModal
        open={fieldModalOpen}
        title="添加字段"
        width={960}
        className="sk-field-modal"
        onClose={() => setFieldModalOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setFieldModalOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={submitField}>
              提 交
            </SkButton>
          </>
        }
      >
        <div className="sk-field-editor">
          <div className="sk-field-form">
            <div className="sk-field-section">基础设置</div>
            <Field label="字段名称" required>
              <SkInput
                placeholder="请输入字段名称"
                value={fieldForm.name}
                onChange={(value) => setFieldForm((current) => ({ ...current, name: value }))}
              />
            </Field>
            <div className="sk-field-row">
              <Field label="字段类型" required>
                <SkSelect
                  value={fieldForm.type}
                  options={FIELD_TYPES}
                  onChange={changeFieldType}
                />
              </Field>
              <Field label="字段排序" required>
                <SkInput
                  value={fieldForm.sort}
                  onChange={(value) => setFieldForm((current) => ({ ...current, sort: value }))}
                />
              </Field>
            </div>
            <div className="sk-field-required">
              <div>
                <div className="sk-field-required-title">是否必填</div>
                <div className="sk-field-required-desc">必填项需完整填写后才能保存</div>
              </div>
              <SkSwitch
                checked={fieldForm.required}
                onChange={(checked) =>
                  setFieldForm((current) => ({ ...current, required: checked }))
                }
              />
            </div>
            <div className="sk-field-divider" />
            <div className="sk-field-section">输入设置</div>
            {fieldForm.type === "单行文本" || fieldForm.type === "多行文本" ? (
              <>
                <Field label="默认值">
                  <SkInput
                    value={fieldForm.defaultValue}
                    onChange={(value) =>
                      setFieldForm((current) => ({ ...current, defaultValue: value }))
                    }
                  />
                </Field>
                <Field label="长度限制">
                  <div className="sk-field-range">
                    <SkInput
                      value={fieldForm.rangeMin}
                      onChange={(value) =>
                        setFieldForm((current) => ({ ...current, rangeMin: value }))
                      }
                    />
                    <span>至</span>
                    <SkInput
                      value={fieldForm.rangeMax}
                      onChange={(value) =>
                        setFieldForm((current) => ({ ...current, rangeMax: value }))
                      }
                    />
                  </div>
                </Field>
                <Field label="提示文字">
                  <SkInput
                    placeholder="请输入"
                    value={fieldForm.placeholder}
                    onChange={(value) =>
                      setFieldForm((current) => ({ ...current, placeholder: value }))
                    }
                  />
                </Field>
              </>
            ) : null}
            {fieldForm.type === "数字" ? (
              <>
                <Field label="默认值">
                  <SkInput
                    value={fieldForm.defaultValue}
                    onChange={(value) =>
                      setFieldForm((current) => ({ ...current, defaultValue: value }))
                    }
                  />
                </Field>
                <Field label="数值范围">
                  <div className="sk-field-range">
                    <SkInput
                      value={fieldForm.rangeMin}
                      onChange={(value) =>
                        setFieldForm((current) => ({ ...current, rangeMin: value }))
                      }
                    />
                    <span>至</span>
                    <SkInput
                      value={fieldForm.rangeMax}
                      onChange={(value) =>
                        setFieldForm((current) => ({ ...current, rangeMax: value }))
                      }
                    />
                  </div>
                </Field>
                <Field label="提示文字">
                  <SkInput
                    placeholder="请输入"
                    value={fieldForm.placeholder}
                    onChange={(value) =>
                      setFieldForm((current) => ({ ...current, placeholder: value }))
                    }
                  />
                </Field>
              </>
            ) : null}
            {fieldForm.type === "日期时间" ? (
              <Field label="选择日期类型">
                <div className="sk-segmented">
                  {[
                    ["1", "日期"],
                    ["2", "日期+时间"],
                    ["3", "时间"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={`sk-segmented-item${
                        fieldForm.dateType === value ? " is-active" : ""
                      }`}
                      onClick={() => setFieldForm((current) => ({ ...current, dateType: value }))}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </Field>
            ) : null}
            {fieldForm.type === "下拉单选" || fieldForm.type === "下拉多选" ? (
              <>
                <Field label="选项数据">
                  <div className="sk-option-list">
                    {fieldForm.options.map((option) => (
                      <div
                        key={option.id}
                        className={`sk-option-row${
                          draggingOptionId === option.id ? " is-dragging" : ""
                        }`}
                        draggable
                        onDragStart={() => setDraggingOptionId(option.id)}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={() => {
                          if (draggingOptionId !== null) {
                            moveOption(draggingOptionId, option.id);
                          }
                          setDraggingOptionId(null);
                        }}
                        onDragEnd={() => setDraggingOptionId(null)}
                      >
                        <svg className="sk-option-drag" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                          <path d="M909.3 506.3L781.7 405.6a7.23 7.23 0 00-11.7 5.7V476H548V254h64.8c6 0 9.4-7 5.7-11.7L517.7 114.7a7.14 7.14 0 00-11.3 0L405.6 242.3a7.23 7.23 0 005.7 11.7H476v222H254v-64.8c0-6-7-9.4-11.7-5.7L114.7 506.3a7.14 7.14 0 000 11.3l127.5 100.8c4.7 3.7 11.7.4 11.7-5.7V548h222v222h-64.8c-6 0-9.4 7-5.7 11.7l100.8 127.5c2.9 3.7 8.5 3.7 11.3 0l100.8-127.5c3.7-4.7.4-11.7-5.7-11.7H548V548h222v64.8c0 6 7 9.4 11.7 5.7l127.5-100.8a7.3 7.3 0 00.1-11.4z" />
                        </svg>
                        <SkInput
                          placeholder="请输入"
                          value={option.text}
                          onChange={(value) =>
                            setFieldForm((current) => ({
                              ...current,
                              options: current.options.map((item) =>
                                item.id === option.id ? { ...item, text: value } : item,
                              ),
                            }))
                          }
                        />
                        <button
                          type="button"
                          className="sk-option-delete"
                          aria-label="删除"
                          disabled={fieldForm.options.length <= 1}
                          onClick={() =>
                            setFieldForm((current) => ({
                              ...current,
                              options: current.options.filter((item) => item.id !== option.id),
                            }))
                          }
                        >
                          <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                            <path d="M360 184h-8c4.4 0 8-3.6 8-8v8h304v-8c0 4.4 3.6 8 8 8h-8v72h72v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80h72v-72zm504 72H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zM731.3 840H292.7l-24.2-512h487l-24.2 512z" />
                          </svg>
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="sk-option-add"
                      onClick={() =>
                        setFieldForm((current) => ({
                          ...current,
                          options: [
                            ...current.options,
                            { id: Date.now(), text: "" },
                          ],
                        }))
                      }
                    >
                      <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                        <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                        <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
                      </svg>
                      添加选项
                    </button>
                  </div>
                </Field>
                {fieldForm.type === "下拉多选" ? (
                  <Field label="最多可以选择的项目数">
                    <SkInput
                      value={fieldForm.maxSelect}
                      onChange={(value) =>
                        setFieldForm((current) => ({ ...current, maxSelect: value }))
                      }
                    />
                  </Field>
                ) : null}
              </>
            ) : null}
            {fieldForm.type === "图片" || fieldForm.type === "附件" ? (
              <Field label="最大允许上传个数">
                <SkInput
                  value={fieldForm.maxCount}
                  onChange={(value) =>
                    setFieldForm((current) => ({ ...current, maxCount: value }))
                  }
                />
              </Field>
            ) : null}
          </div>
          <div className="sk-field-preview">
            <div className="sk-field-preview-title">
              <span className="sk-field-preview-dot" />
              填写效果预览
            </div>
            <div className="sk-field-preview-card">
              <div className="sk-field-preview-sub">拓展信息</div>
              <div className="sk-field-preview-name">
                {fieldForm.name || "未命名字段"}
              </div>
              {fieldForm.type === "单行文本" ? (
                <input
                  className="sk-input"
                  placeholder={fieldForm.placeholder || "请输入"}
                  readOnly
                />
              ) : null}
              {fieldForm.type === "多行文本" ? (
                <textarea
                  className="sk-input"
                  rows={3}
                  placeholder={fieldForm.placeholder || "请输入"}
                  readOnly
                />
              ) : null}
              {fieldForm.type === "数字" ? (
                <div className="sk-number-preview">
                  <input className="sk-input" placeholder="请输入" readOnly />
                  <span className="sk-number-handlers">
                    <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                      <path d="M890.5 755.3L537.9 269.2c-12.8-17.6-39-17.6-51.7 0L133.5 755.3A8 8 0 00140 768h75c5.1 0 9.9-2.5 12.9-6.6L512 369.8l284.1 391.6c3 4.1 7.8 6.6 12.9 6.6h75c6.5 0 10.3-7.4 6.5-12.7z" />
                    </svg>
                    <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                      <path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z" />
                    </svg>
                  </span>
                </div>
              ) : null}
              {fieldForm.type === "日期时间" ? (
                <div className="sk-picker-preview">
                  <input
                    className="sk-input"
                    placeholder={fieldForm.dateType === "3" ? "请选择时间" : "请选择日期"}
                    readOnly
                  />
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M880 184H712v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H384v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H144c-17.7 0-32 14.3-32 32v664c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V216c0-17.7-14.3-32-32-32zm-40 656H184V460h656v380zM184 392V256h128v48c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-48h256v48c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-48h128v136H184z" />
                  </svg>
                </div>
              ) : null}
              {fieldForm.type === "下拉单选" ? (
                <div className="sk-select-preview">
                  <span className="sk-placeholder">请选择</span>
                  <DownIcon />
                </div>
              ) : null}
              {fieldForm.type === "下拉多选" ? (
                <div className="sk-select-preview is-multiple">
                  <span className="sk-placeholder">请选择</span>
                  <DownIcon />
                </div>
              ) : null}
              {fieldForm.type === "图片" ? (
                <div className="sk-upload-preview">
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136v-39.9l138.5-164.3 150.1 178L658.1 489 888 761.6V792zm0-129.8L664.2 396.8c-3.2-3.8-9-3.8-12.2 0L424.6 666.4l-144-170.7c-3.2-3.8-9-3.8-12.2 0L136 652.7V232h752v430.2zM304 456a88 88 0 100-176 88 88 0 000 176zm0-116c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28z" />
                  </svg>
                  <span>点击或拖拽上传</span>
                </div>
              ) : null}
              {fieldForm.type === "附件" ? (
                <div className="sk-upload-preview">
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M400 317.7h73.9V656c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V317.7H624c6.7 0 10.4-7.7 6.3-12.9L518.3 163a8 8 0 00-12.6 0l-112 141.7c-4.1 5.3-.4 13 6.3 13zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z" />
                  </svg>
                  <span>选择附件</span>
                </div>
              ) : null}
            </div>
            <p className="sk-field-preview-hint">
              预览会随左侧设置实时更新，可直接体验填写方式。
            </p>
            <div className="sk-field-preview-note">
              {fieldForm.required ? "此字段为必填项，请填写。" : "此字段为选填项，可以留空。"}
            </div>
          </div>
        </div>
      </SkModal>

      <SkConfirm
        open={removeTarget !== null}
        content={`确定删除选中的 ${removeTarget?.length ?? 0} 家公司吗？`}
        danger
        onCancel={() => setRemoveTarget(null)}
        onOk={() => removeCompanies(removeTarget ?? [])}
      />
      {node}
    </div>
  );
}

/* 03 收支账户 ------------------------------------------------------------- */

type AccountRow = {
  id: number;
  name: string;
  company: string;
  type: "公司" | "个人";
  accountName: string;
  bank: string;
  number: string;
  subject: string;
  status: boolean;
};

const EMPTY_ACCOUNT: Omit<AccountRow, "id"> = {
  name: "",
  company: ACCOUNT.company,
  type: "公司",
  accountName: ACCOUNT.company,
  bank: "",
  number: "",
  subject: "",
  status: true,
};

const ACCOUNT_FILTERS = { name: "", bank: "", company: "", status: "" };

export function AccountsPage() {
  const [rows, setRows] = useState<AccountRow[]>([
    {
      id: 1,
      name: "住宿费",
      company: ACCOUNT.company,
      type: "公司",
      accountName: "",
      bank: "中国工商银行",
      number: "622600000000000000",
      subject: "",
      status: true,
    },
  ]);
  const [draft, setDraft] = useState(ACCOUNT_FILTERS);
  const [filters, setFilters] = useState(ACCOUNT_FILTERS);
  const [drawer, setDrawer] = useState<{ mode: "add" | "edit"; id?: number } | null>(null);
  const [form, setForm] = useState<Omit<AccountRow, "id">>(EMPTY_ACCOUNT);
  const [removeId, setRemoveId] = useState<number | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const importRef = useRef<HTMLInputElement>(null);
  const { show, node } = useSkMessage();

  const filtered = rows.filter((row) => {
    if (filters.name && !row.name.includes(filters.name)) return false;
    if (filters.bank && !row.bank.includes(filters.bank) && !row.number.includes(filters.bank)) {
      return false;
    }
    if (filters.company && row.company !== filters.company) return false;
    if (filters.status && filters.status !== "全部") {
      if (row.status !== (filters.status === "正常")) return false;
    }
    return true;
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const openAdd = () => {
    setForm({ ...EMPTY_ACCOUNT });
    setDrawer({ mode: "add" });
  };

  const openEdit = (row: AccountRow) => {
    const { id, ...rest } = row;
    setForm({ ...rest });
    setDrawer({ mode: "edit", id });
  };

  const submit = () => {
    if (!form.name.trim()) {
      show("请输入条目名称");
      return;
    }
    if (!form.company) {
      show("请选择收款公司");
      return;
    }
    if (drawer?.mode === "edit" && drawer.id) {
      setRows((current) =>
        current.map((row) => (row.id === drawer.id ? { ...form, id: row.id } : row)),
      );
      show("保存成功");
    } else {
      setRows((current) => [...current, { ...form, id: Date.now() }]);
      show("新增成功");
    }
    setDrawer(null);
  };

  const exportCsv = () => {
    const csv = [
      ["条目名称", "收款公司", "账户类型", "开户银行", "银行账号", "状态"].join(","),
      ...filtered.map((row) =>
        [row.name, row.company, row.type, row.bank, row.number, row.status ? "开启" : "关闭"].join(
          ",",
        ),
      ),
    ].join("\n");
    const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "收支账户.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    show("导出成功");
  };

  return (
    <div className="sk-page sk-accounts">
      <SkCard className="sk-accounts-card">
        <div className="sk-accounts-head">
          <div className="sk-title">收支账户配置</div>
        </div>
        <div className="sk-accounts-body">
        <div className="sk-search-inline">
          <SkInput
            placeholder="请输入条目名称"
            value={draft.name}
            onChange={(value) => setDraft((current) => ({ ...current, name: value }))}
            onEnter={() => setFilters(draft)}
          />
          <SkInput
            placeholder="请输入银行账户"
            value={draft.bank}
            onChange={(value) => setDraft((current) => ({ ...current, bank: value }))}
            onEnter={() => setFilters(draft)}
          />
          <SkSelect
            placeholder="请选择收款公司"
            value={draft.company}
            options={[ACCOUNT.company]}
            onChange={(value) => setDraft((current) => ({ ...current, company: value }))}
          />
          <SkSelect
            placeholder="请选择状态"
            value={draft.status}
            options={["全部", "正常", "禁用"]}
            onChange={(value) => setDraft((current) => ({ ...current, status: value }))}
          />
          <SkButton
            className="sk-accounts-btn"
            onClick={() => {
              setDraft(ACCOUNT_FILTERS);
              setFilters(ACCOUNT_FILTERS);
            }}
          >
            <ReloadIcon className="sk-btn-icon" />
            重置
          </SkButton>
          <SkButton
            className="sk-accounts-btn"
            variant="primary"
            onClick={() => {
              setFilters(draft);
              setPage(1);
            }}
          >
            <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
              <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
            </svg>
            搜索
          </SkButton>
          <span className="sk-inline-spacer" />
          <SkButton
            className="sk-accounts-btn"
            variant="outline"
            onClick={() => importRef.current?.click()}
          >
            <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
              <path d="M505.7 661a8 8 0 0012.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z" />
            </svg>
            导入
          </SkButton>
          <SkButton
            className="sk-accounts-btn"
            variant="outline"
            onClick={exportCsv}
          >
            <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
              <path d="M400 317.7h73.9V656c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V317.7H624c6.7 0 10.4-7.7 6.3-12.9L518.3 163a8 8 0 00-12.6 0l-112 141.7c-4.1 5.3-.4 13 6.3 13zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z" />
            </svg>
            导出
          </SkButton>
          <SkButton className="sk-accounts-add" variant="primary" onClick={openAdd}>
            <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
              <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
              <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
            </svg>
            新增收支账户
          </SkButton>
          <input
            ref={importRef}
            type="file"
            accept=".csv,.xls,.xlsx"
            hidden
            onChange={(event) => {
              if (event.target.files?.length) show("导入成功");
              event.target.value = "";
            }}
          />
        </div>
        <SkTable
          columns={[
            {
              key: "check",
              title: (
                <CheckCell
                  checked={pageRows.length > 0 && pageRows.every((row) => selected.includes(row.id))}
                  onChange={() => {
                    const ids = pageRows.map((row) => row.id);
                    const all = ids.every((id) => selected.includes(id));
                    setSelected((current) =>
                      all
                        ? current.filter((id) => !ids.includes(id))
                        : Array.from(new Set([...current, ...ids])),
                    );
                  }}
                />
              ),
              width: 46,
              align: "center",
            },
            { key: "name", title: "条目名称", width: 162 },
            { key: "company", title: "收款公司", width: 152 },
            { key: "type", title: "账户类型", width: 92 },
            { key: "bank", title: "开户银行", width: 152 },
            { key: "account", title: "银行账号", width: 160 },
            { key: "status", title: "状态", width: 154 },
            { key: "op", title: "操作", width: 154 },
          ]}
          className="sk-table-accounts"
          rowClassName={(index) =>
            pageRows[index] && selected.includes(pageRows[index].id) ? "sk-row-selected" : ""
          }
          rows={pageRows.map((row) => [
            <CheckCell
              key="c"
              checked={selected.includes(row.id)}
              onChange={() =>
                setSelected((current) =>
                  current.includes(row.id)
                    ? current.filter((id) => id !== row.id)
                    : [...current, row.id],
                )
              }
            />,
            row.name,
            row.company,
            row.type,
            row.bank,
            row.number,
            <SkSwitch
              key="s"
              showText
              checked={row.status}
              onChange={(checked) =>
                setRows((current) =>
                  current.map((item) =>
                    item.id === row.id ? { ...item, status: checked } : item,
                  ),
                )
              }
            />,
            <span key="op">
              <SkActionLink onClick={() => openEdit(row)}>编辑</SkActionLink>
              <SkActionLink danger onClick={() => setRemoveId(row.id)}>
                删除
              </SkActionLink>
            </span>,
          ])}
        />
        <SkPagination
          total={filtered.length}
          page={currentPage}
          pageSize={pageSize}
          showTotal={false}
          onPageChange={(next) => setPage(next)}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
        </div>
      </SkCard>

      <SkDrawer
        open={drawer !== null}
        title={drawer?.mode === "edit" ? "编辑收支账户" : "新增收支账户"}
        width={450}
        className="sk-account-drawer"
        onClose={() => setDrawer(null)}
        footer={
          <>
            <SkButton onClick={() => setDrawer(null)}>取 消</SkButton>
            <SkButton variant="primary" onClick={submit}>
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-drawer-form">
          <Field label="条目名称" required>
            <SkInput
              placeholder="请输入条目名称"
              value={form.name}
              onChange={(value) => setForm((current) => ({ ...current, name: value }))}
            />
          </Field>
          <Field label="收款公司" required>
            <SkSelect
              value={form.company}
              options={[ACCOUNT.company]}
              onChange={(value) => setForm((current) => ({ ...current, company: value }))}
            />
          </Field>
          <Field
            label={
              <>
                账户类型
                <HelpTip text="账单只匹配个户流水则不支持开票" />
              </>
            }
            required
          >
            <div className="sk-radio-row">
              <SkRadio
                label="公司"
                checked={form.type === "公司"}
                onChange={() => setForm((current) => ({ ...current, type: "公司" }))}
              />
              <SkRadio
                label="个人"
                checked={form.type === "个人"}
                onChange={() => setForm((current) => ({ ...current, type: "个人" }))}
              />
            </div>
          </Field>
          <Field label="账户名称" required>
            <SkInput
              placeholder="请输入账户名称"
              value={form.accountName}
              onChange={(value) => setForm((current) => ({ ...current, accountName: value }))}
            />
          </Field>
          <Field label="开户银行" required>
            <SkInput
              placeholder="请输入开户银行"
              value={form.bank}
              onChange={(value) => setForm((current) => ({ ...current, bank: value }))}
            />
          </Field>
          <Field label="银行账号" required>
            <SkInput
              placeholder="请输入银行账号"
              value={form.number}
              onChange={(value) => setForm((current) => ({ ...current, number: value }))}
            />
          </Field>
          <Field label="总分类账科目">
            <SkInput
              placeholder="请输入总分类账科目"
              value={form.subject}
              onChange={(value) => setForm((current) => ({ ...current, subject: value }))}
            />
          </Field>
          <Field label="状态" required>
            <SkSwitch
              showText
              checked={form.status}
              onChange={(checked) => setForm((current) => ({ ...current, status: checked }))}
            />
          </Field>
        </div>
      </SkDrawer>

      <SkConfirm
        open={removeId !== null}
        content="确定删除该收支账户吗？"
        danger
        onCancel={() => setRemoveId(null)}
        onOk={() => {
          setRows((current) => current.filter((row) => row.id !== removeId));
          setRemoveId(null);
          show("删除成功");
        }}
      />
      {node}
    </div>
  );
}

/* 04 支付配置 ------------------------------------------------------------- */

type PaymentRow = {
  id: number;
  name: string;
  account: string;
  method: string;
  channel: string;
  fee: string;
  env: string;
  status: boolean;
};

const EMPTY_PAYMENT: Omit<PaymentRow, "id"> = {
  name: "",
  account: `${ACCOUNT.company} / 住宿费`,
  method: "微信支付",
  channel: "聚合支付（乐刷）",
  fee: "0.00",
  env: "",
  status: true,
};

export function PaymentConfigPage() {
  const [rows, setRows] = useState<PaymentRow[]>([]);
  const [modal, setModal] = useState<{ mode: "add" | "edit"; id?: number } | null>(null);
  const [form, setForm] = useState<Omit<PaymentRow, "id">>(EMPTY_PAYMENT);
  const [envs, setEnvs] = useState<string[]>([]);
  const [merchant, setMerchant] = useState("");
  const [secret, setSecret] = useState("");
  const [store, setStore] = useState("");
  const [minAmount, setMinAmount] = useState("0");
  const [feeMode, setFeeMode] = useState("比例");
  const [cycleType, setCycleType] = useState("D+");
  const [cycleDays, setCycleDays] = useState("0");
  const [delay, setDelay] = useState("0");
  const [removeId, setRemoveId] = useState<number | null>(null);
  const [quickAccountOpen, setQuickAccountOpen] = useState(false);
  const [quickMerchantOpen, setQuickMerchantOpen] = useState(false);
  const [merchantType, setMerchantType] = useState("企业工商户");
  const [quickAccountForm, setQuickAccountForm] = useState({
    name: "",
    type: "公司" as "公司" | "个人",
    accountName: ACCOUNT.company,
    bank: "",
    number: "",
    subject: "",
    status: true,
  });
  const { show, node } = useSkMessage();
  const router = useRouter();

  const openAdd = () => {
    setForm({ ...EMPTY_PAYMENT });
    setEnvs([]);
    setMerchant("");
    setSecret("");
    setStore("");
    setMinAmount("0");
    setFeeMode("比例");
    setCycleType("D+");
    setCycleDays("0");
    setDelay("0");
    setModal({ mode: "add" });
  };

  const openEdit = (row: PaymentRow) => {
    const { id, ...rest } = row;
    setForm({ ...rest });
    setEnvs(row.env ? row.env.split("、") : []);
    setModal({ mode: "edit", id });
  };

  const submit = () => {
    if (!form.name.trim()) {
      show("请输入配置名称");
      return;
    }
    const payload: Omit<PaymentRow, "id"> = {
      ...form,
      env: envs.join("、"),
    };
    if (modal?.mode === "edit" && modal.id) {
      setRows((current) =>
        current.map((row) => (row.id === modal.id ? { ...payload, id: row.id } : row)),
      );
      show("保存成功");
    } else {
      setRows((current) => [...current, { ...payload, id: Date.now() }]);
      show("新增成功");
    }
    setModal(null);
  };

  return (
    <div className="sk-page sk-payment">
      <SkCard className="sk-payment-card">
        <div className="sk-payment-head">
          <div className="sk-title">支付配置</div>
          <div className="sk-payment-actions">
            <SkButton
              variant="outline"
              className="sk-payment-btn"
              onClick={() => router.push("/orgs/settings/payment-split")}
            >
              <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M924.8 625.7l-65.5-56c3.1-19 4.7-38.4 4.7-57.8s-1.6-38.8-4.7-57.8l65.5-56a32.03 32.03 0 009.3-35.2l-.9-2.6a443.74 443.74 0 00-79.7-137.9l-1.8-2.1a32.12 32.12 0 00-35.1-9.5l-81.3 28.9c-30-24.6-63.5-44-99.7-57.6l-15.7-85a32.05 32.05 0 00-25.8-25.7l-2.7-.5c-52.1-9.4-106.9-9.4-159 0l-2.7.5a32.05 32.05 0 00-25.8 25.7l-15.8 85.4a351.86 351.86 0 00-99 57.4l-81.9-29.1a32 32 0 00-35.1 9.5l-1.8 2.1a446.02 446.02 0 00-79.7 137.9l-.9 2.6c-4.5 12.5-.8 26.5 9.3 35.2l66.3 56.6c-3.1 18.8-4.6 38-4.6 57.1 0 19.2 1.5 38.4 4.6 57.1L99 625.5a32.03 32.03 0 00-9.3 35.2l.9 2.6c18.1 50.4 44.9 96.9 79.7 137.9l1.8 2.1a32.12 32.12 0 0035.1 9.5l81.9-29.1c29.8 24.5 63.1 43.9 99 57.4l15.8 85.4a32.05 32.05 0 0025.8 25.7l2.7.5a449.4 449.4 0 00159 0l2.7-.5a32.05 32.05 0 0025.8-25.7l15.7-85a350 350 0 0099.7-57.6l81.3 28.9a32 32 0 0035.1-9.5l1.8-2.1c34.8-41.1 61.6-87.5 79.7-137.9l.9-2.6c4.5-12.3.8-26.3-9.3-35zM788.3 465.9c2.5 15.1 3.8 30.6 3.8 46.1s-1.3 31-3.8 46.1l-6.6 40.1 74.7 63.9a370.03 370.03 0 01-42.6 73.6L721 702.8l-31.4 25.8c-23.9 19.6-50.5 35-79.3 45.8l-38.1 14.3-17.9 97a377.5 377.5 0 01-85 0l-17.9-97.2-37.8-14.5c-28.5-10.8-55-26.2-78.7-45.7l-31.4-25.9-93.4 33.2c-17-22.9-31.2-47.6-42.6-73.6l75.5-64.5-6.5-40c-2.4-14.9-3.7-30.3-3.7-45.5 0-15.3 1.2-30.6 3.7-45.5l6.5-40-75.5-64.5c11.3-26.1 25.6-50.7 42.6-73.6l93.4 33.2 31.4-25.9c23.7-19.5 50.2-34.9 78.7-45.7l37.9-14.3 17.9-97.2c28.1-3.2 56.8-3.2 85 0l17.9 97 38.1 14.3c28.7 10.8 55.4 26.2 79.3 45.8l31.4 25.8 92.8-32.9c17 22.9 31.2 47.6 42.6 73.6L781.8 426l6.5 39.9zM512 326c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176zm79.2 255.2A111.6 111.6 0 01512 614c-29.9 0-58-11.7-79.2-32.8A111.6 111.6 0 01400 502c0-29.9 11.7-58 32.8-79.2C454 401.6 482.1 390 512 390c29.9 0 58 11.6 79.2 32.8A111.6 111.6 0 01624 502c0 29.9-11.7 58-32.8 79.2z" />
              </svg>
              分账配置
            </SkButton>
            <SkButton variant="primary" className="sk-payment-btn" onClick={openAdd}>
              <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
              </svg>
              新增配置
            </SkButton>
          </div>
        </div>
        <div className="sk-payment-body">
          <SkTable
            columns={[
              { key: "name", title: "配置名称", width: 120 },
              { key: "account", title: "所属公司账户", width: 150 },
              { key: "method", title: "支付方式", width: 120 },
              { key: "channel", title: "支付通道", width: 120 },
              { key: "fee", title: "手续费", width: 120 },
              { key: "env", title: "使用环境", width: 240 },
              { key: "status", title: "状态", width: 100 },
              { key: "op", title: "操作", width: 180, fixed: "right" },
            ]}
            className="sk-table-payment"
            emptyContent={
              <div className="sk-payment-empty">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M832 320H192c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V352c0-17.7-14.3-32-32-32zm-40 416H232V392h560v344zM760 256H264c-4.4 0-8 3.6-8 8v32c0 4.4 3.6 8 8 8h496c4.4 0 8-3.6 8-8v-32c0-4.4-3.6-8-8-8z" />
                </svg>
                <span>暂无数据</span>
              </div>
            }
            rows={rows.map((row) => [
              row.name,
              row.account,
              row.method,
              row.channel,
              row.fee ? `${row.fee}%` : "--",
              row.env || "--",
              <SkSwitch
                key="s"
                showText
                checked={row.status}
                onChange={(checked) =>
                  setRows((current) =>
                    current.map((item) =>
                      item.id === row.id ? { ...item, status: checked } : item,
                    ),
                  )
                }
              />,
              <span key="op">
                <SkActionLink onClick={() => openEdit(row)}>编辑</SkActionLink>
                <SkActionLink danger onClick={() => setRemoveId(row.id)}>
                  删除
                </SkActionLink>
              </span>,
            ])}
          />
        </div>
      </SkCard>

      <SkModal
        open={modal !== null}
        title={modal?.mode === "edit" ? "编辑支付配置" : "新增支付配置"}
        width={900}
        className="sk-payment-modal"
        onClose={() => setModal(null)}
        footer={
          <>
            <SkButton onClick={() => setModal(null)}>取 消</SkButton>
            <SkButton variant="primary" onClick={submit}>
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-payment-form">
          <div className="sk-payment-grid">
            <Field
              label={
                <>
                  配置名称
                  <HelpTip text="请使用易区分的文本来命名，例：某某大厦停车场" />
                </>
              }
              required
            >
              <SkInput
                placeholder="请输入配置名称"
                value={form.name}
                onChange={(value) => setForm((current) => ({ ...current, name: value }))}
              />
            </Field>
            <div className="sk-payment-field">
              <div className="sk-payment-label-row">
                <span className="sk-payment-label">
                  <span className="sk-required-mark">*</span>
                  所属公司收支账户
                </span>
                <button
                  type="button"
                  className="sk-payment-link"
                  onClick={() => setQuickAccountOpen(true)}
                >
                  快速添加
                </button>
              </div>
              <SkSelect
                value={form.account}
                options={[`${ACCOUNT.company} / 住宿费`]}
                onChange={(value) => setForm((current) => ({ ...current, account: value }))}
              />
            </div>
            <Field label="支付方式" required>
              <SkSelect
                value={form.method}
                options={["微信支付", "支付宝", "银联"]}
                onChange={(value) => setForm((current) => ({ ...current, method: value }))}
              />
            </Field>
            <div className="sk-payment-field">
              <div className="sk-payment-label-row">
                <span className="sk-payment-label">
                  <span className="sk-required-mark">*</span>
                  支付通道
                </span>
              </div>
              <SkSelect
                value={form.channel}
                options={["聚合支付（乐刷）", "微信支付直连", "支付宝直连"]}
                onChange={(value) => setForm((current) => ({ ...current, channel: value }))}
              />
              <button
                type="button"
                className="sk-payment-link sk-payment-create-link"
                onClick={() => setQuickMerchantOpen(true)}
              >
                快速创建收款账户 &gt;
              </button>
            </div>
            <div className="sk-payment-field">
              <div className="sk-payment-label-row">
                <span className="sk-payment-label">
                  手续费
                  <HelpTip text="请使用易区分的文本来命名，例：某某大厦停车场" />
                </span>
              </div>
              <div className="sk-payment-composite">
                <SkSelect
                  value={feeMode}
                  options={["比例", "固定金额"]}
                  onChange={setFeeMode}
                  className="sk-payment-composite-select"
                />
                <SkInput
                  value={form.fee}
                  onChange={(value) => setForm((current) => ({ ...current, fee: value }))}
                />
                <span className="sk-payment-addon">
                  {feeMode === "比例" ? "%" : "元/笔"}
                </span>
              </div>
              {feeMode === "固定金额" ? (
                <div className="sk-payment-hint">
                  每笔支付成功收取一次；最低支付金额必须大于固定手续费。
                </div>
              ) : null}
            </div>
            <div className="sk-payment-field">
              <div className="sk-payment-label-row">
                <span className="sk-payment-label">最低支付金额（元）</span>
              </div>
              <SkInput value={minAmount} onChange={setMinAmount} />
              <div className="sk-payment-hint">
                {feeMode === "固定金额"
                  ? "最低支付金额必须大于固定手续费，不能相等。"
                  : "默认0元，仅支持整数元；订单金额大于或等于此金额时可用。"}
              </div>
            </div>
            <div className="sk-payment-field">
              <div className="sk-payment-label-row">
                <span className="sk-payment-label">结算周期</span>
              </div>
              <div className="sk-payment-composite">
                <SkSelect
                  value={cycleType}
                  options={["D+", "T+"]}
                  onChange={setCycleType}
                  className="sk-payment-cycle-select"
                />
                <SkInput value={cycleDays} onChange={setCycleDays} />
              </div>
              <div className="sk-payment-hint">
                D 为自然日，T 为机构工作日；0 天不顺延。
              </div>
            </div>
            <div className="sk-payment-field">
              <div className="sk-payment-label-row">
                <span className="sk-payment-label">延迟结算日期</span>
              </div>
              <div className="sk-payment-composite">
                <SkInput value={delay} onChange={setDelay} />
                <span className="sk-payment-addon">天</span>
              </div>
              <div className="sk-payment-hint">
                在结算周期后延迟指定自然日天数。
              </div>
            </div>
          </div>
          <div className="sk-payment-section">
            <div className="sk-payment-section-head">支付配置</div>
            <div className="sk-payment-section-body">
              <div className="sk-payment-field">
                <div className="sk-payment-label-row">
                  <span className="sk-payment-label">
                    <span className="sk-required-mark">*</span>
                    使用环境
                  </span>
                </div>
                <div className="sk-payment-checks">
                  <SkCheckbox
                    label="全选"
                    checked={envs.length === PAYMENT_ENVS.length}
                    onChange={(checked) =>
                      setEnvs(checked ? [...PAYMENT_ENVS] : [])
                    }
                  />
                  {PAYMENT_ENVS.map((env) => (
                    <SkCheckbox
                      key={env}
                      label={env}
                      checked={envs.includes(env)}
                      onChange={(checked) =>
                        setEnvs((current) =>
                          checked ? [...current, env] : current.filter((item) => item !== env),
                        )
                      }
                    />
                  ))}
                </div>
              </div>
              <div className="sk-payment-grid sk-payment-grid-card">
                <Field
                  label={
                    <>
                      商户号
                      <HelpTip text="请使用易区分的文本来命名，例：某某大厦停车场" />
                    </>
                  }
                >
                  <SkInput placeholder="请填写商户号" value={merchant} onChange={setMerchant} />
                </Field>
                <Field
                  label={
                    <>
                      密钥
                      <HelpTip text="请使用易区分的文本来命名，例：某某大厦停车场" />
                    </>
                  }
                >
                  <SkInput placeholder="请填写对应密钥" value={secret} onChange={setSecret} />
                </Field>
                <Field
                  label={
                    <>
                      门店编号
                      <HelpTip text="请使用易区分的文本来命名，例：某某大厦停车场" />
                    </>
                  }
                >
                  <SkInput placeholder="可不填写" value={store} onChange={setStore} />
                </Field>
                {envs.includes("微信网页") ? (
                  <Field label="绑定过的公众号">
                    <SkSelect placeholder="请选择" options={[]} />
                  </Field>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </SkModal>

      <SkDrawer
        open={quickAccountOpen}
        title="新增收支账户"
        width={450}
        className="sk-account-drawer"
        onClose={() => setQuickAccountOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setQuickAccountOpen(false)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                setQuickAccountOpen(false);
                show("保存成功");
              }}
            >
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-drawer-form">
          <Field label="条目名称" required>
            <SkInput
              placeholder="请输入条目名称"
              value={quickAccountForm.name}
              onChange={(value) =>
                setQuickAccountForm((current) => ({ ...current, name: value }))
              }
            />
          </Field>
          <Field label="收款公司" required>
            <SkSelect value={ACCOUNT.company} options={[ACCOUNT.company]} />
          </Field>
          <Field label="账户类型" required>
            <div className="sk-radio-row">
              <SkRadio
                label="公司"
                checked={quickAccountForm.type === "公司"}
                onChange={() =>
                  setQuickAccountForm((current) => ({ ...current, type: "公司" }))
                }
              />
              <SkRadio
                label="个人"
                checked={quickAccountForm.type === "个人"}
                onChange={() =>
                  setQuickAccountForm((current) => ({ ...current, type: "个人" }))
                }
              />
            </div>
          </Field>
          <Field label="账户名称" required>
            <SkInput
              placeholder="请输入账户名称"
              value={quickAccountForm.accountName}
              onChange={(value) =>
                setQuickAccountForm((current) => ({ ...current, accountName: value }))
              }
            />
          </Field>
          <Field label="开户银行" required>
            <SkInput
              placeholder="请输入开户银行"
              value={quickAccountForm.bank}
              onChange={(value) =>
                setQuickAccountForm((current) => ({ ...current, bank: value }))
              }
            />
          </Field>
          <Field label="银行账号" required>
            <SkInput
              placeholder="请输入银行账号"
              value={quickAccountForm.number}
              onChange={(value) =>
                setQuickAccountForm((current) => ({ ...current, number: value }))
              }
            />
          </Field>
          <Field label="总分类账科目">
            <SkInput
              placeholder="请输入总分类账科目"
              value={quickAccountForm.subject}
              onChange={(value) =>
                setQuickAccountForm((current) => ({ ...current, subject: value }))
              }
            />
          </Field>
          <Field label="状态" required>
            <SkSwitch
              showText
              checked={quickAccountForm.status}
              onChange={(checked) =>
                setQuickAccountForm((current) => ({ ...current, status: checked }))
              }
            />
          </Field>
        </div>
      </SkDrawer>

      <SkModal
        open={quickMerchantOpen}
        title="新增收款账户"
        width={1200}
        className="sk-merchant-modal"
        onClose={() => setQuickMerchantOpen(false)}
        footer={
          <div className="sk-merchant-footer">
            <SkButton
              className="sk-merchant-cancel"
              onClick={() => setQuickMerchantOpen(false)}
            >
              取 消
            </SkButton>
            <SkButton
              className="sk-merchant-ok"
              onClick={() => {
                setQuickMerchantOpen(false);
                show("已提交");
              }}
            >
              确 定
            </SkButton>
          </div>
        }
      >
        <div className="sk-merchant-steps">
          <button type="button" className="is-active">
            选择身份证类型
          </button>
          <button type="button">提交基本资料</button>
          <button type="button">设置收款账号</button>
        </div>
        <div className="sk-merchant-type-row">
          <div className="sk-merchant-type-title">选择账户类型</div>
          <div className="sk-merchant-types">
            {["自然人", "个体工商户", "企业工商户"].map((type) => (
              <button
                key={type}
                type="button"
                className={merchantType === type ? "is-active" : undefined}
                onClick={() => setMerchantType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="sk-merchant-divider" />
        <div className="sk-merchant-ready">请准备以下资料</div>
        <ol className="sk-merchant-list">
          <li>法人代表身份证正反面（需原件拍照或者加盖公章的复印件）</li>
          <li>
            企业对公银行账户信息（企业账户、开户银行支行地址、银行开户名、联行号、银行预留手机号）
          </li>
          <li>店面门头照</li>
          <li>店铺内景照</li>
          <li>营业执照</li>
          <li>开户许可证照片</li>
        </ol>
      </SkModal>

      <SkConfirm
        open={removeId !== null}
        content="确定删除该支付配置吗？"
        danger
        onCancel={() => setRemoveId(null)}
        onOk={() => {
          setRows((current) => current.filter((row) => row.id !== removeId));
          setRemoveId(null);
          show("删除成功");
        }}
      />
      {node}
    </div>
  );
}

/* 05 分账配置 ------------------------------------------------------------- */

type SplitRow = {
  id: number;
  company: string;
  project: string;
  type: string;
  attr: string;
  delay: string;
  status: boolean;
};

type SplitParty = {
  id: number;
  company: string;
  rate: string;
};

type SplitTier = {
  id: number;
  threshold: string;
  parties: SplitParty[];
};

const EMPTY_SPLIT_FORM = {
  company: "",
  project: "",
  type: "",
};

const createTier = (): SplitTier => ({
  id: Date.now() + Math.random(),
  threshold: "0",
  parties: [],
});

export function PaymentSplitPage() {
  const [rows, setRows] = useState<SplitRow[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ ...EMPTY_SPLIT_FORM });
  const [cycleMode, setCycleMode] = useState<"月" | "年">("月");
  const [tiers, setTiers] = useState<SplitTier[]>([createTier()]);
  const [delayDays, setDelayDays] = useState("0");
  const [status, setStatus] = useState(false);
  const { show, node } = useSkMessage();

  const openDrawer = () => {
    setForm({ ...EMPTY_SPLIT_FORM });
    setCycleMode("月");
    setTiers([createTier()]);
    setDelayDays("0");
    setStatus(false);
    setOpen(true);
  };

  const updateTier = (tierId: number, patch: Partial<SplitTier>) => {
    setTiers((current) =>
      current.map((tier) => (tier.id === tierId ? { ...tier, ...patch } : tier)),
    );
  };

  const addParty = (tierId: number) => {
    setTiers((current) =>
      current.map((tier) =>
        tier.id === tierId
          ? {
              ...tier,
              parties: [
                ...tier.parties,
                { id: Date.now() + Math.random(), company: "", rate: "" },
              ],
            }
          : tier,
      ),
    );
  };

  const updateParty = (
    tierId: number,
    partyId: number,
    patch: Partial<SplitParty>,
  ) => {
    setTiers((current) =>
      current.map((tier) =>
        tier.id === tierId
          ? {
              ...tier,
              parties: tier.parties.map((party) =>
                party.id === partyId ? { ...party, ...patch } : party,
              ),
            }
          : tier,
      ),
    );
  };

  const removeParty = (tierId: number, partyId: number) => {
    setTiers((current) =>
      current.map((tier) =>
        tier.id === tierId
          ? { ...tier, parties: tier.parties.filter((party) => party.id !== partyId) }
          : tier,
      ),
    );
  };

  const submit = () => {
    if (!form.company) {
      show("请选择绑定公司");
      return;
    }
    if (!form.project) {
      show("请选择绑定项目");
      return;
    }
    if (!form.type) {
      show("请选择抽成类型");
      return;
    }
    setRows((current) => [
      ...current,
      {
        id: Date.now(),
        company: form.company,
        project: form.project,
        type: form.type,
        attr: tiers[0]?.parties[0]?.rate ? `${tiers[0].parties[0].rate}%` : "--",
        delay: delayDays,
        status,
      },
    ]);
    setOpen(false);
    show("保存成功");
  };

  return (
    <div className="sk-page sk-split">
      <div className="sk-split-left">
        <SkSelect
          className="sk-split-select"
          value={ACCOUNT.company}
          options={[ACCOUNT.company]}
        />
        <div className="sk-split-tree">
          <div className="sk-split-tree-node is-root">
            <SpriteIcon name="org-menu-gongsiliebiao" />
            <span>{ACCOUNT.company}</span>
          </div>
          <div className="sk-split-tree-node is-child">
            <SpriteIcon name="org-menu-louyu" />
            <span>智慧园区</span>
          </div>
          <div className="sk-split-tree-node is-child">
            <SpriteIcon name="org-menu-louyu" />
            <span>测试项目</span>
          </div>
        </div>
      </div>
      <div className="sk-split-right">
        <div className="sk-split-head">
          <div className="sk-split-title">配置列表</div>
          <div className="sk-split-actions">
            <SkButton className="sk-split-btn" onClick={() => show("已刷新")}>
              <ReloadIcon className="sk-btn-icon" />
              刷新
            </SkButton>
            <SkButton className="sk-split-btn" variant="primary" onClick={openDrawer}>
              <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
              </svg>
              新增
            </SkButton>
          </div>
        </div>
        <SkTable
          columns={[
            { key: "company", title: "公司名称", width: 200 },
            { key: "project", title: "项目名称", width: 200 },
            { key: "type", title: "抽成类型", width: 120 },
            { key: "attr", title: "抽成属性", width: 300 },
            { key: "delay", title: "延迟分账天数", width: 150 },
            { key: "status", title: "状态", width: 100 },
            { key: "op", title: "操作", width: 200, fixed: "right" },
          ]}
          className="sk-table-split"
          emptyContent={
            <div className="sk-payment-empty">
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M832 320H192c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V352c0-17.7-14.3-32-32-32zm-40 416H232V392h560v344zM760 256H264c-4.4 0-8 3.6-8 8v32c0 4.4 3.6 8 8 8h496c4.4 0 8-3.6 8-8v-32c0-4.4-3.6-8-8-8z" />
              </svg>
              <span>暂无数据</span>
            </div>
          }
          rows={rows.map((row) => [
            row.company,
            row.project,
            row.type || "--",
            row.attr || "--",
            row.delay,
            <SkSwitch
              key="s"
              showText
              checked={row.status}
              onChange={(checked) =>
                setRows((current) =>
                  current.map((item) =>
                    item.id === row.id ? { ...item, status: checked } : item,
                  ),
                )
              }
            />,
            <span key="op">
              <SkActionLink onClick={() => show("编辑")}>编辑</SkActionLink>
              <SkActionLink
                danger
                onClick={() =>
                  setRows((current) => current.filter((item) => item.id !== row.id))
                }
              >
                删除
              </SkActionLink>
            </span>,
          ])}
        />
      </div>

      <SkDrawer
        open={open}
        title="新增配置"
        width={600}
        className="sk-split-drawer"
        onClose={() => setOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={submit}>
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-drawer-form">
          <Field label="绑定公司" required>
            <SkSelect
              placeholder="请选择"
              value={form.company}
              options={[ACCOUNT.company]}
              onChange={(value) => setForm((current) => ({ ...current, company: value }))}
            />
          </Field>
          <Field label="绑定项目" required>
            <SkSelect
              placeholder="请选择"
              value={form.project}
              options={["智慧园区", "测试项目"]}
              onChange={(value) => setForm((current) => ({ ...current, project: value }))}
            />
          </Field>
          <Field label="抽成类型" required>
            <SkSelect
              placeholder="请选择"
              value={form.type}
              options={["按比例", "按固定金额"]}
              onChange={(value) => setForm((current) => ({ ...current, type: value }))}
            />
          </Field>

          <div className="sk-split-section-head">
            <span className="sk-split-section-bar" />
            <span>分账配置</span>
            <div className="sk-split-seg">
              <button
                type="button"
                className={cycleMode === "月" ? "is-active" : undefined}
                onClick={() => setCycleMode("月")}
              >
                按月
              </button>
              <button
                type="button"
                className={cycleMode === "年" ? "is-active" : undefined}
                onClick={() => setCycleMode("年")}
              >
                按年
              </button>
            </div>
          </div>

          {tiers.map((tier) => (
            <div key={tier.id} className="sk-split-tier">
              <button
                type="button"
                className="sk-split-tier-del"
                aria-label="删除"
                onClick={() =>
                  setTiers((current) =>
                    current.length <= 1
                      ? current
                      : current.filter((item) => item.id !== tier.id),
                  )
                }
              >
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M360 184h-8c4.4 0 8-3.6 8-8v8h304v-8c0 4.4 3.6 8 8 8h-8v72h72v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80h72v-72zm504 72H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zM731.3 840H292.7l-24.2-512h487l-24.2 512z" />
                </svg>
              </button>
              <div className="sk-payment-field">
                <span className="sk-payment-label">交易金额下限（包含）</span>
                <div className="sk-split-money">
                  <span className="sk-split-yen">¥</span>
                  <SkInput
                    value={tier.threshold}
                    onChange={(value) => updateTier(tier.id, { threshold: value })}
                  />
                </div>
              </div>
              <div className="sk-split-party-head">
                <span className="sk-payment-label">分账方</span>
                <button
                  type="button"
                  className="sk-split-add-company"
                  onClick={() => addParty(tier.id)}
                >
                  +新增公司
                </button>
              </div>
              <div className="sk-split-party-table">
                <div className="sk-split-party-tr sk-split-party-th">
                  <span>选择公司</span>
                  <span>提成比例</span>
                  <span>操作</span>
                </div>
                {tier.parties.length ? (
                  tier.parties.map((party) => (
                    <div key={party.id} className="sk-split-party-tr">
                      <SkSelect
                        placeholder="请选择绑定公司"
                        value={party.company}
                        options={[ACCOUNT.company]}
                        onChange={(value) =>
                          updateParty(tier.id, party.id, { company: value })
                        }
                      />
                      <div className="sk-split-rate">
                        <SkInput
                          placeholder="请输入提成比例"
                          value={party.rate}
                          onChange={(value) =>
                            updateParty(tier.id, party.id, { rate: value })
                          }
                        />
                        <span>%</span>
                      </div>
                      <button
                        type="button"
                        className="sk-split-del"
                        onClick={() => removeParty(tier.id, party.id)}
                      >
                        删除
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="sk-split-party-empty">暂无数据</div>
                )}
              </div>
            </div>
          ))}

          <button
            type="button"
            className="sk-split-add-tier"
            onClick={() => setTiers((current) => [...current, createTier()])}
          >
            +新增分账阶梯
          </button>

          <Field label="延期分账天数" required>
            <SkInput value={delayDays} onChange={setDelayDays} />
          </Field>
          <Field label="状态" required>
            <SkSwitch showText checked={status} onChange={setStatus} />
          </Field>
        </div>
      </SkDrawer>

      {node}
    </div>
  );
}

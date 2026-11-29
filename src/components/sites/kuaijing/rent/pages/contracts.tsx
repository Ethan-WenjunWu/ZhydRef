"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

import { SkButton, SkInput, SkSelect } from "../../app/SettingsUI";
import { FinMore, FinTableCard } from "../../finance/common";
import {
  RentFilterCard,
  RentFullSplit,
  RentPage,
  RentSplit,
  RentStats,
  type RentField,
} from "../common";

const RESOURCE_HEADERS: Record<string, string> = {
  room: "房屋名称",
  apartment: "房屋名称",
  car: "车位名称",
  site: "场地名称",
  ad: "广告位名称",
  stall: "商铺/摊位名称",
  station: "工位名称",
  warehouse: "仓位名称",
  bed: "床位名称",
};

const RENT_STATUSES: Record<string, string[]> = {
  contracts: ["执行前", "执行中", "已终止", "作废"],
  change: ["审核中", "审核通过", "审核不通过"],
  renew: ["审核中", "审核通过"],
  terminate: ["审核中", "审核通过", "审核不通过"],
  intent: ["审核中", "审核通过", "审核不通过", "作废"],
};

const CREATE_VARIANTS = new Set(["contracts", "intent"]);

const BASE_FILTERS: RentField[] = [
  { label: "签订日期", kind: "range" },
  { label: "租赁起始日期", kind: "range" },
  { label: "租赁结束日期", kind: "range" },
  { label: "退租日期", kind: "range" },
  { label: "签署电子合同", kind: "select" },
  { label: "合同创建日期", kind: "range" },
  { label: "是否续租", kind: "select", options: ["是", "否"] },
  { label: "合同来源", kind: "select" },
  { label: "经办人", kind: "select" },
  { label: "创建人", kind: "select" },
  { label: "二级合同", kind: "select" },
  { label: "合同标签", kind: "select" },
  { label: "合同类型", kind: "select" },
  { label: "分成租赁录入状态", kind: "select" },
  { label: "收款公司", kind: "select" },
];

const SIGN_FILTER: RentField = { label: "签约方式", kind: "select" };

const RENT_IN_FILTERS: RentField[] = [
  { label: "签订日期", kind: "range" },
  { label: "租赁起始日期", kind: "range" },
  { label: "租赁结束日期", kind: "range" },
  { label: "经办人", kind: "select" },
  { label: "创建人", kind: "select" },
  { label: "合同创建日期", kind: "range" },
  { label: "合同标签", kind: "select" },
  { label: "收款公司", kind: "select" },
  { label: "签约方式", kind: "select" },
];

function contractColumns(resourceHeader: string, variant: string): string[] {
  const columns = [
    "业户名称",
    resourceHeader,
    "项目名称",
    "合同编号",
    "签订日期",
    "单据日期",
    "单据编号",
    "租赁起始日期",
    "租赁终止日期",
    "合同状态",
    "合同面积",
    "租赁单价",
    "租赁押金",
    "欠费金额",
    "执行进度",
    "经办人员",
    "合同来源",
    "物业面积",
    "物业单价",
    "租赁条款实时单价",
    "物业条款实时单价",
    "合同标签",
    "总金额",
    "总金额（不含押金）",
    "实际合同金额",
    "总税额",
    "创建时间",
  ];
  if (variant === "renew") columns.splice(4, 0, "续租类型");
  if (variant === "terminate") columns.splice(7, 0, "退租日期");
  return columns;
}

function SearchBar({ action }: { action?: ReactNode }) {
  return (
    <div className="rent-toolbar">
      <div className="rent-toolbar-left">
        <div className="rent-search-input">
          <input placeholder="请输入业户、房号或合同编号" aria-label="search" />
          <button type="button" className="rent-search-btn" aria-label="search">⌕</button>
        </div>
      </div>
      <div className="rent-toolbar-actions">{action}</div>
    </div>
  );
}

function TableActions() {
  return (
    <>
      <SkButton>放大</SkButton>
      <SkButton>刷新</SkButton>
      <FinMore items={["导出表格", "打印合同", "批量设置"]} />
    </>
  );
}

export function ContractListPage({ prefix, variant }: { prefix: string; variant: string }) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const resourceHeader = RESOURCE_HEADERS[prefix] ?? "房屋名称";
  const columns = contractColumns(resourceHeader, variant);
  const filters = variant === "contracts" ? BASE_FILTERS : [...BASE_FILTERS, SIGN_FILTER];
  const statuses = RENT_STATUSES[variant] ?? RENT_STATUSES.contracts;

  return (
    <RentPage>
      <RentSplit
        status={{ root: "全部合同", statuses, active, onChange: setActive }}
      >
        <SearchBar
          action={
            CREATE_VARIANTS.has(variant) ? (
              <SkButton
                variant="primary"
                onClick={() =>
                  router.push(variant === "intent" ? "/orgs/rent/intent-new" : "/orgs/rent/contract-new")
                }
              >
                + 合同
              </SkButton>
            ) : undefined
          }
        />
        <RentFilterCard fields={filters} cols={4} collapsible defaultExpanded={false} footer="contract" quickFilter />
        <FinTableCard
          title="合同列表"
          buttons={<TableActions />}
          columns={columns}
          rows={[]}
        />
      </RentSplit>
    </RentPage>
  );
}

export function DiscountPage() {
  return (
    <RentPage>
      <RentFullSplit>
        <RentStats
          items={[
            { label: "优惠合同数", value: "0", hint: true },
            { label: "优惠业户数", value: "0" },
            { label: "减免金额", value: "¥0", hint: true },
          ]}
        />
        <div className="rent-inline-filter">
          <div className="rent-field">
            <SkInput placeholder="搜索业户名称" />
          </div>
          <div className="rent-field">
            <SkInput placeholder="搜索合同编号" />
          </div>
          <div className="rent-field">
            <SkSelect placeholder="优惠类型" />
          </div>
          <SkButton variant="primary">⌕ 搜索</SkButton>
          <SkButton>↺ 重置</SkButton>
        </div>
        <FinTableCard
          columns={[
            "业户名称",
            "项目名称",
            "楼宇名称",
            "房号",
            "合同编号",
            "签订日",
            "优惠类型",
            "优惠金额",
            "开始时间",
            "结束时间",
          ]}
          rows={[]}
          buttons={<TableActions />}
        />
      </RentFullSplit>
    </RentPage>
  );
}

export function RentInPage() {
  return (
    <RentPage>
      <RentFullSplit>
        <RentStats
          items={[
            { label: "租赁合同数量", value: "0", hint: true },
            { label: "物业合同数量", value: "0", hint: true },
            { label: "支出保证金总额", value: "¥0.00" },
            { label: "预计支出租金/物业费总和", value: "¥0.00" },
          ]}
        />
        <SearchBar
          action={
            <SkButton variant="primary" onClick={() => undefined}>
              + 合同
            </SkButton>
          }
        />
        <RentFilterCard fields={RENT_IN_FILTERS} cols={4} collapsible defaultExpanded={false} footer="contract" quickFilter />
        <FinTableCard
          title="合同列表"
          buttons={<TableActions />}
          columns={[
            "业主名称",
            "房屋名称",
            "项目名称",
            "合同编号",
            "签订日期",
            "租赁起始日期",
            "租赁终止日期",
            "合同状态",
            "合同面积",
            "租赁单价",
            "执行进度",
            "经办人员",
          ]}
          rows={[]}
        />
      </RentFullSplit>
    </RentPage>
  );
}

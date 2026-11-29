"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { DownIcon } from "../../app/icons";
import { SkButton, SkInput, SkModal, SkSelect } from "../../app/SettingsUI";
import { FinMore, FinSplit, FinTableCard } from "../../finance/common";
import {
  CostDropdown,
  CostFieldGrid,
  CostFilterCard,
  CostPage,
  companyTree,
  type CostField,
} from "../common";

const SERVICE_COLUMNS = [
  "乙方名称", "甲方名称", "合同编号", "项目名称", "合同标签", "合同状态",
  "签订日期", "合同起始日期", "合同结束日期", "合同单价", "执行进度",
  "经办人员", "合同来源", "创建人", "创建时间",
];

const PURCHASE_COLUMNS = [
  "乙方名称", "甲方名称", "合同编号", "项目名称", "合同标签", "合同状态",
  "签订日期", "合同总价", "经办人员", "合同来源", "创建人", "创建时间",
];

const SERVICE_FILTERS: CostField[] = [
  { label: "签订日期", kind: "range" },
  { label: "合同起始日期", kind: "range" },
  { label: "合同结束日期", kind: "range" },
  { label: "合同解除日期", kind: "range" },
  { label: "签署电子合同", kind: "select" },
  { label: "合同创建日期", kind: "range" },
  { label: "是否续签", kind: "select", options: ["是", "否"] },
  { label: "合同来源", kind: "select" },
  { label: "经办人", kind: "select" },
  { label: "创建人", kind: "select" },
  { label: "合同标签", kind: "select" },
];

const PURCHASE_FILTERS: CostField[] = [
  { label: "签订日期", kind: "range" },
  { label: "经办人", kind: "select" },
  { label: "创建人", kind: "select" },
  { label: "合同创建日期", kind: "range" },
  { label: "合同来源", kind: "select" },
  { label: "合同标签", kind: "select" },
];

export type ContractVariant = "contracts" | "change" | "renew" | "terminate" | "purchase";

const TREE: Record<ContractVariant, string[]> = {
  contracts: ["全部合同", "执行前", "执行中", "已终止", "作废"],
  change: ["全部合同", "审核中", "审核通过", "审核不通过"],
  renew: ["全部合同", "审核中", "审核通过"],
  terminate: ["全部合同", "审核中", "审核通过", "审核不通过"],
  purchase: ["全部合同", "执行前", "执行中", "作废"],
};

export function ContractPage({ variant }: { variant: ContractVariant }) {
  const router = useRouter();
  const [statusIndex, setStatusIndex] = useState(0);
  const [orderPicker, setOrderPicker] = useState(false);
  const purchase = variant === "purchase";
  const creatable = variant === "contracts" || purchase;
  const tree = TREE[variant];
  const filters = purchase ? PURCHASE_FILTERS : SERVICE_FILTERS;
  const columns = purchase ? PURCHASE_COLUMNS : SERVICE_COLUMNS;

  const createContract = () => router.push(purchase ? "/orgs/cost/purchase-contract-new" : "/orgs/cost/contract-new");

  return (
    <CostPage>
      <FinSplit statuses={tree} activeStatus={statusIndex} onStatusChange={setStatusIndex}>
        <div className="cost-contract-toolbar">
          <div className="fin-search-input cost-contract-search">
            <SkInput placeholder="请输入供应商名称、合同编号" />
            <button type="button" className="fin-search-btn" aria-label="search">⌕</button>
          </div>
          <div className="cost-toolbar-actions">
            {creatable ? (
              purchase ? (
                <CostDropdown
                  variant="primary"
                  label={<>+ 合同 <DownIcon className="cost-btn-caret" /></>}
                  items={[
                    { label: "从采购订单创建", onClick: () => setOrderPicker(true) },
                    { label: "直接创建合同", onClick: createContract },
                  ]}
                />
              ) : (
                <SkButton variant="primary" onClick={createContract}>+ 合同</SkButton>
              )
            ) : null}
            <FinMore items={["导出表格", "打印合同", "批量设置"]} />
          </div>
        </div>
        <CostFilterCard fields={filters} cols={4} collapsible defaultExpanded={false} footer="contract" quickFilter />
        <FinTableCard
          title="合同列表"
          buttons={<SkButton>导出报表</SkButton>}
          columns={columns}
          rows={[]}
        />
      </FinSplit>
      <SkModal
        open={orderPicker}
        title="采购订单"
        width={980}
        onClose={() => setOrderPicker(false)}
        footer={<><SkButton onClick={() => setOrderPicker(false)}>取 消</SkButton><SkButton variant="primary" onClick={() => setOrderPicker(false)}>确 定</SkButton></>}
      >
        <div className="cost-apply-picker">
          <aside className="cost-apply-tree">
            <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
            {companyTree()}
          </aside>
          <section className="cost-apply-main">
            <FinTableCard
              title="采购订单列表"
              buttons={<SkButton>刷新</SkButton>}
              columns={["订单编号", "采购订单总额", "所属项目", "创建人员", "创建日期", "订单状态"]}
              rows={[]}
            />
          </section>
        </div>
      </SkModal>
    </CostPage>
  );
}

export function ContractFilterPreview() {
  return <CostFieldGrid fields={SERVICE_FILTERS} cols={4} />;
}

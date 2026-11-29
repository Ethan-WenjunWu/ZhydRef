"use client";

import { useState } from "react";

import {
  SkButton,
  SkInput,
  SkModal,
  SkSelect,
  SkSwitch,
  SkTable,
  SkTabs,
  useSkMessage,
} from "../../app/SettingsUI";
import { OfficeField } from "../../office/common";
import { FinMore, FinStats, FinTableCard } from "../../finance/common";
import { CostFilterCard, CostPage, CostSection, type CostField } from "../common";

const APPLY_FIELDS: CostField[] = [
  { label: "单据编号", kind: "input", placeholder: "请输入单据编号" },
  { label: "所属公司", kind: "select", placeholder: "请选择所属公司" },
  { label: "所属项目", kind: "select", placeholder: "请选择所属项目" },
  { label: "采购类型", kind: "select", placeholder: "请选择采购类型" },
  { label: "申请人员", kind: "select" },
  { label: "申请部门", kind: "select", placeholder: "请选择申请部门" },
  { label: "单据状态", kind: "select", placeholder: "请选择单据状态" },
  { label: "申请日期", kind: "range" },
  { label: "是否紧急", kind: "select", placeholder: "请选择是否紧急" },
  { label: "发起订单", kind: "select", placeholder: "请选择发起订单" },
];

const APPLY_STATS = [
  { label: "采购申请总额", value: "¥0" },
  { label: "采购单据总数", value: "0" },
  { label: "固定资产单据数量", value: "0" },
  { label: "物料单据数量", value: "0" },
  { label: "其他物品单据数量", value: "0" },
];

export function PurchaseApplyPage() {
  const [open, setOpen] = useState(false);
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <CostFilterCard fields={APPLY_FIELDS} cols={4} collapsible />
      <FinStats items={APPLY_STATS} cols={5} />
      <FinTableCard
        title="采购单据列表"
        buttons={<><SkButton onClick={() => show("刷新成功")}>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>+ 采购单据</SkButton><FinMore items={["导出表格"]} /></>}
        columns={["单据编号", "采购类型", "申请金额", "所属公司", "所属项目", "申请部门", "申请人员", "申请日期", "单据状态", "操作"]}
        rows={[]}
      />
      <ApplyModal open={open} onClose={() => setOpen(false)} onSave={() => { setOpen(false); show("保存成功"); }} />
      {node}
    </CostPage>
  );
}

function ApplyModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: () => void }) {
  const [tab, setTab] = useState(0);
  const word = ["物料", "固定资产", "其他物品"][tab];
  return (
    <SkModal
      open={open}
      title="新增采购单据"
      width={980}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>取 消</SkButton><SkButton variant="primary" onClick={onSave}>确 定</SkButton></>}
    >
      <div className="cost-modal-tabs">
        <SkTabs items={["物料", "固定资产", "其他物品"]} active={tab} onChange={setTab} />
      </div>
      <CostSection title="基本信息">
        <div className="cost-form-grid is-two">
          <OfficeField label="所属公司" required><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="所属项目" required><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="是否紧急"><div className="cost-inline"><SkSwitch /><span>{word === "物料" ? "一般" : "一般"}</span></div></OfficeField>
          <OfficeField label="采购原因"><SkSelect placeholder="请选择" /></OfficeField>
        </div>
      </CostSection>
      <CostSection
        title={`${word}明细`}
        extra={<SkButton>选择物料</SkButton>}
      >
        <SkTable
          className="op-wide-table"
          columns={["物料名称", "物料编号", "物料型号", "物料分类", "物料数量", "物料单价", "需求日期", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
        <div className="cost-total-line">合计金额：<strong>¥0.00</strong></div>
      </CostSection>
      <CostSection title="上传附件" extra={<SkButton>添加附件</SkButton>}>
        <SkTable
          className="op-wide-table"
          columns={["文件名", "操作人", "操作时间", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
      </CostSection>
    </SkModal>
  );
}

const ORDER_FIELDS: CostField[] = [
  { label: "订单编号", kind: "input", placeholder: "请输入订单编号" },
  { label: "关联采购单据", kind: "input", placeholder: "请输入关联采购单据" },
  { label: "所属公司", kind: "select", placeholder: "请选择所属公司" },
  { label: "所属项目", kind: "select", placeholder: "请选择所属项目" },
  { label: "采购类型", kind: "select", placeholder: "请选择采购类型" },
  { label: "创建人员", kind: "select" },
  { label: "申请部门", kind: "select", placeholder: "请选择申请部门" },
  { label: "订单状态", kind: "select", placeholder: "请选择订单状态" },
  { label: "创建日期", kind: "range" },
  { label: "发起合同", kind: "select", placeholder: "请选择发起合同" },
];

const ORDER_STATS = [
  { label: "采购订单总额", value: "¥0", sub: "采购订单数：0" },
  { label: "固定资产订单数", value: "0", sub: "采购订单总额：¥0" },
  { label: "物料订单数", value: "0", sub: "采购订单总额：¥0" },
  { label: "其他物品订单数", value: "0", sub: "采购订单总额：¥0" },
  { label: "已发起合同订单数", value: "0", sub: "采购订单总额：¥0" },
];

export function PurchaseOrderPage() {
  const [fromApply, setFromApply] = useState(false);
  const [direct, setDirect] = useState(false);
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <CostFilterCard fields={ORDER_FIELDS} cols={4} collapsible />
      <FinStats items={ORDER_STATS} cols={5} />
      <FinTableCard
        title="采购订单"
        buttons={<>
          <SkButton onClick={() => show("刷新成功")}>刷新</SkButton>
          <SkButton onClick={() => setFromApply(true)}>从采购申请创建</SkButton>
          <SkButton variant="primary" onClick={() => setDirect(true)}>直接创建订单</SkButton>
          <FinMore items={["导出表格"]} />
        </>}
        columns={["订单编号", "关联采购单据", "采购类型", "采购订单总额", "所属公司", "所属项目", "所属部门", "创建人员", "创建日期", "订单状态", "操作"]}
        rows={[]}
      />
      <FromApplyModal open={fromApply} onClose={() => setFromApply(false)} />
      <DirectOrderModal open={direct} onClose={() => setDirect(false)} onSave={() => { setDirect(false); show("保存成功"); }} />
      {node}
    </CostPage>
  );
}

function FromApplyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState(0);
  return (
    <SkModal
      open={open}
      title="采购单据"
      width={980}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>取 消</SkButton><SkButton variant="primary" onClick={onClose}>确 定</SkButton></>}
    >
      <div className="cost-apply-picker">
        <aside className="cost-apply-tree">
          <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
          <div className="cost-project-tree">
            <div className="cost-tree-row is-root">▾ 大连华安物业管理有限公司</div>
            <div className="cost-tree-row is-child">🏢 智慧园区</div>
            <div className="cost-tree-row is-child">🏢 测试项目</div>
          </div>
        </aside>
        <section className="cost-apply-main">
          <div className="cost-apply-tabs">
            <SkTabs items={["物料", "固定资产", "其他物品"]} active={tab} onChange={setTab} />
            <span className="cost-apply-chip">采购类型：物料</span>
          </div>
          <FinTableCard
            title="采购单据列表"
            buttons={<SkButton>刷新</SkButton>}
            columns={["单据编号", "申请金额", "申请部门", "申请人员", "申请日期", "单据状态"]}
            rows={[]}
          />
        </section>
      </div>
    </SkModal>
  );
}

function DirectOrderModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: () => void }) {
  const [tab, setTab] = useState(0);
  const word = ["物料", "固定资产", "其他物品"][tab];
  return (
    <SkModal
      open={open}
      title="新增采购订单"
      width={1040}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>取 消</SkButton><SkButton variant="primary" onClick={onSave}>确 定</SkButton></>}
    >
      <div className="cost-modal-tabs">
        <SkTabs items={["物料", "固定资产", "其他物品"]} active={tab} onChange={setTab} />
      </div>
      <CostSection title="基本信息">
        <div className="cost-form-grid is-two">
          <OfficeField label="所属公司" required><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="所属项目" required><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="选择科目"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="经办人"><SkInput defaultValue="王" /></OfficeField>
          <OfficeField label="备注" className="cost-span-all"><textarea className="sk-input cost-textarea" placeholder="请输入" /></OfficeField>
        </div>
      </CostSection>
      <CostSection
        title={`${word}明细`}
        extra={<div className="op-actions"><SkButton>从采购申请创建</SkButton><SkButton>选择物料</SkButton></div>}
      >
        <SkTable
          className="op-wide-table"
          columns={["物料名称", "物料编号", "物料型号", "物料分类", "需求日期", "供应商", "采购数量", "采购单价", "备注", "附件", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
        <div className="cost-total-line">合计金额：<strong>¥0.00</strong></div>
      </CostSection>
      <CostSection title="上传附件" extra={<SkButton>添加附件</SkButton>}>
        <SkTable
          className="op-wide-table"
          columns={["文件名", "操作人", "操作时间", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
      </CostSection>
    </SkModal>
  );
}

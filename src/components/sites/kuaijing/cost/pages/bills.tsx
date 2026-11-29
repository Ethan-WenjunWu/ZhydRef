"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  SkButton,
  SkCheckbox,
  SkDrawer,
  SkInput,
  SkSelect,
  SkTable,
  SkTabs,
  useSkMessage,
} from "../../app/SettingsUI";
import { OfficeField } from "../../office/common";
import { FinMore, FinStats, FinTableCard, FinToggle } from "../../finance/common";
import {
  CostFieldGrid,
  CostFilterCard,
  CostPage,
  CostSearchTop,
  CostSection,
  type CostField,
} from "../common";

const PAYABLE_STATS = [
  { label: "应付金额", value: "0.00", sub: "应付笔数 0" },
  { label: "实付金额", value: "0.00", sub: "实付笔数 0" },
  { label: "付缴率", value: "0.00 %", sub: "未付总额 0" },
  { label: "调整金额", value: "0.00", sub: "调整笔数 0" },
  { label: "需付", value: "0.00", sub: "需付金额0笔" },
  { label: "逾期金额", value: "0.00", sub: "逾期笔数 0" },
];

const PAYABLE_COLUMNS = [
  "对方名称", "所属项目", "所属公司", "账单编号", "结清状态", "费用类型",
  "合同编号", "账单类型", "账单金额", "调整金额", "应收/付金额", "实收/付金额",
  "需收/退金额", "转入金额", "转出金额", "税率", "税额", "含税规则",
  "应收/付日期", "账单来源", "币种", "逾期状态", "开始日期", "结束时间",
];

const PAYABLE_FIELDS: CostField[] = [
  { label: "账单状态", kind: "select" },
  { label: "应付时间", kind: "range" },
  { label: "结清状态", kind: "select" },
  { label: "合同状态", kind: "select" },
  { label: "账单来源", kind: "select" },
  { label: "费用类型", kind: "select" },
  { label: "逾期状态", kind: "select" },
  { label: "计费周期交集", kind: "range" },
  { label: "创建时间", kind: "range" },
  { label: "账单匹配时间", kind: "range" },
  { label: "币种", kind: "select" },
  { label: "特殊账单类型", kind: "select" },
  { label: "所属公司", kind: "select" },
  { label: "选择项目", kind: "select" },
  { label: "账单审批类型", kind: "select" },
  { label: "业户标签", kind: "select" },
];

export function PayablePage() {
  const router = useRouter();
  return (
    <CostPage>
      <CostSearchTop placeholder="搜索对方名称、合同编号、账单编号" action="+ 账单" onAction={() => router.push("/orgs/cost/bill-new")} />
      <CostFilterCard
        fields={PAYABLE_FIELDS}
        cols={4}
        chips={["账单状态：开启", "应付开始时间：2026-11-01", "应付结束时间：2026-11-30"]}
        collapsible
        defaultExpanded={false}
      />
      <FinStats items={PAYABLE_STATS} cols={6} />
      <FinTableCard
        title="付款账单列表"
        tip="Shift+滚轮 可以控制表格横向滚动"
        extraHead={<FinToggle on label="已隐藏未到应付期账单" />}
        buttons={<><SkButton>放大</SkButton><SkButton>刷新</SkButton><FinMore items={["导出表格", "打印账单", "批量设置"]} /></>}
        columns={[<SkCheckbox key="check" />, ...PAYABLE_COLUMNS]}
        rows={[]}
      />
    </CostPage>
  );
}

export function BillFormPage() {
  const { show, node } = useSkMessage();
  return (
    <CostPage className="cost-bill-form-page">
      <div className="cost-form-title">新建付款账单</div>
      <CostSection title="账单信息">
        <div className="cost-form-grid">
          <OfficeField label="关联合同"><SkSelect placeholder="输入供应商名称搜索" /></OfficeField>
          <OfficeField label="所属公司" required><SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} /></OfficeField>
          <OfficeField label="所属项目"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="收款方"><SkSelect placeholder="输入供应商名称搜索" /></OfficeField>
          <OfficeField label="费用类型"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="币种"><SkSelect defaultValue="人民币(CNY)" options={["人民币(CNY)"]} /></OfficeField>
          <OfficeField label="计费周期"><SkInput type="date" /></OfficeField>
          <OfficeField label="应付金额" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="应付日期" required><SkInput type="date" /></OfficeField>
          <OfficeField label="账单备注" className="cost-span-all"><textarea className="sk-input cost-textarea" placeholder="请输入" /></OfficeField>
        </div>
      </CostSection>
      <CostSection title="账单附件信息" extra={<SkButton onClick={() => show("已添加附件")}>添加附件</SkButton>}>
        <SkTable
          className="op-wide-table"
          columns={["文件名", "操作人", "操作时间", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
      </CostSection>
      <div className="cost-form-footer">
        <SkButton onClick={() => show("已添加收支流水")}>添加收支流水</SkButton>
        <SkButton variant="primary" onClick={() => show("保存成功")}>保 存</SkButton>
        <SkButton variant="primary" onClick={() => show("保存成功")}>保存&新建下一个</SkButton>
      </div>
      {node}
    </CostPage>
  );
}

const STREAM_FIELDS: CostField[] = [
  { label: "流水编号", kind: "input", placeholder: "请输入" },
  { label: "汇款方式", kind: "select", placeholder: "请选择汇款方式" },
  { label: "流水账户", kind: "select", value: "全部", options: ["全部"] },
  { label: "匹配状态", kind: "select" },
  { label: "创建人员", kind: "select" },
  { label: "入账时间", kind: "range" },
  { label: "创建时间", kind: "range" },
  { label: "发生额", kind: "amount" },
  { label: "状态", kind: "select", value: "全部", options: ["全部"] },
  { label: "所属公司", kind: "select", placeholder: "请选择所属公司" },
  { label: "所属项目", kind: "select", placeholder: "请选择所属项目" },
  { label: "所属楼宇", kind: "select", placeholder: "请选择所属楼宇" },
  { label: "对方名称", kind: "select", placeholder: "可直接录入名称搜索" },
  { label: "业户标签", kind: "select", placeholder: "请选择业户标签" },
  { label: "第三方订单号", kind: "input", placeholder: "请输入第三方订单号" },
  { label: "是否显示退款流水", kind: "select", value: "是", options: ["是", "否"] },
];

const STREAM_COLUMNS = [
  "所属公司", "流水编号", "对方账号", "入账日期", "对方名称", "付款公司",
  "借贷标", "发生额", "退款金额", "币种（单位）", "汇款方式", "已匹配金额",
  "未匹配金额", "创建人", "状态", "创建日期",
];

const RECEIPT_COLUMNS = [
  "所属公司", "流水编号", "对方账号", "入账日期", "对方名称", "付款公司",
  "借贷标", "发生额", "退款金额", "币种（单位）", "汇款方式", "已匹配金额",
  "未匹配金额", "手续费", "实际到账金额", "创建人", "状态", "创建日期",
];

export function PaymentStreamPage({ receipt = false }: { receipt?: boolean }) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <div className="op-card is-plain cost-stream-filter">
        <CostFieldGrid fields={STREAM_FIELDS} cols={6} />
        <div className="cost-filter-footer">
          <SkButton variant="primary" onClick={() => show("搜索完成")}>搜索</SkButton>
          <SkButton>重置</SkButton>
        </div>
      </div>
      <FinStats
        items={[
          { label: "总发生额（0笔）", value: "0", sub: "ⓘ" },
          { label: "完全匹配（0笔）", value: "0" },
          { label: "部分匹配（0笔）", value: "0" },
          { label: "未匹配（0笔）", value: "0" },
        ]}
        cols={4}
      />
      <FinTableCard
        title={receipt ? "收款流水列表" : "付款流水列表"}
        buttons={<>
          <SkButton onClick={() => show("放大")}>放大</SkButton>
          <SkButton onClick={() => show("刷新成功")}>刷新</SkButton>
          <SkButton onClick={() => router.push("/orgs/cost/customer-deposit")}>客户预存</SkButton>
          <SkButton variant="primary" onClick={() => setDrawerOpen(true)}>+ 收支流水</SkButton>
          <FinMore items={["导出表格", "批量匹配"]} />
        </>}
        columns={[<SkCheckbox key="check" />, ...(receipt ? RECEIPT_COLUMNS : STREAM_COLUMNS)]}
        rows={[]}
      />
      <StreamDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSave={() => { setDrawerOpen(false); show("保存成功"); }} />
      {node}
    </CostPage>
  );
}

function StreamDrawer({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: () => void }) {
  return (
    <SkDrawer
      open={open}
      title="新建收支流水"
      width={620}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>取 消</SkButton><SkButton variant="primary" onClick={onSave}>保存&发起审批</SkButton></>}
    >
      <CostSection title="流水信息">
        <div className="cost-form-grid is-two">
          <OfficeField label="借贷标"><SkSelect defaultValue="借（支出）" options={["借（支出）", "贷（收入）"]} /></OfficeField>
          <OfficeField label="币种"><SkSelect defaultValue="人民币(CNY)" options={["人民币(CNY)"]} /></OfficeField>
          <OfficeField label="发生额" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="出账日期" required><SkInput type="date" /></OfficeField>
          <OfficeField label="流水账户"><div className="cost-inline"><SkSelect defaultValue="大连华安物业管理有限公司 / 住宿费" options={["大连华安物业管理有限公司 / 住宿费"]} /><SkButton>快速添加</SkButton></div></OfficeField>
          <OfficeField label="匹配日期"><SkInput type="date" /></OfficeField>
          <OfficeField label="凭证号"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="对方单位名称"><SkSelect placeholder="可直接录入名称搜索" /></OfficeField>
          <OfficeField label="收款公司"><SkSelect placeholder="请选择收款公司" /></OfficeField>
          <OfficeField label="收款账号"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="联系人"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="汇款方式"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="摘要"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="备注"><SkInput placeholder="请输入" /></OfficeField>
        </div>
      </CostSection>
      <CostSection title="附件信息" extra={<SkButton>添加附件</SkButton>}>
        <SkTable
          className="op-wide-table"
          columns={["文件名", "操作人", "操作时间", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
      </CostSection>
    </SkDrawer>
  );
}

export function CustomerDepositPage() {
  const [tab, setTab] = useState(0);
  return (
    <CostPage>
      <div className="cost-page-title">业户预存</div>
      <div className="op-card is-plain cost-deposit-tabs">
        <SkTabs items={["预存项设置", "预存记录"]} active={tab} onChange={setTab} />
      </div>
      {tab === 0 ? (
        <FinTableCard
          title="预存项设置列表"
          buttons={<FinMore items={["导出表格"]} />}
          columns={["所属项目", "状态", "开启自定义金额充值", "操作"]}
          rows={[
            ["测试项目", <span key="a" className="cost-status is-off"><i />关闭</span>, <span key="b" className="cost-status is-off"><i />关闭</span>, <button key="c" type="button" className="cost-edit-link">编辑</button>],
            ["智慧园区", <span key="d" className="cost-status is-off"><i />关闭</span>, <span key="e" className="cost-status is-off"><i />关闭</span>, <button key="f" type="button" className="cost-edit-link">编辑</button>],
          ]}
          total={2}
          pageSize={10}
        />
      ) : (
        <FinTableCard
          title="预存记录列表"
          buttons={<FinMore items={["导出表格"]} />}
          columns={["用户名称", "项目名称", "专项预存", "订单金额", "订单状态", "支付时间", "支付方式", "第三方订单号", "操作"]}
          rows={[]}
        />
      )}
    </CostPage>
  );
}

const OVERDUE_COLUMNS = [
  "对方名称", "合同编号", "所属项目", "所属公司", "结清状态", "逾期天数",
  "费用类型", "账单来源", "账单金额", "应付金额", "实付金额", "需付金额",
  "税率", "税额", "应付日期", "开始日期", "结束时间", "调整金额",
  "转出金额", "转入金额", "币种",
];

const OVERDUE_FIELDS: CostField[] = [
  { label: "账单来源", kind: "select" },
  { label: "费用类型", kind: "select" },
  { label: "起始时间", kind: "date", placeholder: "开始时间" },
  { label: "结束时间", kind: "date", placeholder: "结束时间" },
  { label: "创建时间", kind: "range" },
  { label: "结清状态", kind: "select" },
  { label: "应付时间", kind: "range" },
  { label: "项目名称", kind: "select", placeholder: "请选择项目" },
  { label: "供应商名称", kind: "input", placeholder: "请输入供应商名称" },
  { label: "所属公司", kind: "select", placeholder: "请选择所属公司" },
];

export function OverduePage() {
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <div className="op-card cost-overdue-stats">
        <div><strong>0</strong><span>总逾期付款单数</span></div>
        <div><strong className="is-blue">¥0</strong><span>总逾期付款金额</span></div>
        <div><strong>0</strong><span>逾期付款方数</span></div>
      </div>
      <div className="op-card is-plain">
        <CostFieldGrid fields={OVERDUE_FIELDS} cols={4} />
        <div className="cost-filter-footer">
          <SkButton variant="primary" onClick={() => show("搜索完成")}>搜索</SkButton>
          <SkButton>重置</SkButton>
        </div>
      </div>
      <div className="op-card fin-table-card cost-overdue-table">
        <div className="fin-table-head">
          <span />
          <div className="op-actions">
            <SkButton onClick={() => show("导出成功")}>导出报表</SkButton>
            <button type="button" className="cost-icon-btn" aria-label="切换视图">▦</button>
          </div>
        </div>
        <SkTable
          className="op-wide-table"
          columns={OVERDUE_COLUMNS.map((title) => ({ key: title, title }))}
          rows={[]}
        />
      </div>
      {node}
    </CostPage>
  );
}

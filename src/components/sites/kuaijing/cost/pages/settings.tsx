"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  SkButton,
  SkCheckbox,
  SkConfirm,
  SkDrawer,
  SkInput,
  SkModal,
  SkRadio,
  SkSelect,
  SkSwitch,
  SkTable,
  SkTabs,
  useSkMessage,
} from "../../app/SettingsUI";
import { OfficeField } from "../../office/common";
import { FinMore, FinTableCard } from "../../finance/common";
import {
  CostFilterCard,
  CostPage,
  CostSection,
  statusDot,
  type CostField,
} from "../common";

/* ------------------------------------------------------------------ 费用类型 */

const FEE_ROWS = [
  ["物料价款", "物料采购类", "0", true],
  ["物料定金", "物料采购类", "0", true],
  ["服务费用", "服务采购类", "0", true],
  ["服务尾款", "服务采购类", "0", true],
  ["服务保证金", "保证金类", "0", true],
] as const;

const FEE_CATEGORIES = ["所有", "物料采购类", "服务采购类", "保证金类"];

export function FeeTypesPage() {
  const [category, setCategory] = useState(0);
  const [categoryModal, setCategoryModal] = useState(false);
  const [feeModal, setFeeModal] = useState<"new" | "edit" | null>(null);
  const [fieldsOpen, setFieldsOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { show, node } = useSkMessage();
  const categories = FEE_CATEGORIES;
  const visibleRows = category === 0 ? FEE_ROWS : FEE_ROWS.filter((row) => row[1] === categories[category]);
  return (
    <CostPage className="cost-fee-page">
      <div className="op-card cost-page-hero">
        <strong>费用类型设置</strong>
        <p>用户可以根据自身业务需求自定义不同的费用类型，还可以将同类型的费用放至同一指定分类下，以便更好地进行费用管理。</p>
      </div>
      <div className="cost-fee-layout">
        <aside className="op-card cost-fee-side">
          <div className="cost-fee-side-title">费用分类</div>
          <div className="fin-search-input cost-fee-search">
            <SkInput placeholder="请输入分类" />
            <button type="button" className="fin-search-btn" aria-label="search">⌕</button>
          </div>
          <div className="cost-fee-cats">
            {categories.map((item, index) => (
              <button
                key={item}
                type="button"
                className={`cost-fee-cat${index === category ? " is-active" : ""}`}
                onClick={() => setCategory(index)}
              >
                <span>{item}</span>
                {index > 0 ? <span className="cost-fee-count">▤</span> : null}
              </button>
            ))}
          </div>
          <SkButton className="cost-fee-add-cat" onClick={() => setCategoryModal(true)}>+ 新建分类</SkButton>
        </aside>
        <section className="op-card cost-fee-main">
          <div className="cost-fee-toolbar">
            <div className="fin-search-input cost-fee-search">
              <SkInput placeholder="请输入费用名称" />
              <button type="button" className="fin-search-btn" aria-label="search">⌕</button>
            </div>
            <div className="op-actions">
              <SkButton onClick={() => setFieldsOpen(true)}>拓展字段</SkButton>
              <SkButton variant="primary" onClick={() => setFeeModal("new")}>+ 新建费用类型</SkButton>
            </div>
          </div>
          <table className="cost-simple-table is-fee">
            <thead>
              <tr>{["费用名称", "所属分类", "排序", "状态", "操作"].map((title) => <th key={title}>{title}</th>)}</tr>
            </thead>
            <tbody>
              {visibleRows.map(([name, cat, sort, on]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{cat}</td>
                  <td>{sort}</td>
                  <td><SkSwitch defaultChecked={on} /></td>
                  <td>
                    <button type="button" className="cost-edit-link" onClick={() => setFeeModal("edit")}>编辑</button>
                    <button type="button" className="cost-delete-link" onClick={() => setDeleteOpen(true)}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cost-fee-footer">1 <span className="fin-page-box">1</span> 20 条/页</div>
        </section>
      </div>

      <SkModal
        open={categoryModal}
        title="新增分类"
        width={480}
        onClose={() => setCategoryModal(false)}
        footer={<><SkButton onClick={() => setCategoryModal(false)}>取 消</SkButton><SkButton variant="primary" onClick={() => { setCategoryModal(false); show("保存成功"); }}>保 存</SkButton></>}
      >
        <div className="cost-modal-form">
          <OfficeField label="分类名称" required><SkInput placeholder="请输入分类名称" /></OfficeField>
          <OfficeField label="设为保证金类型"><SkCheckbox /></OfficeField>
        </div>
      </SkModal>

      <FeeTypeModal open={feeModal !== null} edit={feeModal === "edit"} onClose={() => setFeeModal(null)} onSave={() => { setFeeModal(null); show("保存成功"); }} />

      <SkDrawer
        open={fieldsOpen}
        title="拓展字段"
        width={640}
        onClose={() => setFieldsOpen(false)}
        footer={<SkButton onClick={() => setFieldsOpen(false)}>关 闭</SkButton>}
      >
        <p className="cost-drawer-desc">统一配置字段名称、类型及填写规则。</p>
        <div className="cost-drawer-subhead"><strong>已配置字段 0</strong><SkButton>+ 新增</SkButton></div>
        <SkTable
          className="op-wide-table"
          columns={["字段名称", "字段类型", "是否必填", "排序", "操作"].map((title) => ({ key: title, title }))}
          rows={[]}
        />
      </SkDrawer>

      <SkConfirm
        open={deleteOpen}
        title="提示"
        content="确定删除该费用类型吗？"
        danger
        onCancel={() => setDeleteOpen(false)}
        onOk={() => { setDeleteOpen(false); show("已删除"); }}
      />
      {node}
    </CostPage>
  );
}

function FeeTypeModal({ open, edit, onClose, onSave }: { open: boolean; edit: boolean; onClose: () => void; onSave: () => void }) {
  return (
    <SkModal
      open={open}
      title={edit ? "编辑费用类型" : "新建费用类型"}
      width={560}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>取 消</SkButton><SkButton variant="primary" onClick={onSave}>保 存</SkButton></>}
    >
      <CostSection title="基本信息">
        <div className="cost-modal-form">
          <OfficeField label="费用类型名称" required><SkInput placeholder="请输入费用类型名称" defaultValue={edit ? "物料价款" : undefined} /></OfficeField>
          <OfficeField label="费用分类" required><SkSelect defaultValue={edit ? "物料采购类" : undefined} placeholder="请选择" options={["物料采购类", "服务采购类", "保证金类"]} /></OfficeField>
          <OfficeField label="排序"><SkInput defaultValue="0" /></OfficeField>
          <OfficeField label="状态"><SkSwitch defaultChecked /></OfficeField>
        </div>
      </CostSection>
    </SkModal>
  );
}

/* ------------------------------------------------------------------ 预算科目 */

const SUBJECT_FIELDS: CostField[] = [
  { label: "科目编码", kind: "input", placeholder: "请输入科目编码" },
  { label: "科目名称", kind: "input", placeholder: "请输入科目名称" },
  { label: "科目类型", kind: "select", placeholder: "请选择科目类型" },
  { label: "科目状态", kind: "select", placeholder: "请选择科目状态" },
];

export function BudgetSubjectPage() {
  const [open, setOpen] = useState(false);
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <CostFilterCard fields={SUBJECT_FIELDS} cols={4} collapsible />
      <FinTableCard
        title="科目列表"
        buttons={<><SkButton onClick={() => show("刷新成功")}>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>+ 科目</SkButton><FinMore items={["导出表格"]} /></>}
        columns={["科目编码", "科目名称", "科目类型", "科目状态", "备注", "操作"]}
        rows={[]}
      />
      <SkModal
        open={open}
        title="新增科目"
        width={520}
        onClose={() => setOpen(false)}
        footer={<><SkButton onClick={() => setOpen(false)}>取 消</SkButton><SkButton variant="primary" onClick={() => { setOpen(false); show("保存成功"); }}>确 定</SkButton></>}
      >
        <div className="cost-modal-form">
          <OfficeField label="科目编码" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="科目名称" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="科目类型"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="上级科目"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="状态"><SkSwitch defaultChecked /></OfficeField>
          <OfficeField label="备注"><textarea className="sk-input cost-textarea" placeholder="请输入" /></OfficeField>
        </div>
      </SkModal>
      {node}
    </CostPage>
  );
}

/* ------------------------------------------------------------------ 预算方案 */

const PLAN_FIELDS: CostField[] = [
  { label: "方案标题", kind: "input", placeholder: "请输入方案标题" },
  { label: "编制周期", kind: "select", placeholder: "请选择编制周期" },
  { label: "预算期间", kind: "range" },
  { label: "预算状态", kind: "select", placeholder: "请选择预算状态" },
  { label: "所属公司", kind: "select", placeholder: "请选择所属公司" },
  { label: "所属项目", kind: "select", placeholder: "请选择所属项目" },
];

export function BudgetPlanPage() {
  const [open, setOpen] = useState(false);
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <CostFilterCard fields={PLAN_FIELDS} cols={4} collapsible />
      <FinTableCard
        title="预算方案"
        buttons={<><SkButton onClick={() => show("刷新成功")}>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>+ 预算方案</SkButton><FinMore items={["导出表格"]} /></>}
        columns={["方案标题", "预算期间", "预算币种", "所属公司", "所属项目", "预算总额", "已使用", "已冻结", "当前剩余", "编制周期", "预算结转", "负责人员", "状态", "操作"]}
        rows={[]}
      />
      <BudgetPlanModal open={open} onClose={() => setOpen(false)} onSave={() => { setOpen(false); show("保存成功"); }} />
      {node}
    </CostPage>
  );
}

function BudgetPlanModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: () => void }) {
  const [control, setControl] = useState(0);
  const [warning, setWarning] = useState(0);
  return (
    <SkModal
      open={open}
      title="新增预算方案"
      width={820}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>取 消</SkButton><SkButton variant="primary" onClick={onSave}>确 认</SkButton></>}
    >
      <div className="cost-form-grid is-two cost-plan-form">
        <OfficeField label="所属公司"><SkSelect placeholder="请选择" /></OfficeField>
        <OfficeField label="所属项目"><SkSelect placeholder="请选择" /></OfficeField>
        <OfficeField label="方案名称" required><SkInput placeholder="请输入" /></OfficeField>
        <OfficeField label="预算状态"><SkSwitch defaultChecked /><span className="cost-switch-label">启用</span></OfficeField>
        <OfficeField label="预算周期" required>
          <div className="cost-range"><SkInput type="date" placeholder="开始日期" /><span className="cost-range-arrow">→</span><SkInput type="date" placeholder="结束日期" /></div>
          <span className="cost-field-hint">提交后无法修改</span>
        </OfficeField>
        <OfficeField label="编制周期" required>
          <SkSelect defaultValue="月度" options={["月度", "季度", "年度"]} />
          <span className="cost-field-hint">提交后无法修改</span>
        </OfficeField>
        <OfficeField label="预算结转" required><SkSelect defaultValue="不结转" options={["不结转", "结转"]} /></OfficeField>
        <OfficeField label="预算币种" required><SkSelect placeholder="请选择" /></OfficeField>
        <OfficeField label="控制力度" className="cost-span-all">
          <div className="cost-control-block">
            <div><SkRadio label="强控：当前预算占用超过" checked={control === 0} onChange={() => setControl(0)} /> <SkInput className="cost-mini-input" /> <span>预算总额 % 后，不允许提交</span></div>
            <div><SkRadio label="弱控：当前预算占用超过" checked={control === 1} onChange={() => setControl(1)} /> <SkInput className="cost-mini-input" /> <span>预算总额 % 后，提单时弹框提示</span></div>
          </div>
        </OfficeField>
        <OfficeField label="预算预警" className="cost-span-all">
          <div className="cost-control-block">
            <div><SkRadio label="预警：当前预算占用超过" checked={warning === 0} onChange={() => setWarning(0)} /> <SkInput className="cost-mini-input" /> <span>预算总额 的 % 后，提示负责人员</span></div>
            <div><SkRadio label="不预警" checked={warning === 1} onChange={() => setWarning(1)} /></div>
          </div>
        </OfficeField>
        <OfficeField label="负责人员"><SkSelect placeholder="请选择" /></OfficeField>
        <OfficeField label="预算额度是否对他人可见"><SkSelect defaultValue="不可见" options={["不可见", "可见"]} /></OfficeField>
      </div>
      <p className="cost-modal-note">*方案保存后可在列表操作列设置预算编制</p>
    </SkModal>
  );
}

/* ------------------------------------------------------------------ 预算报表 */

const REPORT_FIELDS: CostField[] = [
  { label: "预算方案", kind: "input", placeholder: "请输入预算方案" },
  { label: "预算科目", kind: "select", placeholder: "请选择预算科目" },
  { label: "预算期间", kind: "range" },
  { label: "所属公司", kind: "select", placeholder: "请选择所属公司" },
  { label: "所属项目", kind: "select", placeholder: "请选择所属项目" },
  { label: "预算币种", kind: "select", placeholder: "请选择预算币种" },
];

export function BudgetReportPage() {
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <CostFilterCard fields={REPORT_FIELDS} cols={4} collapsible />
      <FinTableCard
        title="预算报表"
        buttons={<><SkButton onClick={() => show("刷新成功")}>刷新</SkButton><FinMore items={["导出表格"]} /></>}
        columns={["预算方案", "预算期间", "预算币种", "编制周期", "期数", "所属公司", "所属项目", "预算科目", "预算总额", "已使用", "已冻结", "当前剩余", "操作"]}
        rows={[]}
      />
      {node}
    </CostPage>
  );
}

/* ------------------------------------------------------------------ 合同条款类型 */

const CLAUSE_COLUMNS = ["条款类型名称", "条款属性", "保证金条款", "周期条款", "一次性条款", "递增条款", "优惠条款", "费用类型", "保证金类型", "操作"];

export function ClauseTypesPage() {
  const [tab, setTab] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const { show, node } = useSkMessage();
  const serviceRows = [[
    "服务条款", "采购条款",
    statusDot("开启"), statusDot("开启"), statusDot("关闭", false), statusDot("开启"), statusDot("开启"),
    "服务费用", "服务保证金",
    <button key="d" type="button" className="cost-delete-link" onClick={() => show("已删除")}>删除</button>,
  ]];
  const purchaseRows = [[
    "采购条款", "采购条款",
    statusDot("关闭", false), statusDot("关闭", false), statusDot("开启"), statusDot("关闭", false), statusDot("关闭", false),
    "物料价款", "--",
    <button key="d" type="button" className="cost-delete-link" onClick={() => show("已删除")}>删除</button>,
  ]];
  return (
    <CostPage>
      <div className="op-card is-plain cost-clause-filter">
        <div className="cost-clause-search">
          <OfficeField label="条款类型名称"><SkInput placeholder="请输入" /></OfficeField>
          <div className="op-actions">
            <SkButton>重置</SkButton>
            <SkButton variant="primary">搜索</SkButton>
          </div>
        </div>
      </div>
      <div className="op-card cost-clause-card">
        <SkTabs items={["服务条款", "采购条款"]} active={tab} onChange={setTab} />
        <div className="fin-table-head">
          <strong>合同条款类型</strong>
          <div className="op-actions"><SkButton variant="primary" onClick={() => setDrawer(true)}>+ 条款类型</SkButton></div>
        </div>
        <SkTable
          className="op-wide-table"
          columns={CLAUSE_COLUMNS.map((title) => ({ key: title, title }))}
          rows={tab === 0 ? serviceRows : purchaseRows}
        />
        <div className="cost-simple-footer">1 <span className="fin-page-box">1</span> 10 条/页</div>
      </div>
      <ClauseDrawer open={drawer} purchase={tab === 1} onClose={() => setDrawer(false)} onSave={() => { setDrawer(false); show("保存成功"); }} />
      {node}
    </CostPage>
  );
}

function ClauseDrawer({ open, purchase, onClose, onSave }: { open: boolean; purchase: boolean; onClose: () => void; onSave: () => void }) {
  const word = purchase ? "采购" : "服务";
  return (
    <SkDrawer
      open={open}
      title={`添加${word}条款类型`}
      width={640}
      onClose={onClose}
      footer={<><SkButton onClick={onClose}>关 闭</SkButton><SkButton variant="primary" onClick={onSave}>保 存</SkButton></>}
    >
      <div className="cost-modal-form">
        <OfficeField label="条款类型名称" required><SkInput placeholder="请输入" /></OfficeField>
        <OfficeField label="条款权限" required>
          <div className="cost-radio-row">
            <SkRadio label="采购条款" checked={purchase} />
            <SkRadio label="其他条款" checked={!purchase} />
          </div>
        </OfficeField>
        <OfficeField label="条款内容" required>
          <SkSelect defaultValue={purchase ? "一次性" : "周期性"} options={purchase ? ["一次性"] : ["周期性"]} />
          <div className="cost-check-row">
            {purchase ? (
              <SkCheckbox label="一次性条款" defaultChecked />
            ) : (
              <>
                <SkCheckbox label="周期条款" defaultChecked />
                <SkCheckbox label="保证金条款" defaultChecked />
                <SkCheckbox label="递增条款" defaultChecked />
                <SkCheckbox label="优惠条款" defaultChecked />
              </>
            )}
          </div>
        </OfficeField>
        <OfficeField label="费用类型"><SkSelect placeholder="请选择" /></OfficeField>
      </div>
    </SkDrawer>
  );
}

/* ------------------------------------------------------------------ 合同到期提醒 */

export function ExpireReminderPage() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const { show, node } = useSkMessage();
  const close = () => { setOpen(false); setStep(0); };
  return (
    <CostPage>
      <FinTableCard
        title="合同到期提醒规则"
        buttons={<SkButton variant="primary" onClick={() => setOpen(true)}>+ 提醒规则</SkButton>}
        columns={["名称", "关联项目", "操作"]}
        rows={[]}
      />
      <SkModal
        open={open}
        title="添加提醒规则"
        width={706}
        onClose={close}
        footer={step === 0
          ? <SkButton variant="primary" onClick={() => setStep(1)}>下一步</SkButton>
          : <><SkButton onClick={() => setStep(0)}>上一步</SkButton><SkButton variant="primary" onClick={() => { close(); show("保存成功"); }}>保 存</SkButton></>}
      >
        {step === 0 ? (
          <CostSection title="基本信息">
            <div className="cost-modal-form">
              <OfficeField label="规则名称" required><SkInput placeholder="请输入" /></OfficeField>
              <OfficeField label="关联项目" required>
                <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
                <div className="cost-project-tree">
                  <div className="cost-tree-row is-root">▾ 🏢 大连华安物业管理有限公司</div>
                  <div className="cost-tree-row is-child"><SkCheckbox label="智慧园区" /></div>
                  <div className="cost-tree-row is-child"><SkCheckbox label="测试项目" /></div>
                </div>
              </OfficeField>
            </div>
          </CostSection>
        ) : (
          <CostSection title="提醒规则">
            <div className="cost-rule-box">
              <strong>默认条件</strong>
              <OfficeField label="合同到期前提醒时间" required>
                <div className="cost-inline">
                  <SkInput defaultValue="90" />
                  <SkSelect defaultValue="自然日" options={["自然日", "工作日"]} />
                </div>
              </OfficeField>
            </div>
          </CostSection>
        )}
      </SkModal>
      {node}
    </CostPage>
  );
}

/* ------------------------------------------------------------------ 合同解除模板 */

export function TerminateTemplatePage() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const { show, node } = useSkMessage();
  return (
    <CostPage>
      <FinTableCard
        title="合同解除协议模版"
        buttons={<SkButton variant="primary" onClick={() => setOpen(true)}>+ 模板</SkButton>}
        columns={["模板名称", "已绑定项目", "操作"]}
        rows={[]}
      />
      <SkDrawer
        open={open}
        title="新建合同解除协议模版"
        width={760}
        onClose={() => setOpen(false)}
        footer={<><SkButton onClick={() => setOpen(false)}>关 闭</SkButton><SkButton variant="primary" onClick={() => { setOpen(false); show("保存成功"); }}>保 存</SkButton></>}
      >
        <div className="cost-drawer-tabs">
          {["上传合同打印模板", "模板关键词复制"].map((item, index) => (
            <button key={item} type="button" className={index === tab ? "is-active" : ""} onClick={() => setTab(index)}>{item}</button>
          ))}
        </div>
        {tab === 0 ? (
          <div className="cost-modal-form">
            <OfficeField label="合同解除协议模版名称" required><SkInput placeholder="请输入" /></OfficeField>
            <OfficeField label="上传模板" required>
              <div className="cost-upload">
                <span className="cost-upload-icon">🖼</span>
                <strong>拖拽文件至虚线框内或点击此区域上传文件</strong>
                <span>文档只支持docx格式</span>
              </div>
            </OfficeField>
            <OfficeField label="选择项目" required>
              <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
              <div className="cost-project-tree">
                <div className="cost-tree-row is-root">▾ 🏢 大连华安物业管理有限公司</div>
                <div className="cost-tree-row is-child"><SkCheckbox label="智慧园区" /></div>
                <div className="cost-tree-row is-child"><SkCheckbox label="测试项目" /></div>
              </div>
            </OfficeField>
          </div>
        ) : (
          <div className="cost-upload">
            <span className="cost-upload-icon">🖼</span>
            <strong>请上传合同解除协议模版</strong>
            <span>文档只支持docx格式</span>
          </div>
        )}
      </SkDrawer>
      {node}
    </CostPage>
  );
}

/* ------------------------------------------------------------------ 合同创建模板 */

const TEMPLATE_FIELDS: CostField[] = [
  { label: "模板名称", kind: "input", placeholder: "请输入" },
  { label: "应用公司", kind: "select" },
  { label: "合同类型", kind: "select" },
  { label: "状态", kind: "select" },
];

export function CreateTemplatePage() {
  const router = useRouter();
  return (
    <CostPage>
      <div className="op-card is-plain cost-template-filter">
        <div className="cost-template-filter-grid">
          {TEMPLATE_FIELDS.map((field) => (
            <OfficeField key={field.label} label={field.label}>
              {field.kind === "select" ? <SkSelect placeholder="请选择" /> : <SkInput placeholder={field.placeholder} />}
            </OfficeField>
          ))}
          <div className="op-actions">
            <SkButton>重置</SkButton>
            <SkButton variant="primary">搜索</SkButton>
          </div>
        </div>
      </div>
      <FinTableCard
        title="合同配置模板"
        buttons={<SkButton variant="primary" onClick={() => router.push("/orgs/cost/template-new")}>+ 新增模板</SkButton>}
        columns={["模板名称", "应用公司", "合同类型", "更新时间", "截止时间", "状态", "操作"]}
        rows={[]}
      />
    </CostPage>
  );
}

export function TemplateNewPage() {
  const [permanent, setPermanent] = useState(true);
  const router = useRouter();
  const { show, node } = useSkMessage();
  return (
    <CostPage className="cost-template-new-page">
      <div className="cost-form-title">新增模板</div>
      <div className="cost-template-layout">
        <div className="cost-template-main">
          <CostSection title="合同模板信息">
            <div className="cost-form-grid">
              <OfficeField label="合同类型" required><SkSelect defaultValue="服务合同" options={["服务合同", "采购合同"]} /></OfficeField>
              <OfficeField label="合同模板名称" required><SkInput placeholder="请输入合同模板名称" /></OfficeField>
              <OfficeField label="截止日期" required>
                <div className="cost-inline"><SkInput type="date" placeholder="请选择截止日期" /><SkCheckbox label="永久生效" checked={permanent} onChange={setPermanent} /></div>
              </OfficeField>
              <OfficeField label="合同有效期" required>
                <div className="cost-input-suffix"><SkInput placeholder="请输入合同有效期" /><SkSelect defaultValue="日" options={["日", "月", "年"]} className="cost-suffix-select" /></div>
              </OfficeField>
              <OfficeField label="合同标签"><SkSelect placeholder="请选择合同标签" /></OfficeField>
              <OfficeField label="计算精度"><SkSelect defaultValue="精确计算结果保留两位" options={["精确计算结果保留两位", "四舍五入保留两位"]} /></OfficeField>
              <OfficeField label="应收整数"><SkSelect defaultValue="否" options={["否", "是"]} /></OfficeField>
              <OfficeField label="单价保留小数"><div className="cost-input-suffix"><SkInput defaultValue="2" /><span>位</span></div></OfficeField>
            </div>
          </CostSection>
          <CostSection title="合同编号" extra={<SkButton>编辑</SkButton>}>
            <div className="cost-number-rule">
              <SkSelect defaultValue="年月(例 202212)" options={["年月(例 202212)", "年月日"]} />
              <SkSelect defaultValue="创建合同日" options={["创建合同日"]} />
              <SkSelect defaultValue="固定文本" options={["固定文本"]} />
              <SkSelect defaultValue="当月合同顺序计数" options={["当月合同顺序计数"]} />
              <SkSelect defaultValue="3位" options={["3位", "4位"]} />
              <SkInput defaultValue="0" />
            </div>
            <div className="cost-number-preview">预览：<strong>202611固定文本001</strong></div>
          </CostSection>
          <CostSection title="合同条款" extra={<SkButton variant="primary">+ 条款</SkButton>}>
            <div className="cost-template-terms">
              <button type="button" className="is-active">服务条款</button>
            </div>
          </CostSection>
        </div>
        <aside className="op-card cost-template-side">
          <div className="cost-section-head"><strong><i className="cost-section-bar" />模板适用范围</strong></div>
          <div className="cost-project-tree">
            <div className="cost-tree-row is-root"><SkCheckbox label="🏢 大连华安物业管理有限公司" /></div>
          </div>
        </aside>
      </div>
      <div className="cost-form-footer">
        <SkButton onClick={() => router.push("/orgs/cost/create-template")}>取 消</SkButton>
        <SkButton variant="primary" onClick={() => show("提交成功")}>提 交</SkButton>
      </div>
      {node}
    </CostPage>
  );
}

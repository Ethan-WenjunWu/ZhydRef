"use client";

import { useState } from "react";

import { SkButton, SkInput, SkSelect, SkTable } from "../../app/SettingsUI";
import { OfficeField } from "../../office/common";
import { CostPage, CostSection } from "../common";

const STEPS = ["基本信息", "费用条款", "合同文本"];

function Field({
  label,
  required = false,
  children,
  span,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  span?: boolean;
}) {
  return (
    <OfficeField label={label} required={required} className={span ? "cost-span-all" : ""}>
      {children}
    </OfficeField>
  );
}

function SuffixInput({ suffix, ...props }: { suffix: string; placeholder?: string; defaultValue?: string }) {
  return (
    <div className="cost-input-suffix">
      <SkInput {...props} />
      <span>{suffix}</span>
    </div>
  );
}

function BasicStep({ purchase }: { purchase: boolean }) {
  return (
    <>
      <CostSection title="基本信息">
        <div className="cost-form-grid">
          <Field label="所属公司" required>
            <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
          </Field>
          <Field label="所属公司收支账户">
            <SkSelect placeholder="选择所属公司收支账户" />
          </Field>
          <Field label="所属项目" required><SkSelect placeholder="请选择" /></Field>
          <Field label="模板选择" required><SkSelect placeholder="请选择" /></Field>
          <Field label="合同编号" required><SkInput placeholder="请输入" /></Field>
          <Field label="经办人" required><SkInput defaultValue="王" /></Field>
          <Field label="签约时间" required><SkInput type="date" defaultValue="2026-11-29" /></Field>
          {!purchase ? (
            <>
              <Field label="合同开始日期" required><SkInput type="date" defaultValue="2026-11-29" /></Field>
              <Field label="合同结束日期" required><SkInput type="date" defaultValue="2027-11-28" /></Field>
            </>
          ) : null}
          <Field label="单价保留小数" required><SuffixInput suffix="位" defaultValue="2" /></Field>
          <Field label="计算精度" required><SkSelect defaultValue="精确计算结果保留两位" options={["精确计算结果保留两位", "四舍五入保留两位"]} /></Field>
          <Field label="合同内容" required span><textarea className="sk-input cost-textarea cost-textarea-lg" placeholder="请输入" /></Field>
        </div>
      </CostSection>

      {purchase ? (
        <CostSection title="采购类型">
          <div className="cost-form-grid">
            <Field label="采购类型"><SkSelect defaultValue="普通采购" options={["普通采购", "框架采购"]} /></Field>
          </div>
          <div className="cost-section-subhead">
            <strong>采购内容</strong>
            <div className="op-actions">
              <SkButton>从采购订单创建</SkButton>
              <SkButton>+ 新增</SkButton>
            </div>
          </div>
          <SkTable
            className="op-wide-table cost-content-table"
            columns={["物品名称", "物品型号", "物品数量", "物品单价", "操作"].map((title) => ({ key: title, title }))}
            rows={[]}
          />
        </CostSection>
      ) : null}

      <CostSection title="乙方信息">
        <div className="cost-form-grid">
          <Field label="乙方" required><SkSelect placeholder="可直接录入名称搜索" /></Field>
          <Field label="行业"><SkSelect placeholder="请选择" /></Field>
          <Field label="法人"><SkInput placeholder="请输入" /></Field>
          <Field label="签订人"><SkInput placeholder="请输入" /></Field>
        </div>
      </CostSection>

      <CostSection title="合同标签">
        <div className="cost-empty-note">您还没有添加合同标签哦~</div>
      </CostSection>

      <CostSection
        title="拓展字段"
        extra={<SkButton>字段管理</SkButton>}
      >
        <div className="cost-empty-note">您还没有添加拓展字段哦~</div>
      </CostSection>
    </>
  );
}

function TermsStep({ purchase }: { purchase: boolean }) {
  const word = purchase ? "采购" : "服务";
  return (
    <>
      <div className="cost-terms-tabs">
        <button type="button" className="is-active">{word}条款</button>
        <div className="op-actions"><SkButton variant="primary">+ 条款</SkButton></div>
      </div>
      <div className="cost-terms-grid">
        <CostSection title={`${word}保证金`}>
          <div className="cost-form-grid is-two">
            <Field label="保证金类型" required><SkSelect defaultValue={`${word}保证金`} options={[`${word}保证金`]} /></Field>
            <Field label="保证金金额" required><div className="cost-input-suffix"><SkInput placeholder="请输入" /><SkSelect defaultValue="元" options={["元"]} className="cost-suffix-select cost-suffix-select-flush" /></div></Field>
          </div>
        </CostSection>
        <CostSection title={`${word}费用含税`}>
          <div className="cost-form-grid is-two">
            <Field label="含税规则" required><SkSelect defaultValue="单价不含税" options={["单价不含税", "单价含税"]} /></Field>
            <Field label="税率" required><SuffixInput suffix="%" placeholder="请输入" /></Field>
          </div>
        </CostSection>
      </div>

      <CostSection
        title={`${word}费用`}
        extra={<span className="cost-collapse-dot">−</span>}
      >
        <div className="cost-form-grid">
          <Field label="起始时间" required>
            <div className="cost-range"><SkInput type="date" defaultValue="2026-11-28" /><span className="cost-range-arrow">→</span><SkInput type="date" defaultValue="2027-11-27" /></div>
          </Field>
          <Field label="条款单价" required>
            <div className="cost-input-suffix"><SkInput placeholder="请输入" /><span>元/月</span></div>
          </Field>
          <Field label="付款时间" required>
            <div className="cost-pay-time">
              <SkSelect defaultValue="提前" options={["提前", "延后"]} />
              <SkInput placeholder="请输入" />
              <SkSelect defaultValue="自然日" options={["自然日", "工作日"]} />
            </div>
          </Field>
          <Field label="计费类型" required><SkSelect defaultValue="按实际天数计费" options={["按实际天数计费", "按月计费"]} /></Field>
          <Field label="天单价换算规则" required><SkSelect placeholder="请选择" /></Field>
          <Field label="年天数" required><SuffixInput suffix="天" defaultValue="365" /></Field>
          <Field label="付款周期（几月一付）" required><SuffixInput suffix="月" placeholder="请输入" /></Field>
          <Field label="租期划分方式" required><SkSelect defaultValue="按起始日划分" options={["按起始日划分", "按自然月划分"]} /></Field>
        </div>
      </CostSection>

      <CostSection title="备注条款">
        <textarea className="sk-input cost-textarea" placeholder="请输入备注内容" />
      </CostSection>

      <div className="cost-term-links">
        <button type="button">+ {word}条款</button>
        <button type="button">+ 递增条款</button>
        <button type="button">+ 优惠条款</button>
      </div>
      <button type="button" className="cost-bill-detail">+ 生成账单明细</button>
    </>
  );
}

function TextStep() {
  return (
    <CostSection
      title="附件信息"
      extra={<SkButton>+ 添加附件</SkButton>}
    >
      <SkTable
        className="op-wide-table"
        columns={["文件名", "操作人", "操作时间", "对业户开放", "操作"].map((title) => ({ key: title, title }))}
        rows={[]}
      />
    </CostSection>
  );
}

export function ContractWizardPage({ purchase = false }: { purchase?: boolean }) {
  const [step, setStep] = useState(0);
  return (
    <CostPage className="cost-wizard-page">
      <div className="cost-wizard-title">{purchase ? "创建采购合同" : "创建服务合同"}</div>
      <div className="op-card cost-wizard-card">
        <div className="cost-steps">
          {STEPS.map((label, index) => (
            <button
              key={label}
              type="button"
              className={`cost-step${index === step ? " is-active" : ""}${index < step ? " is-done" : ""}`}
              onClick={() => setStep(index)}
            >
              <span className="cost-step-index">{index < step ? "✓" : index + 1}</span>
              <span>{label}</span>
              {index < STEPS.length - 1 ? <i className="cost-step-line" /> : null}
            </button>
          ))}
        </div>
        <div className="cost-wizard-body">
          {step === 0 ? <BasicStep purchase={purchase} /> : null}
          {step === 1 ? <TermsStep purchase={purchase} /> : null}
          {step === 2 ? <TextStep /> : null}
        </div>
        <div className="cost-wizard-footer">
          {step > 0 ? <SkButton onClick={() => setStep((value) => value - 1)}>上一步</SkButton> : null}
          {step < STEPS.length - 1 ? (
            <SkButton variant="primary" onClick={() => setStep((value) => value + 1)}>下一步</SkButton>
          ) : (
            <>
              <SkButton>保 存</SkButton>
              <SkButton variant="primary">保存&发起审批</SkButton>
            </>
          )}
        </div>
      </div>
    </CostPage>
  );
}

"use client";

import { useState, type ReactNode } from "react";

import { SkButton, SkInput, SkSelect, SkSwitch, SkTable } from "../../app/SettingsUI";
import { OfficeField } from "../../office/common";
import { RentPage } from "../common";

const STEPS = ["基本信息", "费用条款", "合同文本"];

function Section({ title, extra, children }: { title: string; extra?: ReactNode; children: ReactNode }) {
  return (
    <section className="rent-wizard-section">
      <div className="rent-wizard-section-head">
        <strong>{title}</strong>
        {extra}
      </div>
      {children}
    </section>
  );
}

function SuffixInput({ suffix, defaultValue, placeholder }: { suffix: string; defaultValue?: string; placeholder?: string }) {
  return (
    <div className="rent-input-suffix">
      <SkInput defaultValue={defaultValue} placeholder={placeholder} />
      <span>{suffix}</span>
    </div>
  );
}

function RoomTree() {
  const [open, setOpen] = useState(true);
  return (
    <div className="rent-room-tree">
      <div className="rent-tree-line">▾ 大连华安物业管理有限公司</div>
      <button type="button" className="rent-tree-line is-child rent-tree-toggle" onClick={() => setOpen((v) => !v)}>
        {open ? "▾" : "▸"} 🏢 智慧园区
      </button>
      {open ? (
        <>
          <div className="rent-tree-line is-leaf">🏢 宿舍楼01</div>
          {["1", "2", "3", "4", "5"].map((room) => (
            <div key={room} className="rent-tree-line is-room">▢ {room}</div>
          ))}
        </>
      ) : null}
      <div className="rent-tree-line is-child">▸ 🏢 测试项目</div>
      <div className="rent-tree-line is-leaf">🏢 测试楼宇</div>
    </div>
  );
}

function BasicStep() {
  return (
    <div className="rent-wizard-split">
      <div className="rent-wizard-col">
        <Section title="基本信息">
          <div className="rent-form-grid">
            <OfficeField label="模板选择" required><SkSelect placeholder="请选择" /></OfficeField>
            <OfficeField label="合同编号" required><SkInput placeholder="请输入" /></OfficeField>
            <OfficeField label="经办人" required><SkInput defaultValue="王" /></OfficeField>
            <OfficeField label="签约时间" required><SkInput type="date" defaultValue="2026-11-29" /></OfficeField>
            <OfficeField label="合同开始日期" required><SkInput type="date" defaultValue="2026-11-29" /></OfficeField>
            <OfficeField label="合同结束日期" required><SkInput type="date" defaultValue="2027-11-28" /></OfficeField>
            <OfficeField label="单价保留小数" required><SuffixInput suffix="位" defaultValue="2" /></OfficeField>
            <OfficeField label="计算精度" required>
              <SkSelect defaultValue="精确计算结果保留两位" options={["精确计算结果保留两位", "四舍五入保留两位"]} />
            </OfficeField>
            <OfficeField label="计算顺序" required>
              <SkSelect defaultValue="单价x面积x时间" options={["单价x面积x时间", "单价x时间x面积"]} />
            </OfficeField>
            <OfficeField label="应收整数（四舍五入）" required><SkSelect defaultValue="否" options={["是", "否"]} /></OfficeField>
            <OfficeField label="所属公司" required>
              <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
            </OfficeField>
            <OfficeField label="所属公司收支账户"><SkSelect placeholder="选择所属公司收支账户" /></OfficeField>
          </div>
        </Section>

        <Section title="乙方信息">
          <div className="rent-form-grid">
            <OfficeField label="乙方（业户）" required><SkSelect placeholder="可直接录入名称搜索" /></OfficeField>
            <OfficeField label="行业"><SkSelect placeholder="请选择" /></OfficeField>
            <OfficeField label="法人"><SkInput placeholder="请输入" /></OfficeField>
            <OfficeField label="签订人"><SkInput placeholder="请输入" /></OfficeField>
            <OfficeField label="违约金起算天数"><SuffixInput suffix="天" placeholder="请输入" /></OfficeField>
            <OfficeField label="违约金比例"><SuffixInput suffix="%/天" placeholder="请输入" /></OfficeField>
            <OfficeField label="违约金上限"><SuffixInput suffix="%" placeholder="请输入" /></OfficeField>
          </div>
        </Section>

        <Section title="合同标签" extra={<SkButton>标签管理</SkButton>}>
          <div className="rent-empty-note">您还没有添加合同标签哦~</div>
        </Section>

        <Section title="拓展字段" extra={<SkButton>字段管理</SkButton>}>
          <div className="rent-empty-note">您还没有添加拓展字段哦~</div>
        </Section>
      </div>

      <section className="rent-wizard-section rent-room-pick">
        <div className="rent-wizard-section-head"><strong>请勾选房源</strong></div>
        <div className="rent-room-tip">ⓘ 请先选择合同模板再选择房源</div>
        <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
        <div className="rent-room-search">
          <SkSelect defaultValue="房源名称" options={["房源名称", "房号"]} />
          <SkInput placeholder="请输入房源名称搜索" />
          <SkButton variant="primary">⌕</SkButton>
        </div>
        <RoomTree />
        <div className="rent-room-hint">请先选择房源</div>
      </section>
    </div>
  );
}

function TermsStep() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <div className="rent-terms-tabs">
        {["租赁条款", "物业条款"].map((item, index) => (
          <button
            key={item}
            type="button"
            className={`rent-inner-tab${index === tab ? " is-active" : ""}`}
            onClick={() => setTab(index)}
          >
            {item}
          </button>
        ))}
        <div className="rent-terms-actions"><SkButton variant="primary">+ 条款</SkButton></div>
      </div>

      <div className="rent-terms-grid">
        <Section title="保证金条款">
          <div className="rent-form-grid is-two">
            <OfficeField label="保证金类型" required>
              <SkSelect defaultValue="租金保证金" options={["租金保证金", "物业保证金"]} />
            </OfficeField>
            <OfficeField label="保证金金额" required><SuffixInput suffix="元" placeholder="请输入" /></OfficeField>
          </div>
        </Section>
        <Section title="租金含税">
          <div className="rent-form-grid is-two">
            <OfficeField label="含税规则" required>
              <SkSelect defaultValue="单价不含税" options={["单价不含税", "单价含税"]} />
            </OfficeField>
            <OfficeField label="税率" required><SuffixInput suffix="%" placeholder="请输入" /></OfficeField>
          </div>
        </Section>
      </div>

      <Section title="租金">
        <div className="rent-form-grid">
          <OfficeField label="单价" required><SuffixInput suffix="元/㎡·天" placeholder="请输入" /></OfficeField>
          <OfficeField label="付款时间" required>
            <div className="rent-pay-time">
              <SkSelect defaultValue="提前" options={["提前", "延后"]} />
              <SkInput placeholder="请输入" />
              <SkSelect defaultValue="自然日" options={["自然日", "工作日"]} />
            </div>
          </OfficeField>
          <OfficeField label="计费类型" required><SkSelect defaultValue="按实际天数计费" options={["按实际天数计费", "按月计费"]} /></OfficeField>
          <OfficeField label="年天数" required><SuffixInput suffix="天" defaultValue="365" /></OfficeField>
          <OfficeField label="付款周期（几月一付）" required><SuffixInput suffix="月" placeholder="请输入" /></OfficeField>
          <OfficeField label="租期划分方式" required>
            <SkSelect defaultValue="按起始日划分" options={["按起始日划分", "按自然月划分"]} />
          </OfficeField>
        </div>
      </Section>

      <div className="rent-term-links">
        <button type="button">+ 保证金条款</button>
        <button type="button">+ 优惠条款</button>
        <button type="button">+ 递增条款</button>
        <button type="button">+ 特殊优惠条款</button>
        <button type="button">+ 标签</button>
      </div>

      <Section title="备注条款">
        <textarea className="rent-textarea" placeholder="请输入备注内容" />
      </Section>
      <button type="button" className="rent-bill-detail">+ 生成账单明细</button>
    </>
  );
}

function TextStep() {
  return (
    <>
      <Section title="合同文本">
        <textarea className="rent-textarea rent-textarea-lg" placeholder="请输入合同文本内容" />
      </Section>
      <Section title="附件信息" extra={<SkButton>+ 添加附件</SkButton>}>
        <SkTable
          columns={[
            { key: "name", title: "文件名" },
            { key: "user", title: "操作人" },
            { key: "time", title: "操作时间" },
            { key: "open", title: "对业户开放" },
            { key: "action", title: "操作" },
          ]}
          rows={[]}
        />
      </Section>
    </>
  );
}

export function ContractWizardPage({ intent = false }: { intent?: boolean }) {
  const [step, setStep] = useState(0);
  return (
    <RentPage className="rent-wizard-page">
      <div className="rent-wizard-title">{intent ? "创建意向合同" : "创建租赁合同"}</div>
      <div className="rent-wizard-card">
        <div className="rent-steps">
          {STEPS.map((label, index) => (
            <button
              key={label}
              type="button"
              className={`rent-step${index === step ? " is-active" : ""}${index < step ? " is-done" : ""}`}
              onClick={() => setStep(index)}
            >
              <span className="rent-step-index">{index < step ? "✓" : index + 1}</span>
              <span>{label}</span>
              {index < STEPS.length - 1 ? <i className="rent-step-line" /> : null}
            </button>
          ))}
        </div>
        <div className="rent-wizard-body">
          {step === 0 ? <BasicStep /> : null}
          {step === 1 ? <TermsStep /> : null}
          {step === 2 ? <TextStep /> : null}
        </div>
        <div className="rent-wizard-footer">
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
    </RentPage>
  );
}

/* ------------------------------------------------------------------ */
/* 新增模板                                                            */
/* ------------------------------------------------------------------ */

export function TemplateNewPage() {
  const [tab, setTab] = useState(0);
  return (
    <RentPage className="rent-wizard-page">
      <div className="rent-wizard-title">新增模板</div>
      <div className="rent-wizard-card">
        <div className="rent-wizard-body">
          <Section title="合同模板信息">
            <div className="rent-form-grid">
              <OfficeField label="合同类型"><SkSelect defaultValue="租赁合同" options={["租赁合同"]} disabled /></OfficeField>
              <OfficeField label="合同模板名称" required><SkInput placeholder="请输入" /></OfficeField>
              <OfficeField label="截止日期"><div className="rent-inline-switch"><SkSwitch defaultChecked /><span>永久生效</span></div></OfficeField>
              <OfficeField label="合同有效期"><SuffixInput suffix="日" placeholder="请输入" /></OfficeField>
              <OfficeField label="合同标签"><SkSelect placeholder="请选择合同标签" /></OfficeField>
              <OfficeField label="计算精度"><SkSelect defaultValue="精确计算结果保留两位" options={["精确计算结果保留两位", "四舍五入保留两位"]} /></OfficeField>
              <OfficeField label="计算顺序"><SkSelect defaultValue="单价x面积x时间" options={["单价x面积x时间"]} /></OfficeField>
              <OfficeField label="应收整数"><SkSelect defaultValue="否" options={["是", "否"]} /></OfficeField>
              <OfficeField label="单价保留小数"><SuffixInput suffix="位" defaultValue="2" /></OfficeField>
              <OfficeField label="打印模板"><SkSelect placeholder="合同打印模板" /></OfficeField>
              <OfficeField label="自动续租"><SkSelect defaultValue="不支持" options={["不支持", "支持"]} /></OfficeField>
            </div>
            <div className="rent-form-subhead"><strong>合同编号</strong><SkButton>编 辑</SkButton></div>
            <div className="rent-form-grid">
              <OfficeField label="年月(例 202212)"><SkInput placeholder="请输入" /></OfficeField>
              <OfficeField label="创建合同日"><SkInput placeholder="请输入" /></OfficeField>
              <OfficeField label="当月合同顺序计数"><SkInput placeholder="请输入" /></OfficeField>
            </div>
            <div className="rent-preview-line">预览：202611固定文本001</div>
            <div className="rent-form-subhead"><strong>违约金条款</strong></div>
            <div className="rent-form-grid">
              <OfficeField label="起算天数"><SuffixInput suffix="天" placeholder="请输入" /></OfficeField>
              <OfficeField label="违约金比例"><SuffixInput suffix="%/天" placeholder="请输入" /></OfficeField>
              <OfficeField label="违约金上限"><SuffixInput suffix="%" placeholder="请输入" /></OfficeField>
            </div>
          </Section>

          <Section title="模板适用范围">
            <div className="rent-room-search">
              <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
              <SkInput placeholder="房源名称" />
            </div>
            <div className="rent-room-tree">
              <div className="rent-tree-line">▾ 大连华安物业管理有限公司</div>
              <div className="rent-tree-line is-child">▸ 🏢 智慧园区</div>
              <div className="rent-tree-line is-child">▸ 🏢 测试项目</div>
            </div>
          </Section>

          <Section title="合同条款">
            <div className="rent-inner-tabs rent-terms-inline">
              {["租赁条款", "物业条款"].map((item, index) => (
                <button
                  key={item}
                  type="button"
                  className={`rent-inner-tab${index === tab ? " is-active" : ""}`}
                  onClick={() => setTab(index)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="rent-form-subhead"><strong>保证金条款</strong></div>
            <div className="rent-form-grid is-two">
              <OfficeField label="保证金类型"><SkSelect defaultValue="租金保证金" options={["租金保证金", "物业保证金"]} /></OfficeField>
              <OfficeField label="保证金金额"><SuffixInput suffix="元" placeholder="请输入" /></OfficeField>
            </div>
            <div className="rent-form-subhead"><strong>租金含税</strong></div>
            <div className="rent-form-grid is-two">
              <OfficeField label="含税规则"><SkSelect defaultValue="单价不含税" options={["单价不含税", "单价含税"]} /></OfficeField>
              <OfficeField label="税率"><SuffixInput suffix="%" placeholder="请输入" /></OfficeField>
            </div>
            <div className="rent-form-subhead"><strong>租金</strong></div>
            <div className="rent-form-grid">
              <OfficeField label="单价"><SuffixInput suffix="元/㎡·天" placeholder="请输入" /></OfficeField>
              <OfficeField label="付款时间">
                <div className="rent-pay-time">
                  <SkSelect defaultValue="提前" options={["提前", "延后"]} />
                  <SkInput placeholder="请输入" />
                  <SkSelect defaultValue="自然日" options={["自然日", "工作日"]} />
                </div>
              </OfficeField>
              <OfficeField label="计费类型"><SkSelect defaultValue="按实际天数计费" options={["按实际天数计费", "按月计费"]} /></OfficeField>
              <OfficeField label="年天数"><SuffixInput suffix="天" defaultValue="365" /></OfficeField>
              <OfficeField label="付款周期（几月一付）"><SuffixInput suffix="月" placeholder="请输入" /></OfficeField>
              <OfficeField label="租期划分方式"><SkSelect defaultValue="按起始日划分" options={["按起始日划分", "按自然月划分"]} /></OfficeField>
            </div>
            <div className="rent-term-links">
              <button type="button">+ 优惠条款</button>
              <button type="button">+ 递增条款</button>
              <button type="button">+ 特殊优惠条款</button>
              <button type="button">+ 标签</button>
            </div>
          </Section>

          <Section title="合同附件" extra={<SkButton>+ 添加文件夹目录</SkButton>}>
            <SkTable
              columns={[{ key: "name", title: "文件夹名称" }, { key: "action", title: "操作" }]}
              rows={[]}
            />
          </Section>
        </div>
        <div className="rent-wizard-footer">
          <SkButton>取 消</SkButton>
          <SkButton variant="primary">提 交</SkButton>
        </div>
      </div>
    </RentPage>
  );
}

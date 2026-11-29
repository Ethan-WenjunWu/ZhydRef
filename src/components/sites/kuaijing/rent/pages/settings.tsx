"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

import {
  SkButton,
  SkCheckbox,
  SkDrawer,
  SkInput,
  SkModal,
  SkSelect,
  SkSwitch,
  SkTable,
} from "../../app/SettingsUI";
import { OfficeField } from "../../office/common";
import { RentPage } from "../common";

function HeroCard({
  title,
  actions,
  tabs,
  activeTab,
  onTab,
  innerTabs,
  activeInner,
  onInner,
  children,
}: {
  title?: ReactNode;
  actions?: ReactNode;
  tabs?: string[];
  activeTab?: number;
  onTab?: (index: number) => void;
  innerTabs?: string[];
  activeInner?: number;
  onInner?: (index: number) => void;
  children: ReactNode;
}) {
  return (
    <div className="rent-hero-card">
      {tabs ? (
        <div className="rent-hero-tabs">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={`rent-hero-tab${index === (activeTab ?? 0) ? " is-active" : ""}`}
              onClick={() => onTab?.(index)}
            >
              {tab}
            </button>
          ))}
        </div>
      ) : null}
      {title || actions ? (
        <div className="rent-hero-head">
          <strong>{title}</strong>
          <div className="rent-hero-actions">{actions}</div>
        </div>
      ) : null}
      {innerTabs ? (
        <div className="rent-inner-tabs">
          {innerTabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={`rent-inner-tab${index === (activeInner ?? 0) ? " is-active" : ""}`}
              onClick={() => onInner?.(index)}
            >
              {tab}
            </button>
          ))}
        </div>
      ) : null}
      <div className="rent-hero-body is-flush">{children}</div>
    </div>
  );
}

function DotStatus({ text = "开启" }: { text?: string }) {
  return (
    <span className="rent-dot-status">
      <i />
      {text}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 电子合同配置                                                        */
/* ------------------------------------------------------------------ */

export function EcontractPage() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit" | "copy">("add");
  const openModal = (next: "add" | "edit" | "copy") => {
    setMode(next);
    setOpen(true);
  };
  const title = mode === "edit" ? "编辑电子合同章" : "新增电子合同章";
  return (
    <RentPage>
      <HeroCard
        title="电子合同配置"
        actions={
          <SkButton variant="primary" onClick={() => openModal("add")}>
            + 添加公司电子章
          </SkButton>
        }
      >
        <SkTable
          columns={[
            { key: "company", title: "公司名称" },
            { key: "sign", title: "签约方式" },
            { key: "send", title: "发送方式" },
            { key: "action", title: "操作" },
          ]}
          rows={[
            [
              "大连华安物业管理有限公司",
              "--",
              "--",
              <span key="ops" className="rent-inline-ops">
                <button type="button" className="rent-link" onClick={() => openModal("edit")}>编辑</button>
                <button type="button" className="rent-link" onClick={() => openModal("copy")}>复制</button>
              </span>,
            ],
          ]}
        />
      </HeroCard>

      <SkModal
        open={open}
        title={title}
        width={680}
        onClose={() => setOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={() => setOpen(false)}>保 存</SkButton>
          </>
        }
      >
        <div className="rent-field-grid">
          <OfficeField label="签约方式">
            <SkSelect defaultValue="E签宝签约" options={["E签宝签约", "普通签约", "法大大签约", "契约锁签约"]} />
          </OfficeField>
        </div>
        <div className="rent-form-section">对接参数</div>
        <div className="rent-field-grid is-two">
          <OfficeField label="选择公司">
            <SkSelect defaultValue="大连华安物业管理有限公司" options={["大连华安物业管理有限公司"]} />
          </OfficeField>
          <OfficeField label="应用ID"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="应用secret"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="rsa公钥"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="专属云项目ID"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="盖章方式"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="甲方骑缝章的Y坐标"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="乙方骑缝章的Y坐标"><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="发送方式"><SkSelect placeholder="请选择" /></OfficeField>
        </div>
        <div className="rent-form-section">自动签章</div>
        <div className="rent-field-grid is-two">
          <OfficeField label="自动签章"><SkSwitch defaultChecked /></OfficeField>
          <OfficeField label="印章id"><SkInput placeholder="请输入" /></OfficeField>
        </div>
        <div className="rent-form-section">业务参数</div>
        <div className="rent-switch-rows">
          <div className="rent-switch-row"><span>合同审批通过后自动发送给租客签约</span><SkSwitch /></div>
          <div className="rent-switch-row"><span>新增合同需电子签约后生成账单</span><SkSwitch defaultChecked /></div>
          <div className="rent-switch-row"><span>合同续租需电子签约后生成账单</span><SkSwitch defaultChecked /></div>
        </div>
      </SkModal>
    </RentPage>
  );
}

/* ------------------------------------------------------------------ */
/* 合同条款类型                                                        */
/* ------------------------------------------------------------------ */

export function ClauseTypesPage() {
  const [open, setOpen] = useState(false);
  const [perm, setPerm] = useState<Record<string, boolean>>({ 租赁条款: true, 物业条款: false, 其他条款: false });
  const [content, setContent] = useState<Record<string, boolean>>({
    保证金条款: true,
    租期条款: true,
    递增条款: true,
    优惠条款: true,
  });
  const toggle = (setter: typeof setPerm, key: string) =>
    setter((current) => ({ ...current, [key]: !current[key] }));
  return (
    <RentPage>
      <HeroCard
        title="合同条款类型"
        actions={
          <SkButton variant="primary" onClick={() => setOpen(true)}>
            + 条款类型
          </SkButton>
        }
      >
        <SkTable
          columns={[
            { key: "name", title: "条款类型名称" },
            { key: "attr", title: "条款属性" },
            { key: "deposit", title: "保证金条款" },
            { key: "term", title: "租期条款" },
            { key: "increase", title: "递增条款" },
            { key: "discount", title: "优惠条款" },
            { key: "fee", title: "费用类型" },
            { key: "depositType", title: "保证金类型" },
            { key: "action", title: "操作" },
          ]}
          rows={[
            ["租赁条款", "租赁条款", <DotStatus key="a" />, <DotStatus key="b" />, <DotStatus key="c" />, <DotStatus key="d" />, "租金", "租金保证金", <button key="e" type="button" className="rent-link is-danger">删除</button>],
            ["物业条款", "物业条款", <DotStatus key="a" />, <DotStatus key="b" />, <DotStatus key="c" />, <DotStatus key="d" />, "物业费", "物业保证金", <button key="e" type="button" className="rent-link is-danger">删除</button>],
          ]}
        />
        <div className="rent-pager">
          <span className="is-page">1</span>
          <span>10 条/页</span>
        </div>
      </HeroCard>

      <SkDrawer
        open={open}
        title="添加条款类型"
        width={520}
        onClose={() => setOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setOpen(false)}>关 闭</SkButton>
            <SkButton variant="primary" onClick={() => setOpen(false)}>保 存</SkButton>
          </>
        }
      >
        <div className="rent-drawer-fields">
          <OfficeField label="条款类型名称" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="条款权限">
            <div className="rent-check-row">
              {["租赁条款", "物业条款", "其他条款"].map((item) => (
                <SkCheckbox key={item} label={item} checked={perm[item]} onChange={() => toggle(setPerm, item)} />
              ))}
            </div>
          </OfficeField>
          <OfficeField label="条款内容">
            <div className="rent-check-row">
              {["保证金条款", "租期条款", "递增条款", "优惠条款"].map((item) => (
                <SkCheckbox key={item} label={item} checked={content[item]} onChange={() => toggle(setContent, item)} />
              ))}
            </div>
          </OfficeField>
          <OfficeField label="费用类型"><SkSelect placeholder="请选择" /></OfficeField>
        </div>
      </SkDrawer>
    </RentPage>
  );
}

/* ------------------------------------------------------------------ */
/* 合同到期提醒 / 分成合同提醒                                          */
/* ------------------------------------------------------------------ */

function ReminderPage({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [buildings, setBuildings] = useState<Record<string, boolean>>({ 宿舍楼01: false, 测试楼宇: false });
  const reset = () => {
    setOpen(false);
    setStep(0);
  };
  return (
    <RentPage>
      <HeroCard
        title={title}
        actions={
          <SkButton variant="primary" onClick={() => setOpen(true)}>+ 提醒规则</SkButton>
        }
      >
        <SkTable
          columns={[
            { key: "name", title: "名称" },
            { key: "building", title: "关联楼宇" },
            { key: "type", title: "合同类型" },
            { key: "action", title: "操作" },
          ]}
          rows={[]}
        />
      </HeroCard>

      <SkModal
        open={open}
        title="添加提醒规则"
        width={560}
        onClose={reset}
        footer={
          step === 0 ? (
            <SkButton variant="primary" onClick={() => setStep(1)}>下一步</SkButton>
          ) : (
            <>
              <SkButton onClick={() => setStep(0)}>上一步</SkButton>
              <SkButton variant="primary" onClick={reset}>保 存</SkButton>
            </>
          )
        }
      >
        {step === 0 ? (
          <div className="rent-drawer-fields">
            <div className="rent-form-section">基本信息</div>
            <OfficeField label="规则名称" required><SkInput placeholder="请输入" /></OfficeField>
            <OfficeField label="合同类型（合同类型保存后不可修改）">
              <SkSelect defaultValue="租赁合同" options={["租赁合同"]} disabled />
            </OfficeField>
            <OfficeField label="关联楼宇">
              <div className="rent-room-tree">
                <div className="rent-tree-line">▾ 大连华安物业管理有限公司</div>
                <div className="rent-tree-line is-child">
                  <SkCheckbox
                    label="宿舍楼01"
                    checked={buildings["宿舍楼01"]}
                    onChange={() => setBuildings((c) => ({ ...c, 宿舍楼01: !c["宿舍楼01"] }))}
                  />
                </div>
                <div className="rent-tree-line is-child">
                  <SkCheckbox
                    label="测试楼宇"
                    checked={buildings["测试楼宇"]}
                    onChange={() => setBuildings((c) => ({ ...c, 测试楼宇: !c["测试楼宇"] }))}
                  />
                </div>
                <div className="rent-field-tip">请勾选关联楼宇</div>
              </div>
            </OfficeField>
          </div>
        ) : (
          <div className="rent-drawer-fields">
            <div className="rent-form-section">提醒规则</div>
            <div className="rent-rule-row">
              <span className="rent-rule-label">默认条件</span>
            </div>
            <div className="rent-rule-row">
              <span>合同到期前提醒时间</span>
              <SkInput defaultValue="90" />
              <span>自然日</span>
            </div>
          </div>
        )}
      </SkModal>
    </RentPage>
  );
}

export function ExpireReminderPage() {
  return <ReminderPage title="合同到期提醒规则" />;
}

export function ShareReminderPage() {
  return <ReminderPage title="分成合同录入提醒" />;
}

/* ------------------------------------------------------------------ */
/* 合同打印模板                                                        */
/* ------------------------------------------------------------------ */

export function PrintTemplatePage() {
  const [tab, setTab] = useState(0);
  const [inner, setInner] = useState(0);
  const [open, setOpen] = useState(false);

  if (tab === 1) {
    return (
      <RentPage>
        <HeroCard tabs={["合同打印模板", "合同水印"]} activeTab={tab} onTab={setTab}>
          <div className="rent-subhead is-padded">
            <strong>合同水印</strong>
            <SkButton variant="primary">+ 合同水印</SkButton>
          </div>
          <SkTable
            columns={[{ key: "name", title: "水印名称" }, { key: "action", title: "操作" }]}
            rows={[]}
          />
        </HeroCard>
      </RentPage>
    );
  }

  return (
    <RentPage>
      <HeroCard
        tabs={["合同打印模板", "合同水印"]}
        activeTab={tab}
        onTab={setTab}
        title="合同打印模板"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>+ 合同打印模板</SkButton>}
        innerTabs={["正式合同", "意向合同"]}
        activeInner={inner}
        onInner={setInner}
      >
        <SkTable
          columns={[
            { key: "name", title: "模板名称" },
            { key: "building", title: "已绑定楼宇/区域" },
            { key: "type", title: "合同类型" },
            { key: "action", title: "操作" },
          ]}
          rows={[]}
        />
      </HeroCard>

      <SkDrawer
        open={open}
        title="新建合同打印模版"
        width={620}
        onClose={() => setOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setOpen(false)}>关 闭</SkButton>
            <SkButton variant="primary" onClick={() => setOpen(false)}>保 存</SkButton>
          </>
        }
      >
        <div className="rent-drawer-fields">
          <div className="rent-form-section">
            上传合同打印模板
            <button type="button" className="rent-link rent-section-link">模板关键词复制</button>
          </div>
          <OfficeField label="合同类型（合同类型保存后不可修改）">
            <SkSelect defaultValue="租赁合同" options={["租赁合同"]} disabled />
          </OfficeField>
          <OfficeField label="合同打印模版名称" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="合同分类"><SkSelect placeholder="请选择" /></OfficeField>
          <OfficeField label="上传模板">
            <div className="rent-upload-dash">
              <div>拖拽文件至虚线框内或点击此区域上传文件</div>
              <div className="rent-upload-note">文档只支持docx格式</div>
            </div>
          </OfficeField>
          <OfficeField label="选择楼宇">
            <div className="rent-room-tree">
              <div className="rent-tree-line">▾ 大连华安物业管理有限公司</div>
              <div className="rent-tree-line is-child">▸ 智慧园区</div>
              <div className="rent-tree-line is-child">▸ 测试项目</div>
            </div>
          </OfficeField>
        </div>
      </SkDrawer>
    </RentPage>
  );
}

/* ------------------------------------------------------------------ */
/* 合同退租协议                                                        */
/* ------------------------------------------------------------------ */

export function RetreatAgreementPage() {
  const [open, setOpen] = useState(false);
  return (
    <RentPage>
      <HeroCard
        title="合同退租协议模版"
        actions={
          <>
            <SkButton>退租配置</SkButton>
            <SkButton variant="primary" onClick={() => setOpen(true)}>+ 模板</SkButton>
          </>
        }
      >
        <SkTable
          columns={[
            { key: "name", title: "模板名称" },
            { key: "building", title: "已绑定楼宇/区域" },
            { key: "type", title: "合同类型" },
            { key: "action", title: "操作" },
          ]}
          rows={[]}
        />
      </HeroCard>

      <SkDrawer
        open={open}
        title="新建合同退租协议模版"
        width={560}
        onClose={() => setOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setOpen(false)}>关 闭</SkButton>
            <SkButton variant="primary" onClick={() => setOpen(false)}>保 存</SkButton>
          </>
        }
      >
        <div className="rent-drawer-fields">
          <OfficeField label="模板名称" required><SkInput placeholder="请输入" /></OfficeField>
          <OfficeField label="合同类型"><SkSelect defaultValue="租赁合同" options={["租赁合同"]} /></OfficeField>
          <OfficeField label="上传模板">
            <div className="rent-upload-dash">
              <div>拖拽文件至虚线框内或点击此区域上传文件</div>
              <div className="rent-upload-note">文档只支持docx格式</div>
            </div>
          </OfficeField>
          <OfficeField label="选择楼宇">
            <div className="rent-room-tree">
              <div className="rent-tree-line">▾ 大连华安物业管理有限公司</div>
              <div className="rent-tree-line is-child">▸ 智慧园区</div>
              <div className="rent-tree-line is-child">▸ 测试项目</div>
            </div>
          </OfficeField>
        </div>
      </SkDrawer>
    </RentPage>
  );
}

/* ------------------------------------------------------------------ */
/* 合同创建模板                                                        */
/* ------------------------------------------------------------------ */

export function CreateTemplatePage() {
  const router = useRouter();
  return (
    <RentPage>
      <HeroCard
        title="合同配置模板"
        actions={
          <SkButton variant="primary" onClick={() => router.push("/orgs/rent/template-new")}>
            新增模板
          </SkButton>
        }
        innerTabs={["租赁"]}
        activeInner={0}
      >
        <SkTable
          columns={[
            { key: "name", title: "模板名称" },
            { key: "project", title: "应用项目" },
            { key: "type", title: "合同类型" },
            { key: "update", title: "更新时间" },
            { key: "deadline", title: "截止时间" },
            { key: "show", title: "创建时显示" },
            { key: "status", title: "状态" },
            { key: "action", title: "操作" },
          ]}
          rows={[
            ["租赁合同物业合同模板", "", "房屋合同", "", "", <button key="s" type="button" className="rent-link">显示</button>, <DotStatus key="t" />, <button key="d" type="button" className="rent-link is-danger">删除</button>],
            ["物业合同模板", "", "房屋合同", "", "", <button key="s" type="button" className="rent-link">显示</button>, <DotStatus key="t" />, <button key="d" type="button" className="rent-link is-danger">删除</button>],
            ["租赁合同模板", "", "房屋合同", "", "", <button key="s" type="button" className="rent-link">显示</button>, <DotStatus key="t" />, <button key="d" type="button" className="rent-link is-danger">删除</button>],
          ]}
        />
        <div className="rent-pager">
          <span>共3条</span>
          <span className="is-page">1</span>
          <span>10 条/页</span>
        </div>
      </HeroCard>
    </RentPage>
  );
}

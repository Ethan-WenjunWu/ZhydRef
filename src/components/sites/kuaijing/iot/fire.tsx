"use client";

import { useState } from "react";

import { SkButton, SkInput } from "../app/SettingsUI";
import {
  IoField,
  IotFormDialog,
  IotFormGrid,
  IotListCard,
  IotSearch,
  IotSelect,
  IotSidebar,
  type IotMenuItem,
} from "./common";

const FIRE_MENU: IotMenuItem[] = [
  { name: "数据看板" },
  { name: "设备管理" },
  { name: "阈值规则" },
  { name: "告警管理" },
  { name: "位置标签" },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const BUILDINGS = ["1号楼", "2号楼", "3号楼"];

export function FirePage() {
  const [active, setActive] = useState("数据看板");
  return (
    <div className="io-page">
      <IotSidebar brand="智能消防" icon="org-menu-anfangxungeng" items={FIRE_MENU} active={active} onChange={setActive} />
      <section className="io-main">
        {active === "数据看板" ? <FireDashboard /> :
          active === "设备管理" ? <FireDevices /> :
          active === "阈值规则" ? <FireRules /> :
          active === "告警管理" ? <FireAlarms /> :
          <FireLocationTags />}
      </section>
    </div>
  );
}

function FireDashboard() {
  const stats = [
    ["设备总数", "0"], ["设备在线数", "0"], ["设备离线数", "0"],
    ["告警总数", "0"], ["压力告警数", "0"], ["液位告警数", "0"],
  ];
  return (
    <div style={{ padding: 14, background: "#f5f7fa", minHeight: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 12 }}>
        {stats.map(([label, value]) => (
          <div key={label} style={{ background: "#fff", padding: 16, minHeight: 92 }}>
            <div style={{ color: "rgba(0,0,0,.45)", fontSize: 13 }}>{label}</div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 6 }}>
              <div style={{ fontSize: 24, lineHeight: 1 }}>{value}</div>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 42, height: 42, color: "#fff", background: "#2f7bf5", borderRadius: 4, fontSize: 20 }}>
                <span style={{ width: 16, height: 12, border: "2px solid #fff" }} />
              </span>
            </div>
            <div style={{ marginTop: 8, color: "#2f7bf5", fontSize: 13 }}>点击查看</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 340px", gap: 12, marginTop: 12 }}>
        <DashboardPanel title="告警类型占比">
          <DateRange />
          <div className="io-chart-empty" style={{ height: 250 }} />
        </DashboardPanel>
        <DashboardPanel title="告警位置占比">
          <DateRange />
          <div className="io-chart-empty" style={{ height: 250 }} />
        </DashboardPanel>
        <DashboardPanel title="告警事件">
          <table className="sk-table">
            <thead><tr><th>告警设别</th><th>告警时间</th><th>告警级别</th><th>水位/压力</th></tr></thead>
            <tbody><tr><td colSpan={4}><div className="io-chart-empty" style={{ height: 220 }}>暂无数据</div></td></tr></tbody>
          </table>
        </DashboardPanel>
      </div>
      <div style={{ marginTop: 12 }}>
        <DashboardPanel title="近15天告警处理走势">
          <div className="io-chart-empty" style={{ height: 200 }} />
        </DashboardPanel>
      </div>
    </div>
  );
}

function DashboardPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="io-panel" style={{ margin: 0, background: "#fff" }}>
      <div className="io-panel-title">{title}</div>
      {children}
    </div>
  );
}

function DateRange() {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "10px 12px 0" }}>
      <SkInput defaultValue="2026-10-30" />
      <span style={{ alignSelf: "center", color: "#bfbfbf" }}>→</span>
      <SkInput defaultValue="2026-11-29" />
    </div>
  );
}

function FireDevices() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="l" label="设备位置"><IotSelect placeholder="请选择设备位置" options={["消防通道", "水泵房", "配电室"]} /></IoField>,
          <IoField key="s" label="设备状态"><IotSelect placeholder="请选择设备状态" options={["在线", "离线"]} /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
          <IoField key="t" label="设备类型"><IotSelect placeholder="请选择设备类型" options={["压力表", "液位计", "烟感"]} /></IoField>,
        ]}
      />
      <IotListCard
        title="设备列表"
        actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>新增设备</SkButton></>}
        columns={[
          { key: "n", title: "设备名称" },
          { key: "sn", title: "设备序列号" },
          { key: "t", title: "设备类型" },
          { key: "p", title: "所属项目" },
          { key: "b", title: "所属楼宇" },
          { key: "l", title: "设备位置" },
          { key: "s", title: "设备状态" },
          { key: "h", title: "最后通信时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新增设备" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="设备序列号" required><SkInput placeholder="请输入设备序列号" /></IoField>
          <IoField label="设备类型" required><IotSelect placeholder="请选择设备类型" options={["压力表", "液位计", "烟感"]} /></IoField>
          <IoField label="所属项目" required><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>
          <IoField label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>
          <IoField label="设备位置"><SkInput placeholder="请输入设备位置" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function FireRules() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="u" label="推送人"><SkInput placeholder="请选择推送人" /></IoField>,
          <IoField key="c" label="所属公司"><IotSelect placeholder="请选择所属公司" options={["大连华安物业管理有限公司"]} /></IoField>,
          <IoField key="n" label="规则名称"><SkInput placeholder="请输入规则名称" /></IoField>,
          <IoField key="t" label="阈值类型"><IotSelect placeholder="请选择阈值类型" options={["压力", "液位"]} /></IoField>,
        ]}
      />
      <IotListCard
        title="阈值规则"
        actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>新增规则</SkButton></>}
        columns={[
          { key: "n", title: "规则名称" },
          { key: "c", title: "所属公司" },
          { key: "p", title: "所属项目" },
          { key: "t", title: "阈值类型" },
          { key: "r", title: "预警阈值范围" },
          { key: "d", title: "绑定设备数" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新增规则" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="规则名称" required><SkInput placeholder="请输入规则名称" /></IoField>
          <IoField label="所属公司" required><IotSelect placeholder="请选择所属公司" options={["大连华安物业管理有限公司"]} /></IoField>
          <IoField label="阈值类型" required><IotSelect placeholder="请选择阈值类型" options={["压力", "液位"]} /></IoField>
          <IoField label="预警阈值范围" required>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <SkInput placeholder="最小值" /><span>~</span><SkInput placeholder="最大值" />
            </div>
          </IoField>
          <IoField label="推送人"><SkInput placeholder="请选择推送人" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function FireAlarms() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="l" label="设备位置"><IotSelect placeholder="请选择设备位置" options={["消防通道", "水泵房", "配电室"]} /></IoField>,
          <IoField key="e" label="事件类型"><IotSelect placeholder="请选择" options={["压力告警", "液位告警"]} /></IoField>,
          <IoField key="lv" label="预警级别"><IotSelect placeholder="请选择" options={["一级", "二级", "三级"]} /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
          <IoField key="s" label="状态"><IotSelect placeholder="请选择状态" options={["待确认", "处理中", "已处理"]} /></IoField>,
          <IoField key="t" label="告警时间"><SkInput placeholder="请选择告警时间" /></IoField>,
        ]}
      />
      <IotListCard
        title="告警列表"
        actions={<SkButton>刷新</SkButton>}
        columns={[
          { key: "n", title: "设备名称" },
          { key: "p", title: "所属项目" },
          { key: "l", title: "设备位置" },
          { key: "s", title: "状态" },
          { key: "t", title: "告警时间" },
          { key: "e", title: "事件类型" },
          { key: "v", title: "当前水位/压力" },
          { key: "r", title: "正常阈值范围" },
          { key: "lv", title: "预警级别" },
          { key: "w", title: "处理方式" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function FireLocationTags() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="s" label="标签状态"><IotSelect placeholder="请选择标签状态" options={["启用", "停用"]} /></IoField>,
          <IoField key="n" label="标签名称"><SkInput placeholder="请输入标签名称" /></IoField>,
        ]}
      />
      <IotListCard
        title="位置标签"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>新增位置标签</SkButton>}
        columns={[
          { key: "n", title: "标签名称" },
          { key: "d", title: "标签描述" },
          { key: "a", title: "所属区域" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新增位置标签" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="标签名称" required><SkInput placeholder="请输入标签名称" /></IoField>
          <IoField label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="所属楼宇"><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>
          <IoField label="标签描述"><SkInput placeholder="请输入标签描述" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

"use client";

import { useState } from "react";

import { SpriteIcon } from "../app/icons";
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

const SWITCH_MENU: IotMenuItem[] = [
  { name: "设备控制" },
  {
    name: "设备管理",
    children: [{ name: "网关管理" }, { name: "设备管理" }],
  },
  { name: "场景管理" },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const BUILDINGS = ["1号楼", "2号楼"];

export function SmartSwitchPage() {
  const [active, setActive] = useState("设备控制");
  return (
    <div className="io-page">
      <IotSidebar brand="智能开关" icon="org-menu-caidanguanli" items={SWITCH_MENU} active={active} onChange={setActive} />
      {active === "设备控制" ? <SwitchControl /> : null}
      {active === "网关管理" ? <SwitchGateways /> : null}
      {active === "设备管理" ? <SwitchDevices /> : null}
      {active === "场景管理" ? <SwitchScenes /> : null}
    </div>
  );
}

function Tree({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState("智慧园区");
  return (
    <div style={{ flex: "0 0 240px", padding: 12, borderRight: "1px solid #f0f0f0", background: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, height: 34, cursor: "pointer" }} onClick={() => setOpen((value) => !value)}>
        <span style={{ color: "rgba(0,0,0,.45)", fontSize: 10 }}>{open ? "⌄" : "›"}</span>
        <SpriteIcon name="org-menu-louyu" />
        <span>{PROJECTS[0]}</span>
      </div>
      {open ? ["智慧园区", "测试项目"].map((name) => (
        <div key={name} onClick={() => setSelected(name)} style={{ display: "flex", alignItems: "center", gap: 6, height: 34, paddingLeft: 24, cursor: "pointer", color: selected === name ? "#2f7bf5" : "rgba(0,0,0,.85)", background: selected === name ? "#e6f4ff" : "transparent" }}>
          <SpriteIcon name="org-menu-louyu" />
          <span>{name}</span>
        </div>
      )) : null}
      {children}
    </div>
  );
}

function SwitchControl() {
  return (
    <>
      <Tree>{null}</Tree>
      <section className="io-main">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 14, padding: "10px 16px" }}>
          <div style={{ width: 190 }}>
            <IotSelect placeholder="断路器状态" options={["合闸", "分闸"]} />
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(0,0,0,.65)", whiteSpace: "nowrap" }}><input type="checkbox" /> 全选</label>
          <SkButton variant="primary">合 闸</SkButton>
          <SkButton>分 闸</SkButton>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(0,0,0,.35)", borderTop: "1px solid #f0f0f0" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 50, border: "2px solid #d9d9d9", borderRadius: 6, fontSize: 24 }}>▣</span>
            暂无数据
          </div>
        </div>
      </section>
    </>
  );
}

function SwitchGateways() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="io-main" style={{ marginLeft: 0 }}>
        <IotListCard
          title="网关列表"
          actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加网关</SkButton>}
          columns={[
            { key: "p", title: "项目名称" },
            { key: "n", title: "网关名称" },
            { key: "no", title: "网关设备号" },
            { key: "r", title: "备注" },
            { key: "op", title: "操作" },
          ]}
        />
      </section>
      <IotFormDialog open={open} title="添加网关" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="项目名称" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="网关名称" required><SkInput placeholder="请输入网关名称" /></IoField>
          <IoField label="网关设备号" required><SkInput placeholder="请输入网关设备号" /></IoField>
          <IoField label="备注"><SkInput placeholder="请输入备注" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function SwitchDevices() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="io-main">
        <IotSearch
          columns={4}
          fields={[
            <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
            <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>,
            <IoField key="f" label="所属楼层"><IotSelect placeholder="请先选择楼宇" options={["1层", "2层"]} disabled /></IoField>,
            <IoField key="r" label="所属房间"><IotSelect placeholder="请先选择楼层" options={["101", "102"]} disabled /></IoField>,
          ]}
        />
        <IotListCard
          title="设备列表"
          actions={<><SkButton variant="primary" onClick={() => setOpen(true)}>添加设备</SkButton><SkButton>导出数据</SkButton></>}
          columns={[
            { key: "p", title: "所属项目" },
            { key: "b", title: "所属楼栋" },
            { key: "f", title: "所属楼层" },
            { key: "r", title: "房间名称" },
            { key: "n", title: "开关名称" },
            { key: "no", title: "开关编号" },
            { key: "g", title: "所属网关" },
            { key: "s", title: "状态" },
            { key: "t", title: "上报时间" },
            { key: "rm", title: "备注" },
            { key: "op", title: "操作" },
          ]}
          className="io-inner-table"
        />
        <IotFormDialog open={open} title="添加设备" onClose={() => setOpen(false)}>
          <IotFormGrid>
            <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
            <IoField label="所属楼栋" required><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>
            <IoField label="所属楼层"><IotSelect placeholder="请选择" options={["1层", "2层"]} /></IoField>
            <IoField label="房间名称"><SkInput placeholder="请输入房间名称" /></IoField>
            <IoField label="开关名称" required><SkInput placeholder="请输入开关名称" /></IoField>
            <IoField label="开关编号" required><SkInput placeholder="请输入开关编号" /></IoField>
            <IoField label="所属网关"><SkInput placeholder="请选择网关" /></IoField>
            <IoField label="备注"><SkInput placeholder="请输入备注" /></IoField>
          </IotFormGrid>
        </IotFormDialog>
      </section>
    </>
  );
}

function SwitchScenes() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="io-main">
        <IotSearch
          columns={3}
          fields={[
            <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          ]}
        />
        <IotListCard
          title="场景列表"
          actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加场景</SkButton>}
          columns={[
            { key: "n", title: "场景名称" },
            { key: "p", title: "项目" },
            { key: "a", title: "自动执行" },
            { key: "t", title: "工作时间" },
            { key: "r", title: "备注" },
            { key: "op", title: "操作" },
          ]}
        />
        <IotFormDialog open={open} title="添加场景" onClose={() => setOpen(false)}>
          <IotFormGrid>
            <IoField label="场景名称" required><SkInput placeholder="请输入场景名称" /></IoField>
            <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
            <IoField label="自动执行"><IotSelect placeholder="请选择" options={["是", "否"]} /></IoField>
            <IoField label="工作时间"><SkInput placeholder="请选择工作时间" /></IoField>
            <IoField label="备注"><SkInput placeholder="请输入备注" /></IoField>
          </IotFormGrid>
        </IotFormDialog>
      </section>
    </>
  );
}

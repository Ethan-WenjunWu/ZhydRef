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

const LOCK_MENU: IotMenuItem[] = [
  { name: "门锁管理" },
  {
    name: "授权中心",
    children: [{ name: "IC卡管理" }, { name: "指纹管理" }],
  },
  {
    name: "查询统计",
    children: [{ name: "设备记录" }],
  },
];

const TREE = [
  { name: "大连华安物业管理有限公司", children: ["智慧园区", "测试项目"] },
];

export function SmartLockPage() {
  const [active, setActive] = useState("门锁管理");
  return (
    <div className="io-page">
      <IotSidebar brand="智能门锁" icon="org-menu-kongjian" items={LOCK_MENU} active={active} onChange={setActive} />
      <TreePanel />
      <section className="io-main">
        {active === "门锁管理" ? <LockList /> :
          active === "IC卡管理" ? <IcCards /> :
          active === "指纹管理" ? <Fingerprints /> :
          <LockRecords />}
      </section>
    </div>
  );
}

function TreePanel() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState("智慧园区");
  return (
    <div style={{ flex: "0 0 260px", padding: 12, borderRight: "1px solid #f0f0f0", background: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, height: 34, color: "rgba(0,0,0,.85)", cursor: "pointer" }} onClick={() => setOpen((value) => !value)}>
        <span style={{ color: "rgba(0,0,0,.45)", fontSize: 10 }}>{open ? "⌄" : "›"}</span>
        <SpriteIcon name="org-menu-louyu" />
        <span>{TREE[0].name}</span>
      </div>
      {open ? (
        <div>
          {TREE[0].children.map((name) => (
            <div
              key={name}
              onClick={() => setSelected(name)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                height: 34,
                paddingLeft: 24,
                cursor: "pointer",
                background: selected === name ? "#e6f4ff" : "transparent",
                color: selected === name ? "#2f7bf5" : "rgba(0,0,0,.85)",
              }}
            >
              <SpriteIcon name="org-menu-louyu" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function LockList() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="io-list-card" style={{ marginTop: 12 }}>
        <div className="io-list-head" style={{ minHeight: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <strong>门锁列表</strong>
            <span style={{ padding: "2px 8px", color: "#2f7bf5", background: "#e6f4ff", borderRadius: 2 }}>智慧园区</span>
          </div>
          <div className="io-toolbar-actions">
            <SkButton>Excel导入</SkButton>
            <SkButton variant="primary" onClick={() => setOpen(true)}>+ 添加智能门锁</SkButton>
            <SkButton>更多 ⌄</SkButton>
          </div>
        </div>
        <table className="sk-table io-inner-table">
          <thead>
            <tr>
              {["名称", "设备类型", "安装位置", "设备序列号", "在线状态", "电量 ⓘ", "卡片/密码/指纹", "业户授权到期时间 ⓘ", "最后心跳时间", "操作"].map((th) => (
                <th key={th}>{th}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr><td colSpan={10}><div className="io-chart-empty" style={{ height: 320 }}>暂无数据</div></td></tr>
          </tbody>
        </table>
      </div>
      <IotFormDialog open={open} title="添加智能门锁" onClose={() => setOpen(false)} width={720}>
        <IotFormGrid>
          <IoField label="名称" required><SkInput placeholder="请输入名称" /></IoField>
          <IoField label="设备类型" required><IotSelect placeholder="请选择设备类型" options={["密码锁", "指纹锁", "人脸锁"]} /></IoField>
          <IoField label="安装位置" required><SkInput placeholder="请输入安装位置" /></IoField>
          <IoField label="设备序列号" required><SkInput placeholder="请输入设备序列号" /></IoField>
          <IoField label="蓝牙MAC"><SkInput placeholder="请输入蓝牙MAC" /></IoField>
          <IoField label="备注"><SkInput placeholder="请输入备注" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function IcCards() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="u" label="所属用户"><SkInput placeholder="输入用户名称搜索" /></IoField>,
          <IoField key="c" label="IC卡号"><SkInput placeholder="请输入IC卡号" /></IoField>,
        ]}
      />
      <IotListCard
        title="IC卡列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加IC卡</SkButton>}
        columns={[
          { key: "n", title: "卡号" },
          { key: "u", title: "所属用户" },
          { key: "l", title: "已授权门锁" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加IC卡" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="所属用户" required><SkInput placeholder="输入用户名称搜索" /></IoField>
          <IoField label="IC卡号" required><SkInput placeholder="请输入IC卡号" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function Fingerprints() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="u" label="使用人"><SkInput placeholder="输入用户名称搜索" /></IoField>,
        ]}
      />
      <IotListCard
        title="指纹列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>指纹录入</SkButton>}
        columns={[
          { key: "u", title: "使用人" },
          { key: "n", title: "指纹名称" },
          { key: "l", title: "关联门锁" },
          { key: "t", title: "创建时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="指纹录入" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="使用人" required><SkInput placeholder="输入用户名称搜索" /></IoField>
          <IoField label="指纹名称" required><SkInput placeholder="请输入指纹名称" /></IoField>
          <IoField label="关联门锁"><IotSelect placeholder="请选择门锁" options={["1号楼大门锁", "2号楼大门锁"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function LockRecords() {
  return (
    <IotListCard
      title="设备记录"
      columns={[
        { key: "n", title: "名称" },
        { key: "t", title: "设备类型" },
        { key: "l", title: "安装位置" },
        { key: "c", title: "创建时间" },
        { key: "op", title: "操作" },
      ]}
    />
  );
}

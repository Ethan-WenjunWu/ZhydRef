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

const AIRCON_MENU: IotMenuItem[] = [
  { name: "数据概览" },
  { name: "设备控制" },
  {
    name: "设备管理",
    children: [{ name: "网关管理" }, { name: "设备管理" }],
  },
  { name: "电量统计" },
  {
    name: "系统设置",
    children: [{ name: "参数配置" }],
  },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const BUILDINGS = ["1号楼", "2号楼"];

export function AirconPage() {
  const [active, setActive] = useState("数据概览");
  return (
    <div className="io-page">
      <IotSidebar brand="空调智能控制" icon="org-menu-kongtiaoshenqing" items={AIRCON_MENU} active={active} onChange={setActive} />
      <section className={`io-main${active === "数据概览" ? " is-grey" : ""}`}>
        {active === "数据概览" ? <AirconOverview /> :
          active === "设备控制" ? <AirconControl /> :
          active === "网关管理" ? <AirconGateways /> :
          active === "设备管理" ? <AirconDevices /> :
          active === "电量统计" ? <AirconEnergy /> :
          <AirconParams />}
      </section>
    </div>
  );
}

function AirconOverview() {
  return (
    <div className="io-aircon-overview">
      <div className="io-aircon-hero">
        <div>
          <div style={{ marginBottom: 10, color: "#cfeaff" }}>设备数据</div>
          <div className="io-aircon-quad">
            {[["在线设备", "0台"], ["离线设备", "0台"], ["开启设备", "0台"], ["关闭设备", "0台"]].map(([label, value]) => (
              <div key={label} className="cell">
                <div className="label">{label}</div>
                <div className="value">{value}</div>
                <div style={{ marginTop: 12, textAlign: "right", color: "#2f9dff", fontSize: 22 }}>◈</div>
              </div>
            ))}
          </div>
        </div>
        <div className="io-aircon-scene">
          <div style={{ textAlign: "center", paddingBottom: 16 }}>
            <div style={{ fontSize: 22, letterSpacing: 3 }}>智慧楼宇 · 空调智控</div>
            <div style={{ marginTop: 8, color: "#6fa9cf", fontSize: 12 }}>AIR CONDITIONING CONTROL CENTER</div>
          </div>
        </div>
        <div>
          <div style={{ marginBottom: 10, color: "#cfeaff" }}>昨日能耗排行</div>
          <div className="io-aircon-chart" style={{ height: 200 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", color: "#8fb9d8", fontSize: 12, paddingBottom: 8, borderBottom: "1px solid rgba(55,130,190,.4)" }}>
              <span>排名等级</span><span>房间名称</span><span>日耗能量</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 150, color: "#5b89ab" }}>暂无数据</div>
          </div>
        </div>
      </div>

      <div className="io-aircon-charts">
        <div className="io-aircon-chart">
          <h4>昨日用能</h4>
          <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center", paddingTop: 18 }}>
            {[["电量（度）", "0.00"], ["时长（时）", "0.00"], ["电费", "0.00"]].map(([label, value]) => (
              <div key={label}>
                <div style={{ width: 54, height: 54, margin: "0 auto 8px", background: "radial-gradient(circle at 50% 35%, rgba(47,157,255,.55), rgba(10,50,90,.4))", borderRadius: 8 }} />
                <div style={{ color: "#eaf8ff", fontSize: 18 }}>{value}</div>
                <div style={{ color: "#8fb9d8", fontSize: 12 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="io-aircon-chart">
          <h4>月度能耗分析</h4>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, color: "#8fb9d8", fontSize: 12 }}>
            <span style={{ color: "#f8b551" }}>— 电费（元）</span>
            <span style={{ color: "#2f9dff" }}>■ 电量（度）</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 120, paddingTop: 10 }}>
            {Array.from({ length: 30 }).map((_, index) => (
              <span key={index} style={{ width: 4, height: 2, background: "#f8b551", opacity: 0.6 }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#6fa9cf", fontSize: 10 }}>
            <span>1</span><span>5</span><span>9</span><span>13</span><span>17</span><span>21</span><span>25</span><span>29</span>
          </div>
        </div>
        <div className="io-aircon-chart">
          <h4>月度能耗排行</h4>
          <div style={{ display: "grid", gap: 14, padding: "8px 4px", color: "#8fb9d8", fontSize: 12 }}>
            {["1号", "2号", "3号"].map((item) => (
              <div key={item} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{item}</span><span style={{ color: "#eaf8ff" }}>0</span>
              </div>
            ))}
          </div>
        </div>
        <div className="io-aircon-chart">
          <h4>用电趋势</h4>
          <div className="io-chart-empty" style={{ height: 140, color: "#5b89ab" }}>49</div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#6fa9cf", fontSize: 11 }}>
            {["11/23", "11/24", "11/25", "11/26", "11/27", "11/28", "11/29"].map((day) => <span key={day}>{day}</span>)}
          </div>
        </div>
        <div className="io-aircon-chart">
          <h4>年度耗能分析</h4>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, color: "#8fb9d8", fontSize: 12 }}>
            <span style={{ color: "#f8b551" }}>— 电费（元）</span>
            <span style={{ color: "#2f9dff" }}>■ 电量（度）</span>
          </div>
          <div className="io-chart-empty" style={{ height: 110, color: "#5b89ab" }}>0</div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#6fa9cf", fontSize: 10 }}>
            {Array.from({ length: 12 }).map((_, index) => <span key={index}>{index + 1}</span>)}
          </div>
        </div>
        <div className="io-aircon-chart">
          <h4>年度耗能排行</h4>
          <div style={{ display: "grid", gap: 14, padding: "8px 4px", color: "#8fb9d8", fontSize: 12 }}>
            {["1月", "2月", "3月"].map((item) => (
              <div key={item} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{item}</span><span style={{ color: "#eaf8ff" }}>0</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AirconTree() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState("智慧园区");
  return (
    <div style={{ flex: "0 0 230px", padding: 12, borderRight: "1px solid #f0f0f0", background: "#fff" }}>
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
    </div>
  );
}

function AirconControl() {
  return (
    <div style={{ display: "flex", flex: 1 }}>
      <AirconTree />
      <div style={{ flex: 1, padding: 16 }}>
        <div className="io-filter-grid cols-5">
          <IoField label="开关"><IotSelect placeholder="请选择" options={["开", "关"]} /></IoField>
          <IoField label="模式"><IotSelect placeholder="请选择" options={["制冷", "制热", "送风"]} /></IoField>
          <IoField label="风速"><IotSelect placeholder="请选择" options={["低", "中", "高"]} /></IoField>
          <IoField label="温度"><IotSelect placeholder="请选择" options={["16", "18", "20", "22", "24", "26"]} /></IoField>
          <IoField label="锁定"><IotSelect placeholder="请选择" options={["锁定", "解锁"]} /></IoField>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0", color: "rgba(0,0,0,.65)" }}>
          <input type="checkbox" /> 全选
        </div>
        <div className="io-chart-empty" style={{ height: 330, background: "#fafafa" }}>暂无数据</div>
      </div>
    </div>
  );
}

function AirconGateways() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", flex: 1 }}>
      <AirconTree />
      <div style={{ flex: 1 }}>
        <IotListCard
          title="网关列表"
          actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加网关</SkButton>}
          columns={[
            { key: "m", title: "网关MAC" },
            { key: "ip", title: "网关ip" },
            { key: "r", title: "备注" },
            { key: "op", title: "操作" },
          ]}
        />
      </div>
      <IotFormDialog open={open} title="添加网关" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="网关MAC" required><SkInput placeholder="请输入网关MAC" /></IoField>
          <IoField label="网关ip" required><SkInput placeholder="请输入网关ip" /></IoField>
          <IoField label="备注"><SkInput placeholder="请输入备注" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </div>
  );
}

function AirconDevices() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", flex: 1 }}>
      <AirconTree />
      <div style={{ flex: 1 }}>
        <IotSearch
          columns={5}
          fields={[
            <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
            <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>,
            <IoField key="f" label="所属楼层"><IotSelect placeholder="请先选择楼宇" options={["1层", "2层", "3层"]} disabled /></IoField>,
            <IoField key="n" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
            <IoField key="s" label="状态"><IotSelect placeholder="请选择状态" options={["开启", "关闭"]} /></IoField>,
            <IoField key="o" label="在线状态"><IotSelect placeholder="请选择在线状态" options={["在线", "离线"]} /></IoField>,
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
            { key: "n", title: "设备名称" },
            { key: "brand", title: "设备品牌" },
            { key: "g", title: "所属网关" },
            { key: "id", title: "设备ID" },
            { key: "rm", title: "备注" },
            { key: "s", title: "状态" },
            { key: "o", title: "在线状态" },
            { key: "op", title: "操作" },
          ]}
          className="io-inner-table"
        />
        <IotFormDialog open={open} title="添加设备" onClose={() => setOpen(false)} width={700}>
          <IotFormGrid>
            <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
            <IoField label="所属楼栋" required><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>
            <IoField label="所属楼层"><IotSelect placeholder="请选择" options={["1层", "2层", "3层"]} /></IoField>
            <IoField label="房间名称"><SkInput placeholder="请输入房间名称" /></IoField>
            <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
            <IoField label="设备品牌"><SkInput placeholder="请输入设备品牌" /></IoField>
            <IoField label="所属网关"><SkInput placeholder="请选择网关" /></IoField>
            <IoField label="设备ID"><SkInput placeholder="请输入设备ID" /></IoField>
            <IoField label="备注"><SkInput placeholder="请输入备注" /></IoField>
          </IotFormGrid>
        </IotFormDialog>
      </div>
    </div>
  );
}

function AirconEnergy() {
  const [tab, setTab] = useState(0);
  const [sub, setSub] = useState(0);
  return (
    <div style={{ display: "flex", flex: 1 }}>
      <AirconTree />
      <div style={{ flex: 1, padding: "0 16px" }}>
        <div className="io-tabs-line" style={{ paddingLeft: 0 }}>
          {["图形展示", "表格展示"].map((item, index) => (
            <button key={item} type="button" className={tab === index ? "is-active" : ""} onClick={() => setTab(index)}>{item}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, padding: "14px 0" }}>
          {["报表数据", "在线数据", "开关数据"].map((item, index) => (
            <button key={item} type="button" onClick={() => setSub(index)} style={{ padding: "6px 14px", fontFamily: "inherit", cursor: "pointer", background: sub === index ? "#e6f4ff" : "#fff", color: sub === index ? "#2f7bf5" : "rgba(0,0,0,.85)", border: "1px solid #d9d9d9", borderRadius: 2 }}>
              {item}
            </button>
          ))}
        </div>
        <div className="io-chart-empty" style={{ height: 360, border: "1px solid #f0f0f0", background: "#fff" }}>暂无数据</div>
      </div>
    </div>
  );
}

function AirconParams() {
  return (
    <div style={{ display: "flex", flex: 1 }}>
      <AirconTree />
      <div style={{ flex: 1, padding: 16 }}>
        <div className="io-list-card" style={{ margin: 0 }}>
          <div className="io-list-head">
            <strong>智慧园区</strong>
            <SkButton>编辑</SkButton>
          </div>
          <div style={{ padding: "4px 16px 20px", color: "rgba(0,0,0,.65)", lineHeight: "34px" }}>
            <div>地址：--</div>
            <div>账号：--</div>
            <div>密码：--</div>
          </div>
        </div>
      </div>
    </div>
  );
}

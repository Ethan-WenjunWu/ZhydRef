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

const METER_MENU: IotMenuItem[] = [
  { name: "表管理" },
  { name: "能耗统计" },
  {
    name: "智能表",
    children: [{ name: "智能电表" }, { name: "智能水表" }],
  },
  { name: "网关管理" },
  { name: "充值记录" },
  { name: "阈值提醒" },
  { name: "参数设置" },
  {
    name: "系统设置",
    children: [{ name: "表种类管理" }, { name: "抄表计划" }, { name: "价格标准" }],
  },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const BUILDINGS = ["宿舍楼01", "宿舍楼02"];

export function MeterPage({ initial = "智能电表" }: { initial?: string }) {
  const [active, setActive] = useState(initial);
  return (
    <div className="io-page">
      <IotSidebar brand="水电抄表" icon="org-menu-shuidianchaobiao" items={METER_MENU} active={active} onChange={setActive} defaultOpen={["智能表", "系统设置"]} />
      <section className="io-main">
        {active === "表管理" ? <MeterList /> :
          active === "能耗统计" ? <MeterEnergy /> :
          active === "智能电表" ? <MeterDevices variant="电" /> :
          active === "智能水表" ? <MeterDevices variant="水" /> :
          active === "网关管理" ? <MeterGateways /> :
          active === "充值记录" ? <MeterRecharge /> :
          active === "阈值提醒" ? <MeterThresholds /> :
          active === "参数设置" ? <MeterParams /> :
          active === "表种类管理" ? <MeterKinds /> :
          active === "抄表计划" ? <MeterPlans /> :
          <MeterPrices />}
      </section>
    </div>
  );
}

function MeterList() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="楼宇"><IotSelect placeholder="请选择楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="u" label="表用途"><SkInput placeholder="请输入表用途" /></IoField>,
          <IoField key="n" label="表名称"><SkInput placeholder="请输入表名称" /></IoField>,
          <IoField key="no" label="表编号"><SkInput placeholder="请输入表编号" /></IoField>,
        ]}
      />
      <IotListCard
        title="表管理"
        actions={<><SkButton>一键生成账单</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>新建表</SkButton><SkButton>刷新</SkButton></>}
        columns={[
          { key: "n", title: "表名称" },
          { key: "no", title: "表具编号" },
          { key: "u", title: "用途" },
          { key: "l", title: "绑定位置" },
          { key: "p", title: "付费类型" },
          { key: "rest", title: "剩余电量" },
          { key: "t1", title: "本期抄表日期" },
          { key: "r1", title: "本期读数" },
          { key: "t2", title: "上期抄表日期" },
          { key: "r2", title: "上期读数" },
          { key: "use", title: "本期用量" },
          { key: "o", title: "本期负责人" },
          { key: "d", title: "智能设备" },
          { key: "s", title: "状态" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={open} title="新建表" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="楼宇" required><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>
          <IoField label="表名称" required><SkInput placeholder="请输入表名称" /></IoField>
          <IoField label="表具编号" required><SkInput placeholder="请输入表具编号" /></IoField>
          <IoField label="表用途"><IotSelect placeholder="请选择" options={["租户用电", "公区用电"]} /></IoField>
          <IoField label="付费类型"><IotSelect placeholder="请选择" options={["预付费", "后付费"]} /></IoField>
          <IoField label="绑定房间"><SkInput placeholder="请输入房间" /></IoField>
          <IoField label="初始读数"><SkInput placeholder="请输入初始读数" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function MeterEnergy() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <div className="io-tabs-line">
        {["按月", "按日"].map((item, index) => (
          <button key={item} type="button" className={tab === index ? "is-active" : ""} onClick={() => setTab(index)}>{item}</button>
        ))}
      </div>
      <div style={{ padding: "10px 16px" }}>
        <IotListCard
          title="能耗统计"
          actions={<SkButton>刷新</SkButton>}
          columns={[
            { key: "n", title: "表名称" },
            { key: "no", title: "表具编号" },
            { key: "r", title: "绑定房间" },
            { key: "t", title: "读表时间" },
            { key: "today", title: "今日用量" },
            { key: "rest", title: "剩余用量" },
          ]}
        />
      </div>
    </>
  );
}

function MeterDevices({ variant }: { variant: "电" | "水" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "220px 220px minmax(0, 1fr) 300px", gap: 12, padding: 14, background: "#f5f7fa" }}>
        <div className="io-panel" style={{ margin: 0, padding: 14, background: "#fff" }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>设备统计</div>
          <div style={{ color: "rgba(0,0,0,.45)", fontSize: 13 }}>今日用{variant}量</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "10px 0 18px" }}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, border: "3px solid #2f7bf5", borderRadius: "50%", color: "#2f7bf5", fontSize: 20 }}>◔</span>
            <b style={{ fontSize: 20 }}>0{variant === "电" ? "kw·h" : "m³"}</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "rgba(0,0,0,.65)" }}>本月用{variant}量</span>
            <b>0{variant === "电" ? "kw·h" : "m³"}</b>
          </div>
        </div>
        <div className="io-panel" style={{ margin: 0, padding: 14, background: "#fff" }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>设备在线率</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 120 }}>
            <div style={{ width: 110, height: 110, border: "10px solid #e8eef7", borderTopColor: "#2f7bf5", borderRightColor: "#2f7bf5", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <b style={{ fontSize: 20 }}>0%</b>
              <span style={{ color: "rgba(0,0,0,.45)", fontSize: 12 }}>在线率 100%</span>
            </div>
          </div>
        </div>
        <div className="io-panel" style={{ margin: 0, padding: 14, background: "#fff" }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>近7日用{variant}量走势</div>
          <div className="io-chart-empty" style={{ height: 130 }} />
        </div>
        <div className="io-panel" style={{ margin: 0, padding: 14, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
          <div style={{ alignSelf: "flex-start", fontWeight: 600 }}>异常统计 ⌄</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 100, color: "rgba(0,0,0,.45)" }}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, border: "2px dashed #d9d9d9", borderRadius: 8, marginRight: 8 }}>▣</span>
            暂无异常
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <SkButton>刷新状态</SkButton>
            <SkButton>智能硬件配置</SkButton>
          </div>
        </div>
      </div>
      <IotListCard
        title={<>设备列表 <span style={{ color: "rgba(0,0,0,.45)", fontWeight: 400 }}>↻</span></>}
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>新建表</SkButton>}
        columns={[
          { key: "n", title: "表名称" },
          { key: "r", title: "绑定房间" },
          { key: "h", title: "最近心跳时间" },
          { key: "p", title: "付费类型" },
          { key: "c", title: "当前读数" },
          { key: "rest", title: `剩余${variant}量` },
          { key: "cs", title: "通信状态" },
          { key: "rs", title: "运行状态" },
          { key: "sn", title: "序列号" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={open} title="新建表" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="表名称" required><SkInput placeholder="请输入表名称" /></IoField>
          <IoField label="绑定房间" required><SkInput placeholder="请输入房间" /></IoField>
          <IoField label="序列号"><SkInput placeholder="请输入序列号" /></IoField>
          <IoField label="付费类型"><IotSelect placeholder="请选择" options={["预付费", "后付费"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function MeterGateways() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择项目" options={PROJECTS} /></IoField>,
          <IoField key="no" label="网关设备号"><SkInput placeholder="请输入网关设备号" /></IoField>,
        ]}
      />
      <IotListCard
        title="网关列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加网关</SkButton>}
        columns={[
          { key: "n", title: "网关名称" },
          { key: "m", title: "网关型号" },
          { key: "no", title: "网关设备号" },
          { key: "h", title: "最后心跳时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加网关" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="网关名称" required><SkInput placeholder="请输入网关名称" /></IoField>
          <IoField label="网关型号" required><SkInput placeholder="请输入网关型号" /></IoField>
          <IoField label="网关设备号" required><SkInput placeholder="请输入网关设备号" /></IoField>
          <IoField label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function MeterRecharge() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="楼宇"><IotSelect placeholder="请选择楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="n" label="表名称"><SkInput placeholder="请输入表名称" /></IoField>,
          <IoField key="no" label="表编号"><SkInput placeholder="请输入表编号" /></IoField>,
          <IoField key="t" label="充值时间"><SkInput placeholder="请选择充值时间" /></IoField>,
          <IoField key="ty" label="类型"><IotSelect placeholder="请选择" options={["充值", "退款"]} /></IoField>,
        ]}
      />
      <IotListCard
        title="充值记录"
        actions={<SkButton>刷新</SkButton>}
        columns={[
          { key: "ty", title: "类型" },
          { key: "n", title: "表具名称" },
          { key: "no", title: "表具编号" },
          { key: "a", title: "充值金额" },
          { key: "d", title: "充值度数" },
          { key: "t", title: "充值时间" },
          { key: "p", title: "单价" },
          { key: "s", title: "充值状态" },
          { key: "sn", title: "流水号" },
          { key: "bn", title: "账单号" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

const THRESHOLD_ROWS = [
  ["剩余金额提醒", "开启", "关闭"],
  ["剩余电量提醒", "开启", "关闭"],
  ["充值到账提醒", "开启", "关闭"],
];

function MeterThresholds() {
  return (
    <div style={{ padding: 16 }}>
      <div className="io-panel" style={{ margin: 0 }}>
        <div className="io-panel-title">阈值提醒</div>
        <div style={{ padding: 18 }}>
          {THRESHOLD_ROWS.map(([label, on, off]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 40, minHeight: 56, borderBottom: "1px solid #f5f5f5" }}>
              <span style={{ width: 130, color: "rgba(0,0,0,.85)" }}>{label}</span>
              <label><input type="radio" name={label} defaultChecked /> {on}</label>
              <label><input type="radio" name={label} /> {off}</label>
            </div>
          ))}
          <div style={{ marginTop: 20 }}>
            <SkButton variant="primary">保 存</SkButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function MeterParams() {
  return (
    <div style={{ padding: 16 }}>
      <div className="io-panel" style={{ margin: 0 }}>
        <div className="io-panel-title">参数设置</div>
        <div style={{ padding: 18 }}>
          <IotFormGrid>
            <IoField label="抄表日期"><SkInput placeholder="请输入抄表日期" /></IoField>
            <IoField label="单价"><SkInput placeholder="请输入单价" /></IoField>
            <IoField label="公摊比例"><SkInput placeholder="请输入公摊比例" /></IoField>
            <IoField label="欠费提醒金额"><SkInput placeholder="请输入金额" /></IoField>
          </IotFormGrid>
          <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
            <SkButton>修改</SkButton>
            <SkButton variant="primary">保 存</SkButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function MeterKinds() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="表种类管理"
        actions={<><SkButton variant="primary" onClick={() => setOpen(true)}>新增</SkButton><SkButton>编辑</SkButton><SkButton>删除</SkButton></>}
        columns={[
          { key: "n", title: "表种类名称" },
          { key: "t", title: "对应费用类型" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新增表种类" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="表种类名称" required><SkInput placeholder="请输入表种类名称" /></IoField>
          <IoField label="对应费用类型" required><IotSelect placeholder="请选择" options={["电费", "水费"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function MeterPlans() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="楼宇"><IotSelect placeholder="请选择楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="u" label="岗位部门"><SkInput placeholder="请选择岗位部门" /></IoField>,
        ]}
      />
      <IotListCard
        title="抄表计划"
        actions={<><SkButton>基础设置</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>新建计划</SkButton></>}
        columns={[
          { key: "n", title: "任务计划" },
          { key: "p", title: "项目" },
          { key: "b", title: "楼宇" },
          { key: "f", title: "楼层" },
          { key: "r", title: "负责岗位-负责部门" },
          { key: "c", title: "周期" },
          { key: "t", title: "时间要求" },
          { key: "u", title: "本期未抄录" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新建计划" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="任务计划" required><SkInput placeholder="请输入任务计划" /></IoField>
          <IoField label="周期" required><IotSelect placeholder="请选择" options={["每日", "每周", "每月"]} /></IoField>
          <IoField label="项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="楼宇"><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>
          <IoField label="负责岗位-负责部门"><SkInput placeholder="请选择" /></IoField>
          <IoField label="时间要求"><SkInput placeholder="请选择时间" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function MeterPrices() {
  return (
    <div className="io-list-card" style={{ marginTop: 12 }}>
      <div className="io-list-head"><strong>价格标准</strong></div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 320 }}>
        <SkButton variant="primary">立即创建</SkButton>
      </div>
    </div>
  );
}

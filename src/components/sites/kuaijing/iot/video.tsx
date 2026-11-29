"use client";

import { useState } from "react";

import { SkButton, SkInput, SkSwitch } from "../app/SettingsUI";
import {
  IoField,
  IotFormDialog,
  IotFormGrid,
  IotListCard,
  IotSearch,
  IotSelect,
  IotSidebar,
  IotStats,
  type IotMenuItem,
} from "./common";

const VIDEO_MENU: IotMenuItem[] = [
  { name: "数据看板" },
  { name: "设备管理" },
  { name: "设备告警列表" },
  { name: "视频管理中台" },
  { name: "通道列表" },
  { name: "通知设置" },
  { name: "位置标签" },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const BUILDINGS = ["1号楼", "2号楼", "3号楼"];

export function VideoPage() {
  const [active, setActive] = useState("设备管理");

  return (
    <div className="io-page">
      <IotSidebar brand="视频监控" icon="org-caozuo-wailian" items={VIDEO_MENU} active={active} onChange={setActive} />
      <section className="io-main">
        {active === "数据看板" ? <VideoDashboard /> :
          active === "设备管理" ? <VideoDevices /> :
          active === "设备告警列表" ? <VideoAlarms /> :
          active === "视频管理中台" ? <VideoConsole /> :
          active === "通道列表" ? <VideoChannels /> :
          active === "通知设置" ? <VideoNotice /> :
          <VideoLocationTags />}
      </section>
    </div>
  );
}

function VideoDashboard() {
  return (
    <div style={{ background: "#f5f7fa", minHeight: "100%", paddingBottom: 16 }}>
      <IotStats
        items={[
          { label: "设备总数", value: 0, icon: "org-caozuo-wailian", sub: <span style={{ color: "#2f7bf5" }}>点击查看</span> },
          { label: "设备在线数", value: 0, tone: "orange", sub: <span style={{ color: "#2f7bf5" }}>点击查看</span> },
          { label: "设备离线数", value: 0, tone: "pink", sub: <span style={{ color: "#2f7bf5" }}>点击查看</span> },
          { label: "今日告警数", value: 0, tone: "green", sub: <span style={{ color: "#2f7bf5" }}>点击查看</span> },
          { label: "本月告警数", value: 0, tone: "purple", sub: <span style={{ color: "#2f7bf5" }}>点击查看</span> },
        ]}
      />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "0 16px" }}>
        <Panel title="近15天告警走势"><div className="io-chart-empty" style={{ height: 210 }} /></Panel>
        <Panel title="告警位置占比"><div className="io-chart-empty" style={{ height: 210 }} /></Panel>
        <Panel title="告警事件占比"><div className="io-chart-empty" style={{ height: 170 }} /></Panel>
        <Panel title="告警状态占比"><div className="io-chart-empty" style={{ height: 170 }} /></Panel>
        <div style={{ gridColumn: "span 2" }}>
          <Panel title="近一周告警处理走势"><div className="io-chart-empty" style={{ height: 180 }} /></Panel>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="io-panel" style={{ margin: 0, background: "#fff" }}>
      <div className="io-panel-title">{title}</div>
      {children}
    </div>
  );
}

function VideoDevices() {
  const [addOpen, setAddOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>,
          <IoField key="loc" label="设备位置"><IotSelect placeholder="请选择" options={["大堂", "电梯厅", "出入口"]} /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="s" label="设备状态"><IotSelect placeholder="请选择" options={["在线", "离线"]} /></IoField>,
        ]}
        actions={<><SkButton variant="primary">搜索</SkButton><SkButton>清除选项</SkButton></>}
      />
      <IotListCard
        title="设备列表"
        actions={<><SkButton onClick={() => setConfigOpen(true)}>监控配置</SkButton><SkButton variant="primary" onClick={() => setAddOpen(true)}>+ 添加设备</SkButton></>}
        columns={[
          { key: "n", title: "设备名称" },
          { key: "no", title: "设备编号" },
          { key: "p", title: "所属项目" },
          { key: "b", title: "所属楼宇" },
          { key: "l", title: "设备位置" },
          { key: "s", title: "设备状态" },
          { key: "t", title: "最后通信时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={addOpen} title="添加设备" onClose={() => setAddOpen(false)}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="所属楼宇" required><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="设备编号" required><SkInput placeholder="请输入设备编号" /></IoField>
          <IoField label="设备位置" required><IotSelect placeholder="请选择" options={["大堂", "电梯厅", "出入口"]} /></IoField>
          <IoField label="设备协议"><IotSelect placeholder="请选择" options={["GB28181", "ONVIF"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
      <IotFormDialog open={configOpen} title="监控配置" onClose={() => setConfigOpen(false)} okText="保 存">
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="平台地址"><SkInput placeholder="请输入平台地址" /></IoField>
          <IoField label="账号"><SkInput placeholder="请输入账号" /></IoField>
          <IoField label="密码"><SkInput placeholder="请输入密码" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function VideoAlarms() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>,
          <IoField key="proto" label="设备协议"><IotSelect placeholder="请选择" options={["GB28181", "ONVIF"]} /></IoField>,
          <IoField key="e" label="告警事件"><IotSelect placeholder="请选择" options={["设备离线", "视频遮挡", "移动侦测"]} /></IoField>,
          <IoField key="t" label="告警时间"><SkInput placeholder="请选择告警时间" /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
          <IoField key="l" label="设备位置"><SkInput placeholder="请输入设备位置" /></IoField>,
          <IoField key="w" label="处理方式"><IotSelect placeholder="请选择" options={["自动处理", "人工处理"]} /></IoField>,
          <IoField key="s" label="告警状态"><IotSelect placeholder="请选择" options={["待确认", "处理中", "已处理"]} /></IoField>,
        ]}
      />
      <IotListCard
        title="设备告警列表"
        columns={[
          { key: "n", title: "设备名称" },
          { key: "p", title: "所属项目" },
          { key: "b", title: "所属楼宇" },
          { key: "l", title: "设备位置" },
          { key: "s", title: "告警状态" },
          { key: "t", title: "告警时间" },
          { key: "e", title: "告警事件" },
          { key: "img", title: "告警图片" },
          { key: "w", title: "处理方式" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function VideoConsole() {
  const [sideTab, setSideTab] = useState(0);
  return (
    <div style={{ display: "flex", flex: 1, minHeight: "calc(100vh - 96px)", background: "#f7f8fa" }}>
      <div style={{ flex: "0 0 300px", padding: 12, background: "#fff", borderRight: "1px solid #eee" }}>
        <div style={{ display: "flex", marginBottom: 12 }}>
          <SkInput placeholder="请输入搜索关键字" className="io-console-search" />
        </div>
        <div style={{ color: "rgba(0,0,0,.45)", fontSize: 13 }}>设备列表</div>
        <div className="io-chart-empty" style={{ height: 220 }}>暂无设备</div>
        <div style={{ position: "absolute", bottom: 26, left: 24, color: "rgba(0,0,0,.65)", fontSize: 13, lineHeight: "24px" }}>
          <div>在线占比：0%（0个）</div>
          <div>离线占比：0%（0个）</div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f0f2f5", minWidth: 0 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", border: "2px solid #bfbfbf", display: "flex", alignItems: "center", justifyContent: "center", color: "#bfbfbf", fontSize: 28 }}>◎</div>
        <div style={{ marginTop: 12, color: "rgba(0,0,0,.55)" }}>设备离线或网络中断</div>
      </div>
      <div style={{ flex: "0 0 340px", background: "#fff", borderLeft: "1px solid #eee" }}>
        <div style={{ display: "flex", height: 54, borderBottom: "1px solid #f0f0f0" }}>
          {["工作台", "消息"].map((item, index) => (
            <button
              key={item}
              type="button"
              onClick={() => setSideTab(index)}
              style={{
                flex: 1,
                fontFamily: "inherit",
                fontSize: 14,
                cursor: "pointer",
                background: "none",
                border: 0,
                borderBottom: sideTab === index ? "2px solid #2f7bf5" : "2px solid transparent",
                color: sideTab === index ? "#2f7bf5" : "rgba(0,0,0,.85)",
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="io-chart-empty" style={{ height: 360 }}>
          <div style={{ width: 220, height: 220, border: "1px solid #e8e8e8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 70, height: 70, border: "1px solid #e8e8e8", borderRadius: "50%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoChannels() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择" options={BUILDINGS} /></IoField>,
          <IoField key="type" label="设备类型"><IotSelect placeholder="请选择" options={["NVR", "IPC"]} /></IoField>,
          <IoField key="no" label="设备序号"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="id" label="通道id"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="cn" label="通道号"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="name" label="通道名称"><SkInput placeholder="请输入" /></IoField>,
        ]}
      />
      <IotListCard
        title="通道列表"
        columns={[
          { key: "no", title: "通道号" },
          { key: "dev", title: "设备编号" },
          { key: "n", title: "通道名称" },
          { key: "proto", title: "设备协议" },
          { key: "type", title: "设备类型" },
          { key: "c", title: "社区名称" },
          { key: "s", title: "通道状态" },
          { key: "op", title: "操作" },
        ]}
      />
    </>
  );
}

function VideoNotice() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="通知设置"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>新建</SkButton>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "w", title: "处理方式" },
          { key: "post", title: "负责岗位" },
          { key: "dept", title: "负责部门" },
          { key: "ticket", title: "告警上报工单" },
          { key: "t", title: "最后编辑时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新建通知设置" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="处理方式" required><IotSelect placeholder="请选择" options={["自动处理", "人工处理"]} /></IoField>
          <IoField label="负责部门"><IotSelect placeholder="请选择" options={["物业部", "安保部"]} /></IoField>
          <IoField label="负责岗位"><SkInput placeholder="请选择岗位" /></IoField>
          <IoField label="告警上报工单"><SkSwitch /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function VideoLocationTags() {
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
          { key: "p", title: "所属项目" },
          { key: "b", title: "所属楼宇" },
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

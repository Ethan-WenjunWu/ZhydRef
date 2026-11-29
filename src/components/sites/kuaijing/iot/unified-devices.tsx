"use client";

import { useState } from "react";

import {
  SkButton,
  SkDrawer,
  SkInput,
  SkSelect,
  SkSwitch,
} from "../app/SettingsUI";
import {
  IoField,
  IotFormDialog,
  IotFormGrid,
  IotListCard,
  IotSearch,
  IotSelect,
  IotStats,
  IotTabsLine,
} from "./common";

const PROJECTS = ["全部项目", "大连华安物业管理有限公司", "智慧园区", "测试项目"];
const SUBSYSTEMS = ["消防子系统", "安防子系统", "停车子系统", "能耗子系统"];
const LEVELS = ["一级", "二级", "三级"];
const STATUS_OPTIONS = ["待确认", "处理中", "已处理"];

export function UnifiedDevicesPage() {
  const [tab, setTab] = useState(0);

  return (
    <div className="io-page">
      <section className="io-main">
        <div className="io-page-head">
          <strong style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="io-tab-dot" style={{ marginRight: 0 }} />
            统一设备管理
          </strong>
          <SkSelect defaultValue="全部项目" options={PROJECTS} />
        </div>
        <IotTabsLine items={["综合概况", "设备监控", "告警管理"]} active={tab} onChange={setTab} />
        {tab === 0 ? <Overview /> : tab === 1 ? <DeviceMonitor /> : <AlarmList />}
      </section>
    </div>
  );
}

function Overview() {
  const [alarmTab, setAlarmTab] = useState(0);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.8fr) 360px", gridTemplateRows: "auto auto", gap: 12, padding: 12, background: "#f5f7fa", minHeight: 620, alignItems: "start" }}>
      <div className="io-panel" style={{ margin: 0 }}>
        <div className="io-panel-title">设备总览</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, flexDirection: "column", gap: 10 }}>
          <div className="io-gauge">
            <span>0%</span>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26 }}>0</div>
            <div style={{ color: "rgba(0,0,0,.45)" }}>设备总数</div>
          </div>
          <div style={{ display: "flex", gap: 22, color: "rgba(0,0,0,.65)" }}>
            <span><i className="io-dot is-green" />设备在线 0</span>
            <span><i className="io-dot" />设备离线 0</span>
          </div>
        </div>
      </div>
      <div className="io-panel" style={{ margin: 0 }}>
        <div className="io-panel-title">
          设备运行趋势
          <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 400, color: "rgba(0,0,0,.45)" }}>单位：%</span>
        </div>
        <div style={{ padding: "10px 16px" }}>
          <div className="io-line-chart" />
        </div>
      </div>
      <div className="io-panel" style={{ margin: 0, gridRow: "span 2" }}>
        <div className="io-panel-title">设备告警情况</div>
        <div style={{ padding: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            <div className="io-alarm-mini is-pink"><span className="ic">⚠</span><div><b>0</b><small>待确认</small></div></div>
            <div className="io-alarm-mini is-green"><span className="ic">🔧</span><div><b>0</b><div style={{ fontSize: 12, color: "rgba(0,0,0,.45)" }}>处理中</div></div></div>
          </div>
          <div className="io-today-alarm">
            <div style={{ fontWeight: 600, marginBottom: 10 }}>今日告警情况</div>
            <div style={{ display: "flex", gap: 26 }}>
              <span>总数 <b style={{ color: "#2f7bf5" }}>0</b></span>
              <span>待确认 <b style={{ color: "#f759ab" }}>0</b></span>
              <span>处理中 <b style={{ color: "#2fc7a0" }}>0</b></span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 0, marginTop: 16, border: "1px solid #d9d9d9" }}>
            {["全部", "待确认", "处理中", "已处理"].map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => setAlarmTab(index)}
                style={{
                  flex: 1,
                  height: 34,
                  fontFamily: "inherit",
                  cursor: "pointer",
                  background: alarmTab === index ? "#e6f4ff" : "#fff",
                  color: alarmTab === index ? "#2f7bf5" : "rgba(0,0,0,.85)",
                  border: 0,
                  borderRight: index < 3 ? "1px solid #d9d9d9" : 0,
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="io-chart-empty" style={{ height: 220 }}>暂无数据</div>
        </div>
      </div>
      <div className="io-panel" style={{ margin: 0, gridColumn: "span 2" }}>
        <div className="io-panel-title">设备健康度</div>
        <div style={{ padding: "10px 16px" }}>
          <div className="io-line-chart" style={{ height: 260 }} />
        </div>
      </div>
    </div>
  );
}

function DeviceMonitor() {
  return (
    <>
      <IotSearch
        columns={6}
        fields={[
          <IoField key="sn" label="设备序列号"><SkInput placeholder="请输入设备序列号" /></IoField>,
          <IoField key="name" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
          <IoField key="online" label="设备在线状态"><IotSelect placeholder="请选择设备在线状态" options={["在线", "离线"]} /></IoField>,
          <IoField key="alarm" label="告警状态"><IotSelect placeholder="请选择告警状态" options={STATUS_OPTIONS} /></IoField>,
          <IoField key="heart" label="最后心跳时间">
            <div style={{ display: "flex", gap: 6 }}>
              <SkInput placeholder="开始日期" /><span style={{ alignSelf: "center", color: "#bfbfbf" }}>→</span><SkInput placeholder="结束日期" />
            </div>
          </IoField>,
          <IoField key="sub" label="子系统"><IotSelect placeholder="请选择子系统" options={SUBSYSTEMS} /></IoField>,
          <IoField key="proto" label="设备对接协议"><IotSelect placeholder="请选择设备对接协议" options={["MQTT", "HTTP", "GB28181"]} /></IoField>,
          <IoField key="cat" label="设备分类"><IotSelect placeholder="请选择设备分类" options={["烟感", "门禁", "摄像头", "电表"]} /></IoField>,
          <IoField key="model" label="设备型号"><IotSelect placeholder="请选择设备型号" options={["JTY-GD", "HK-100", "M1"]} /></IoField>,
        ]}
      />
      <IotStats
        items={[
          { label: "设备总数", value: 0, icon: "org-menu-shebeixunjian" },
          { label: "设备在线数", value: 0, tone: "orange", icon: "org-menu-wulianwang" },
          { label: "设备离线数", value: 0, tone: "pink", icon: "org-menu-wulianwang" },
          { label: "设备告警数", value: 0, tone: "green", icon: "org-menu-anfangxungeng" },
          { label: "设备子系统数", value: 0, icon: "org-menu-kongjian" },
        ]}
      />
      <IotListCard
        title="设备列表信息"
        actions={<><SkButton>刷新</SkButton><SkButton>更多 ⌄</SkButton></>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "sn", title: "设备序列号" },
          { key: "n", title: "设备名称" },
          { key: "s", title: "子系统名称" },
          { key: "c", title: "设备分类" },
          { key: "m", title: "设备厂商/型号" },
          { key: "pr", title: "对接协议" },
          { key: "o", title: "设备在线状态" },
          { key: "r", title: "设备运行状态" },
          { key: "h", title: "最后心跳时间" },
          { key: "a", title: "告警状态" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function AlarmList() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={6}
        fields={[
          <IoField key="sn" label="设备序列号"><SkInput placeholder="请输入设备序列号" /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
          <IoField key="s" label="子系统"><IotSelect placeholder="请选择子系统" options={SUBSYSTEMS} /></IoField>,
          <IoField key="e" label="告警事件"><IotSelect placeholder="请选择告警事件" options={["设备离线", "压力超限", "液位超限", "温度超限"]} /></IoField>,
          <IoField key="l" label="告警级别"><IotSelect placeholder="请选择告警级别" options={LEVELS} /></IoField>,
          <IoField key="t" label="告警时间">
            <div style={{ display: "flex", gap: 6 }}>
              <SkInput placeholder="开始日期" /><span style={{ alignSelf: "center", color: "#bfbfbf" }}>→</span><SkInput placeholder="结束日期" />
            </div>
          </IoField>,
          <IoField key="w" label="处理方式"><IotSelect placeholder="请选择处理方式" options={["自动处理", "人工处理"]} /></IoField>,
          <IoField key="st" label="状态"><IotSelect placeholder="请选择状态" options={STATUS_OPTIONS} /></IoField>,
        ]}
      />
      <IotStats
        items={[
          { label: "今日告警数", value: 0, sub: "本月：0", tone: "green", icon: "org-menu-riqishiqu" },
          { label: "今日已处理数", value: 0, sub: "本月：0", tone: "red", icon: "org-menu-shebeixunjian" },
          { label: "告警总数", value: 0, tone: "purple", icon: "org-menu-anfangxungeng" },
          { label: "待确认数", value: 0, tone: "orange", icon: "org-menu-daibanshixiang" },
          { label: "处理中数", value: 0, tone: "cyan", icon: "org-menu-yunyingguanli" },
          { label: "已处理数", value: 0, tone: "green", icon: "org-menu-shebeixunjian" },
        ]}
      />
      <IotListCard
        title="告警列表信息"
        actions={<><SkButton>刷新</SkButton><SkButton onClick={() => setOpen(true)}>告警设置</SkButton><SkButton>更多 ⌄</SkButton></>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "sn", title: "设备序列号" },
          { key: "n", title: "设备名称" },
          { key: "s", title: "子系统名称" },
          { key: "l", title: "告警级别" },
          { key: "e", title: "告警事件" },
          { key: "c", title: "告警内容" },
          { key: "t", title: "告警时间" },
          { key: "ct", title: "确认时间" },
          { key: "w", title: "处理方式" },
          { key: "ft", title: "完成时间" },
          { key: "st", title: "状态" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <AlarmSettingsDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function AlarmSettingsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState(0);
  const [addOpen, setAddOpen] = useState(false);
  return (
    <SkDrawer open={open} title="告警设置" width={1180} onClose={onClose}>
      <IotTabsLine
        items={["确认通知配置", "上报工单配置", "设备离线告警配置"]}
        active={tab}
        onChange={(index) => setTab(index)}
      />
      <div style={{ padding: "0 4px 20px" }}>
        <IotSearch
          columns={3}
          fields={[
            <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS.slice(1)} /></IoField>,
            <IoField key="s" label="子系统"><IotSelect placeholder="请选择子系统" options={SUBSYSTEMS} /></IoField>,
            ...(tab !== 1
              ? [<IoField key="l" label="告警级别"><IotSelect placeholder="请选择告警级别" options={LEVELS} /></IoField>]
              : []),
          ]}
        />
        {tab === 0 ? (
          <IotListCard
            title="确认通知信息"
            actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setAddOpen(true)}>+ 新增</SkButton></>}
            columns={[
              { key: "p", title: "所属项目" },
              { key: "s", title: "子系统名称" },
              { key: "c", title: "设备分类" },
              { key: "l", title: "告警级别" },
              { key: "d", title: "负责部门/岗位" },
              { key: "cc", title: "抄送部门/岗位" },
              { key: "op", title: "操作" },
            ]}
          />
        ) : tab === 1 ? (
          <IotListCard
            title="上报工单配置信息"
            actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setAddOpen(true)}>+ 新增</SkButton></>}
            columns={[
              { key: "p", title: "所属项目" },
              { key: "s", title: "子系统名称" },
              { key: "c", title: "设备分类" },
              { key: "t", title: "工单类目" },
              { key: "a", title: "自动上报工单" },
              { key: "op", title: "操作" },
            ]}
          />
        ) : (
          <IotListCard
            title="设备离线告警配置信息"
            actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setAddOpen(true)}>+ 新增</SkButton></>}
            columns={[
              { key: "p", title: "所属项目" },
              { key: "s", title: "子系统名称" },
              { key: "c", title: "设备分类" },
              { key: "l", title: "告警级别" },
              { key: "se", title: "告警敏感度" },
              { key: "op", title: "操作" },
            ]}
          />
        )}
      </div>
      <AlarmSettingDialog
        open={addOpen}
        tab={tab}
        onClose={() => setAddOpen(false)}
        onOk={() => setAddOpen(false)}
      />
    </SkDrawer>
  );
}

function AlarmSettingDialog({
  open,
  tab,
  onClose,
  onOk,
}: {
  open: boolean;
  tab: number;
  onClose: () => void;
  onOk: () => void;
}) {
  const title = tab === 0 ? "确认通知-新增" : tab === 1 ? "上报工单配置-新增" : "设备离线告警配置-新增";
  return (
    <IotFormDialog open={open} title={title} onClose={onClose} onSubmit={onOk} width={640}>
      <IotFormGrid>
        <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS.slice(1)} /></IoField>
        <IoField label="所属子系统" required><IotSelect placeholder="请选择" options={SUBSYSTEMS} /></IoField>
        <IoField label="设备分类"><IotSelect placeholder="请选择" options={["烟感", "门禁", "摄像头"]} /></IoField>
        {tab !== 1 ? (
          <IoField label="告警级别"><IotSelect placeholder="请选择" options={LEVELS} /></IoField>
        ) : (
          <IoField label="工单类目" required><IotSelect placeholder="请选择" options={["维修", "保养", "巡检"]} /></IoField>
        )}
        {tab === 0 ? (
          <>
            <IoField label="负责部门/岗位" required><SkInput placeholder="请选择人员" /></IoField>
            <IoField label="抄送部门/岗位"><SkInput placeholder="请选择人员" /></IoField>
          </>
        ) : tab === 1 ? (
          <IoField label="自动上报工单" required><SkSwitch defaultChecked={false} /></IoField>
        ) : (
          <>
            <IoField label="告警敏感度" required>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                连续离线 <SkInput defaultValue="1" /> 次告警
              </div>
            </IoField>
            <IoField label="设备恢复是否转误报" required>
              <IotSelect placeholder="不转误报" options={["不转误报", "转误报"]} defaultValue="不转误报" />
            </IoField>
          </>
        )}
      </IotFormGrid>
    </IotFormDialog>
  );
}

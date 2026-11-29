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

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const PARKS = ["智慧园区停车场", "测试项目停车场"];

export const PARK_MENU: IotMenuItem[] = [
  { name: "数据概览" },
  {
    name: "岗亭/监控",
    children: [
      { name: "云端岗亭", external: true },
      { name: "车场监控", external: true },
    ],
  },
  {
    name: "车场管理",
    children: [
      { name: "车场列表" },
      { name: "计费规则" },
      { name: "相机管理" },
      { name: "车道管理" },
      { name: "异常记录" },
    ],
  },
  {
    name: "车辆管理",
    children: [
      { name: "车辆列表" },
      { name: "月租车辆" },
      { name: "储值车辆" },
      { name: "内部车辆" },
      { name: "登记临时车辆" },
      { name: "黑名单管理" },
    ],
  },
  {
    name: "停车管理",
    children: [
      { name: "入场记录" },
      { name: "出场记录" },
      { name: "在场车辆" },
      { name: "抓拍记录" },
    ],
  },
  {
    name: "订单管理",
    children: [
      { name: "临停订单" },
      { name: "月租订单" },
      { name: "储值订单" },
      { name: "抵扣记录" },
    ],
  },
  {
    name: "优惠券管理",
    children: [
      { name: "储值商户" },
      { name: "买券商户" },
      { name: "购券流水" },
      { name: "优惠券记录" },
    ],
  },
  {
    name: "统计分析",
    children: [
      { name: "收费员日报" },
      { name: "收费员月报" },
      { name: "停车场日报" },
      { name: "停车场月报" },
    ],
  },
  {
    name: "智能硬件",
    children: [
      { name: "数据看板", external: true },
      { name: "车位相机" },
      { name: "地磁管理" },
      { name: "指示灯管理" },
      { name: "灯光管理" },
      { name: "摄像头管理" },
    ],
  },
  {
    name: "系统设置",
    children: [
      { name: "管理员列表" },
      { name: "免费原因" },
      { name: "线下收款方式" },
      { name: "显屏规则" },
    ],
  },
];

export function ParkPage() {
  const [active, setActive] = useState("数据概览");

  const navigate = (name: string) => {
    if (name === "云端岗亭") {
      window.open("/orgs/iot/park-gate", "_blank", "noopener");
      return;
    }
    if (name === "车场监控") {
      window.open("/orgs/iot/park-monitor", "_blank", "noopener");
      return;
    }
    if (name === "数据看板") {
      window.open("/orgs/iot/park-screen", "_blank", "noopener");
      return;
    }
    setActive(name);
  };

  return (
    <div className="io-page">
      <IotSidebar
        brand="智慧停车场"
        icon="org-menu-cheweifangtaitu"
        items={PARK_MENU}
        active={active}
        onChange={navigate}
      />
      <section className="io-main">{renderParkPage(active)}</section>
    </div>
  );
}

function renderParkPage(active: string) {
  switch (active) {
    case "数据概览":
      return <ParkDashboard />;
    case "车场列表":
      return <ParkList />;
    case "计费规则":
      return <FeeRules />;
    case "相机管理":
      return <CameraManage />;
    case "车道管理":
      return <LaneManage />;
    case "异常记录":
      return <ExceptionRecords />;
    case "车辆列表":
    case "月租车辆":
    case "储值车辆":
    case "内部车辆":
    case "登记临时车辆":
    case "黑名单管理":
      return <VehicleList mode={active} />;
    case "入场记录":
      return <EntryRecords />;
    case "出场记录":
      return <ExitRecords />;
    case "在场车辆":
      return <InParkVehicles />;
    case "抓拍记录":
      return <CaptureRecords />;
    case "临停订单":
    case "月租订单":
    case "储值订单":
      return <OrderList mode={active} />;
    case "抵扣记录":
      return <DeductionRecords />;
    case "储值商户":
      return <MerchantList mode="储值商户" />;
    case "买券商户":
      return <MerchantList mode="买券商户" />;
    case "购券流水":
      return <CouponFlow />;
    case "优惠券记录":
      return <CouponRecords />;
    case "收费员日报":
    case "收费员月报":
      return <CollectorReport mode={active} />;
    case "停车场日报":
    case "停车场月报":
      return <ParkReport mode={active} />;
    case "车位相机":
      return <HardwarePage title="车位相机" action="新增相机" />
    case "地磁管理":
      return <HardwarePage title="地磁管理" action="新增设备" />
    case "指示灯管理":
      return <HardwarePage title="指示灯管理" action="新增设备" />
    case "灯光管理":
      return <HardwarePage title="灯光管理" action="添加灯光网关" />
    case "摄像头管理":
      return <HardwarePage title="摄像头管理" action="添加摄像头" />
    case "管理员列表":
      return <AdminList />;
    case "免费原因":
      return <FreeReasons />;
    case "线下收款方式":
      return <OfflinePayments />;
    case "显屏规则":
      return <ScreenRules />;
    default:
      return <ParkDashboard />;
  }
}

function ParkDashboard() {
  return (
    <div className="io-park-dash">
      <div className="io-park-stats">
        {[
          ["总收入", "¥0", "¥"],
          ["空车位（个）", "0", "P"],
          ["月卡会员（人）", "0", "★"],
          ["优惠券发放（张）", "0", "文"],
          ["访客总数（人）", "0", "人"],
        ].map(([label, value, icon]) => (
          <div key={label} className="io-park-stat">
            <div>
              <div className="label">{label}</div>
              <div className="value">{value}</div>
            </div>
            <div className="icon">{icon}</div>
          </div>
        ))}
      </div>
      <div className="io-park-grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", alignItems: "start" }}>
        <div className="io-panel">
          <div className="io-panel-title">今日收费汇总</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 280, gap: 8 }}>
            <div style={{ color: "rgba(0,0,0,.45)" }}>今日收费汇总</div>
            <div style={{ fontSize: 28 }}>¥0</div>
          </div>
        </div>
        <div className="io-panel">
          <div className="io-panel-title">在线设备</div>
          <div style={{ padding: 12 }}>
            <table className="sk-table">
              <thead><tr><th>状态</th><th>名称</th><th>云平台消息</th></tr></thead>
              <tbody><tr><td colSpan={3}><div className="io-chart-empty" style={{ height: 240 }}>暂无数据</div></td></tr></tbody>
            </table>
          </div>
        </div>
        <div className="io-panel">
          <div className="io-panel-title">今日收费排行</div>
          <div className="io-chart-empty" style={{ height: 300 }} />
        </div>

        <div className="io-panel">
          <div className="io-panel-title">进出车辆统计</div>
          <div style={{ padding: "12px 18px", display: "grid", gap: 18 }}>
            {[["今日入场车辆", "0", "#55b6f3"], ["今日离场车辆", "0", "#f8b551"], ["今日在场车辆", "0", "#4fd0b5"]].map(([label, value, color]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ flex: "0 0 100px", color: "rgba(0,0,0,.65)" }}>{label}</span>
                <span style={{ flex: 1, height: 10, background: "#e8f2ff", borderRadius: 5, overflow: "hidden" }}>
                  <span style={{ display: "block", width: 12, height: "100%", background: color, borderRadius: 5 }} />
                </span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="io-panel">
          <div className="io-panel-title">入场车辆信息</div>
          <table className="sk-table"><thead><tr><th>通道名称</th><th>时间</th><th>车牌号</th></tr></thead><tbody><tr><td colSpan={3}><div className="io-chart-empty" style={{ height: 200 }}>暂无数据</div></td></tr></tbody></table>
        </div>
        <div className="io-panel">
          <div className="io-panel-title">出场车辆信息</div>
          <table className="sk-table"><thead><tr><th>通道名称</th><th>时间</th><th>车牌号</th></tr></thead><tbody><tr><td colSpan={3}><div className="io-chart-empty" style={{ height: 200 }}>暂无数据</div></td></tr></tbody></table>
        </div>
      </div>
    </div>
  );
}

function ParkList() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="n" label="车场名称"><SkInput placeholder="请输入车场名称" /></IoField>,
        ]}
      />
      <IotListCard
        title="车场列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加车场</SkButton>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "n", title: "车场名称" },
          { key: "a", title: "车场区域" },
          { key: "c", title: "在场车辆数" },
          { key: "f", title: "免费车类型" },
          { key: "t", title: "临时车政策" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加车场" onClose={() => setOpen(false)} width={620}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>
          <IoField label="车场名称" required><SkInput placeholder="请输入车场名称" /></IoField>
          <IoField label="车场区域"><SkInput placeholder="请输入车场区域" /></IoField>
          <IoField label="免费车类型"><IotSelect placeholder="请选择免费车类型" options={["军警车", "新能源车", "无"]} /></IoField>
          <IoField label="临时车政策"><IotSelect placeholder="请选择临时车政策" options={["允许进入", "禁止进入"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function FeeRules() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="计费规则名称"><SkInput placeholder="请输入计费规则名称" /></IoField>,
        ]}
      />
      <IotListCard
        title="收费标准列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加收费标准</SkButton>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "收费标准名称" },
          { key: "t", title: "适用车辆类型" },
          { key: "e", title: "生效时间" },
          { key: "m", title: "月租每月费用" },
          { key: "f", title: "免费停车时长" },
          { key: "o", title: "免费出场时长" },
          { key: "w", title: "收费方式" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={open} title="添加收费标准" onClose={() => setOpen(false)} width={680}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>
          <IoField label="所属车场" required><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>
          <IoField label="收费标准名称" required><SkInput placeholder="请输入收费标准名称" /></IoField>
          <IoField label="适用车辆类型"><IotSelect placeholder="请选择车辆类型" options={["临时车", "月租车", "储值车", "内部车"]} /></IoField>
          <IoField label="生效时间"><SkInput placeholder="请选择生效时间" /></IoField>
          <IoField label="月租每月费用"><SkInput placeholder="请输入金额" /></IoField>
          <IoField label="免费停车时长"><SkInput placeholder="请输入分钟" /></IoField>
          <IoField label="免费出场时长"><SkInput placeholder="请输入分钟" /></IoField>
          <IoField label="收费方式"><IotSelect placeholder="请选择收费方式" options={["按次收费", "按时长收费"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function CameraManage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="t" label="出入口类型"><IotSelect placeholder="请选择出入口类型" options={["入口", "出口"]} /></IoField>,
          <IoField key="n" label="相机名称"><SkInput placeholder="请输入相机名称" /></IoField>,
        ]}
      />
      <IotListCard
        title="相机列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加相机</SkButton>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "相机名称" },
          { key: "s", title: "运行状态" },
          { key: "t", title: "出入口类型" },
          { key: "dt", title: "设备类型" },
          { key: "dn", title: "设备号" },
          { key: "h", title: "设备最后心跳时间" },
          { key: "m", title: "设备未读消息数" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={open} title="添加相机" onClose={() => setOpen(false)} width={620}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>
          <IoField label="所属车场" required><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>
          <IoField label="相机名称" required><SkInput placeholder="请输入相机名称" /></IoField>
          <IoField label="出入口类型" required><IotSelect placeholder="请选择出入口类型" options={["入口", "出口"]} /></IoField>
          <IoField label="设备类型"><IotSelect placeholder="请选择设备类型" options={["一体机", "抓拍机"]} /></IoField>
          <IoField label="设备号"><SkInput placeholder="请输入设备号" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function LaneManage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="车道名称"><SkInput placeholder="请输入车道名称" /></IoField>,
        ]}
      />
      <IotListCard
        title="车道列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加车道</SkButton>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "车道名称" },
          { key: "c", title: "相机管理" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加车道" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>
          <IoField label="所属车场" required><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>
          <IoField label="车道名称" required><SkInput placeholder="请输入车道名称" /></IoField>
          <IoField label="关联相机"><IotSelect placeholder="请选择相机" options={["入口相机01", "出口相机01"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function ExceptionRecords() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="c" label="所属相机"><IotSelect placeholder="请选择相机" options={["入口相机01", "出口相机01"]} /></IoField>,
          <IoField key="n" label="车牌号"><SkInput placeholder="请输入车牌号" /></IoField>,
        ]}
      />
      <IotListCard
        title="异常记录"
        columns={[
          { key: "park", title: "所属车场" },
          { key: "lane", title: "所属车道" },
          { key: "cam", title: "所属相机" },
          { key: "n", title: "车牌号" },
          { key: "d", title: "通行方向" },
          { key: "t", title: "通行时间" },
          { key: "e", title: "异常信息" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function VehicleList({ mode }: { mode: string }) {
  const [open, setOpen] = useState(false);
  const withExpire = mode === "车辆列表";
  return (
    <>
      <IotSearch
        columns={6}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="车牌号码"><SkInput placeholder="请输入车牌号码" /></IoField>,
          <IoField key="o" label="车主姓名"><SkInput placeholder="请输入车主姓名" /></IoField>,
          <IoField key="m" label="车主手机号"><SkInput placeholder="请输入车主手机号" /></IoField>,
          <IoField key="r" label="车辆备注"><SkInput placeholder="请输入车辆备注" /></IoField>,
          <IoField key="s" label="车辆状态"><IotSelect placeholder="请选择车辆状态" options={["正常", "禁用"]} /></IoField>,
          <IoField key="tag" label="车辆标签"><IotSelect placeholder="选择标签（匹配任一标签）" options={["VIP", "月租", "员工"]} /></IoField>,
          ...(withExpire ? [<IoField key="e" label="到期时间"><SkInput placeholder="请选择到期时间" /></IoField>] : []),
        ]}
      />
      <IotListCard
        title={mode === "车辆列表" ? "车辆列表" : mode}
        actions={<>{mode === "车辆列表" ? <SkButton variant="primary" onClick={() => setOpen(true)}>添加车辆</SkButton> : null}<SkButton>刷新</SkButton></>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "车牌号码" },
          { key: "o", title: "车主姓名" },
          { key: "m", title: "车主号码" },
          { key: "t", title: "车辆类型" },
          { key: "ct", title: "车辆收费类型" },
          { key: "b", title: "车辆余额" },
          { key: "d", title: "车辆详情" },
          { key: "s", title: "状态" },
          { key: "tag", title: "车辆标签" },
          { key: "r", title: "备注" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={open} title="添加车辆" onClose={() => setOpen(false)} width={660}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>
          <IoField label="所属车场" required><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>
          <IoField label="车牌号码" required><SkInput placeholder="请输入车牌号码" /></IoField>
          <IoField label="车主姓名"><SkInput placeholder="请输入车主姓名" /></IoField>
          <IoField label="车主手机号"><SkInput placeholder="请输入车主手机号" /></IoField>
          <IoField label="车辆类型"><IotSelect placeholder="请选择车辆类型" options={["小型车", "中型车", "大型车"]} /></IoField>
          <IoField label="车辆收费类型"><IotSelect placeholder="请选择收费类型" options={["临时车", "月租车", "储值车", "内部车"]} /></IoField>
          <IoField label="车辆标签"><IotSelect placeholder="请选择车辆标签" options={["VIP", "月租", "员工"]} /></IoField>
          <IoField label="车辆备注"><SkInput placeholder="请输入车辆备注" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function EntryRecords() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="车牌号码"><SkInput placeholder="请输入车牌号码" /></IoField>,
          <IoField key="c" label="入口相机"><IotSelect placeholder="请选择相机" options={["入口相机01", "入口相机02"]} /></IoField>,
          <IoField key="t" label="入场时间"><SkInput placeholder="请选择入场时间" /></IoField>,
        ]}
      />
      <IotListCard
        title="入场记录"
        actions={<><SkButton>手动入场</SkButton><SkButton>导出记录</SkButton></>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "车牌号" },
          { key: "o", title: "车主姓名" },
          { key: "m", title: "车主手机号" },
          { key: "t", title: "车辆类型" },
          { key: "e", title: "入口" },
          { key: "i", title: "入场时间" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function ExitRecords() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="车牌号码"><SkInput placeholder="请输入车牌号码" /></IoField>,
          <IoField key="c" label="出口相机"><IotSelect placeholder="请选择相机" options={["出口相机01", "出口相机02"]} /></IoField>,
          <IoField key="t" label="入场时间/出场时间"><SkInput placeholder="请选择时间" /></IoField>,
        ]}
      />
      <IotListCard
        title="出场记录"
        actions={<SkButton>导出记录</SkButton>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "车牌号" },
          { key: "o", title: "车主姓名" },
          { key: "m", title: "车主手机号" },
          { key: "t", title: "车辆类型" },
          { key: "e", title: "入口" },
          { key: "i", title: "入场时间" },
          { key: "x", title: "出口" },
          { key: "out", title: "出场时间" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function InParkVehicles() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="车牌号码"><SkInput placeholder="请输入车牌号码" /></IoField>,
        ]}
      />
      <IotListCard
        title="在场车辆"
        actions={<><SkButton>清理在场车辆</SkButton><SkButton>导出记录</SkButton></>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "所属车场" },
          { key: "n", title: "车牌号" },
          { key: "o", title: "车主姓名" },
          { key: "m", title: "车主手机号" },
          { key: "t", title: "车辆类型" },
          { key: "e", title: "入口" },
          { key: "i", title: "入场时间" },
          { key: "x", title: "出口" },
          { key: "out", title: "出场时间" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function CaptureRecords() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="停车场"><IotSelect placeholder="请选择停车场" options={PARKS} /></IoField>,
          <IoField key="lane" label="车道名称"><IotSelect placeholder="请选择车道" options={["入口车道01", "出口车道01"]} /></IoField>,
          <IoField key="cam" label="抓拍相机"><IotSelect placeholder="请选择抓拍相机" options={["入口相机01", "出口相机01"]} /></IoField>,
          <IoField key="n" label="车牌号"><SkInput placeholder="请输入车牌号" /></IoField>,
          <IoField key="d" label="行驶方向"><IotSelect placeholder="请选择行驶方向" options={["入场", "出场"]} /></IoField>,
          <IoField key="t" label="抓拍时间"><SkInput placeholder="请选择抓拍时间" /></IoField>,
        ]}
        actions={<><SkButton variant="primary">查 询</SkButton><SkButton>重 置</SkButton><SkButton>刷新</SkButton></>}
      />
      <div className="io-list-card">
        <div className="io-list-head"><strong>抓拍记录</strong></div>
        <div className="io-chart-empty" style={{ height: 380 }}>暂无数据</div>
      </div>
    </>
  );
}

function OrderList({ mode }: { mode: string }) {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="cam" label="相机"><IotSelect placeholder="请选择相机" options={["入口相机01", "出口相机01"]} /></IoField>,
          <IoField key="fee" label="收费标准"><IotSelect placeholder="请选择收费标准" options={["标准收费", "夜间收费"]} /></IoField>,
          <IoField key="n" label="车牌号码"><SkInput placeholder="请输入车牌号码" /></IoField>,
          <IoField key="no" label="订单号"><SkInput placeholder="请输入订单号" /></IoField>,
          <IoField key="s" label="订单状态"><IotSelect placeholder="已支付" options={["已支付", "未支付", "已退款"]} defaultValue="已支付" /></IoField>,
          <IoField key="pt" label="支付时间"><SkInput placeholder="请选择支付时间" /></IoField>,
          <IoField key="tn" label="第三方订单号"><SkInput placeholder="请输入第三方订单号" /></IoField>,
          <IoField key="pm" label="支付方式"><IotSelect placeholder="请选择支付方式" options={["现金", "微信", "支付宝"]} /></IoField>,
        ]}
      />
      <IotListCard
        title={mode}
        actions={<SkButton>导出订单</SkButton>}
        columns={[
          { key: "p", title: "项目名称" },
          { key: "park", title: "车场名称" },
          { key: "n", title: "车牌号" },
          { key: "oi", title: "订单信息" },
          { key: "a", title: "金额（订单/实付）" },
          { key: "r", title: "退款金额" },
          { key: "s", title: "订单状态" },
          { key: "pt", title: "支付时间" },
          { key: "pm", title: "支付方式" },
          { key: "tn", title: "第三方订单号" },
          { key: "op2", title: "操作人" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function DeductionRecords() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="t" label="使用时间"><SkInput placeholder="请选择使用时间" /></IoField>,
          <IoField key="n" label="车牌号"><SkInput placeholder="请输入车牌号" /></IoField>,
          <IoField key="no" label="订单号"><SkInput placeholder="请输入订单号" /></IoField>,
        ]}
      />
      <IotListCard
        title="抵扣记录"
        actions={<SkButton>导 出</SkButton>}
        columns={[
          { key: "n", title: "车牌号" },
          { key: "c", title: "充电订单号" },
          { key: "no", title: "订单号" },
          { key: "t", title: "使用时间" },
          { key: "out", title: "出场时间" },
          { key: "ty", title: "减免类型" },
          { key: "a", title: "抵扣金额" },
          { key: "d", title: "抵扣时长（分钟）" },
          { key: "z", title: "折扣" },
        ]}
      />
    </>
  );
}

function MerchantList({ mode }: { mode: string }) {
  const isSaved = mode === "储值商户";
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="park" label="车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="商户名称"><SkInput placeholder="请输入商户名称" /></IoField>,
          <IoField key="m" label="商户手机号"><SkInput placeholder="请输入商户手机号" /></IoField>,
          <IoField key="c" label="优惠券类型"><IotSelect placeholder="请选择优惠券类型" options={["减免券", "折扣券", "免费券"]} /></IoField>,
        ]}
      />
      <IotListCard
        title={mode}
        actions={
          <>
            <SkButton>{isSaved ? "商户后台" : "优惠券设置"}</SkButton>
            {!isSaved ? <SkButton>商户后台</SkButton> : null}
            <SkButton variant="primary">添加商户</SkButton>
          </>
        }
        columns={[
          ...(isSaved ? [] : [{ key: "id", title: "商户ID" }]),
          { key: "park", title: "所属停车场" },
          { key: "n", title: "商户名称" },
          { key: "m", title: "商户手机号" },
          { key: "v", title: "券有效期" },
          { key: "e", title: "券过期处理方式" },
          { key: "l", title: "券使用叠加限制" },
          { key: "f", title: "固定码" },
          { key: "a", title: "自动发优惠券设置" },
          { key: "c", title: "优惠券" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function CouponFlow() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="n" label="商户名称"><SkInput placeholder="请输入商户名称" /></IoField>,
          <IoField key="c" label="优惠券名称"><SkInput placeholder="请输入优惠券名称" /></IoField>,
          <IoField key="t" label="优惠券类型"><IotSelect placeholder="请选择优惠券类型" options={["减免券", "折扣券", "免费券"]} /></IoField>,
          <IoField key="s" label="订单状态"><IotSelect placeholder="请选择订单状态" options={["已支付", "未支付"]} /></IoField>,
          <IoField key="pt" label="支付时间"><SkInput placeholder="请选择支付时间" /></IoField>,
        ]}
      />
      <IotListCard
        title="购券流水"
        columns={[
          { key: "p", title: "所属项目" },
          { key: "park", title: "车场名称" },
          { key: "m", title: "商户信息" },
          { key: "n", title: "优惠券名称" },
          { key: "t", title: "优惠券类型&面额" },
          { key: "a", title: "订单金额" },
          { key: "s", title: "订单状态" },
          { key: "pt", title: "支付时间" },
          { key: "pm", title: "支付方式" },
          { key: "tn", title: "第三方支付订单号" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function CouponRecords() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="park" label="车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="m" label="商户名称"><SkInput placeholder="请输入商户名称" /></IoField>,
          <IoField key="n" label="车牌号"><SkInput placeholder="请输入车牌号" /></IoField>,
          <IoField key="c" label="优惠券名称"><SkInput placeholder="请输入优惠券名称" /></IoField>,
          <IoField key="t" label="优惠券类型"><IotSelect placeholder="请选择优惠券类型" options={["减免券", "折扣券", "免费券"]} /></IoField>,
          <IoField key="s" label="优惠券状态"><IotSelect placeholder="请选择优惠券状态" options={["未使用", "已使用", "已过期"]} /></IoField>,
          <IoField key="pt" label="支付时间"><SkInput placeholder="请选择支付时间" /></IoField>,
        ]}
      />
      <IotListCard
        title="优惠券记录"
        actions={<SkButton>导出记录</SkButton>}
        columns={[
          { key: "p", title: "项目名称" },
          { key: "park", title: "停车场" },
          { key: "m", title: "商户名称" },
          { key: "n", title: "优惠券名称" },
          { key: "t", title: "优惠券类型&面额" },
          { key: "car", title: "车牌号" },
          { key: "ft", title: "发券时间" },
          { key: "it", title: "进场时间" },
          { key: "ot", title: "出场时间" },
          { key: "s", title: "优惠券状态" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function CollectorReport({ mode }: { mode: string }) {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="t" label="选择时间"><SkInput placeholder="请选择时间" /></IoField>,
          <IoField key="c" label="收费员"><IotSelect placeholder="请选择收费员" options={["王", "李"]} /></IoField>,
          <IoField key="e" label="电子结算"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="cash" label="现金结算"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="free" label="免费放行"><SkInput placeholder="请输入" /></IoField>,
        ]}
      />
      <IotListCard
        title={mode}
        actions={<SkButton>导出</SkButton>}
        columns={
          mode === "收费员日报"
            ? [
                { key: "c", title: "收费员" },
                { key: "a", title: "实收金额" },
                { key: "f", title: "免费放行" },
                { key: "cash", title: "现金结算" },
                { key: "t", title: "合计" },
              ]
            : [
                { key: "c", title: "收费员" },
                { key: "d", title: "日期" },
                { key: "a", title: "实收金额" },
                { key: "f", title: "免费放行" },
                { key: "cash", title: "现金结算" },
                { key: "t", title: "合计" },
              ]
        }
      />
    </>
  );
}

function ParkReport({ mode }: { mode: string }) {
  return (
    <>
      <IotSearch
        columns={6}
        fields={[
          <IoField key="t" label="选择时间"><SkInput placeholder="请选择时间" /></IoField>,
          <IoField key="park" label="所属车场"><IotSelect placeholder="请选择所属车场" options={PARKS} /></IoField>,
          <IoField key="cash" label="现金收入"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="e" label="电子收入"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="r" label="退款支出"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="s" label="储值消费"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="c" label="优惠券购券合计"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="et" label="电子合计金额"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="total" label="总收入"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="d" label="减免金额"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="f" label="免费金额"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="in" label="入场车次（辆）"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="out" label="出场车次（辆）"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="stay" label="滞留3天以上（辆）"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="no" label="无牌车滞留3天以上（辆）"><SkInput placeholder="请输入" /></IoField>,
        ]}
      />
      <IotListCard
        title={mode}
        actions={<SkButton>导出</SkButton>}
        columns={[
          { key: "park", title: "车场名称" },
          { key: "date", title: "日期" },
          { key: "cash", title: "现金收入" },
          { key: "e", title: "电子收入" },
          { key: "r", title: "退款支出" },
          { key: "s", title: "储值消费" },
          { key: "c", title: "优惠券购券合计" },
          { key: "et", title: "电子合计金额" },
          { key: "total", title: "总收入" },
          { key: "d", title: "减免金额" },
          { key: "f", title: "免费金额" },
          { key: "in", title: "入场车次（辆）" },
          { key: "out", title: "出场车次（辆）" },
          { key: "stay", title: "滞留3天以上（辆）" },
          { key: "no", title: "无牌车滞留3天以上（辆）" },
          { key: "a1", title: "出场结算" },
          { key: "a2", title: "月卡续费" },
          { key: "a3", title: "合计金额" },
          { key: "a4", title: "交易笔数" },
          { key: "b1", title: "场内预付" },
          { key: "b2", title: "出场结算" },
          { key: "b3", title: "月卡续费" },
          { key: "b4", title: "储值缴费" },
          { key: "b5", title: "合计金额" },
          { key: "b6", title: "交易笔数" },
          { key: "c1", title: "退款" },
          { key: "c2", title: "退款笔数" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function HardwarePage({ title, action }: { title: string; action: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {title === "车位相机" ? (
        <IotSearch
          columns={4}
          fields={[
            <IoField key="p" label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>,
            <IoField key="park" label="所属车场"><IotSelect placeholder="请选择" options={PARKS} /></IoField>,
            <IoField key="a" label="所属区域"><IotSelect placeholder="请选择" options={["A区", "B区"]} /></IoField>,
            <IoField key="n" label="相机名称"><SkInput placeholder="请输入相机名称" /></IoField>,
          ]}
        />
      ) : null}
      <IotListCard
        title={title}
        actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>{action}</SkButton></>}
        columns={title === "车位相机"
          ? [
              { key: "n", title: "相机名称" },
              { key: "p", title: "所属项目" },
              { key: "park", title: "所属车场" },
              { key: "a", title: "所属区域" },
              { key: "s", title: "状态" },
              { key: "op", title: "操作" },
            ]
          : [
              { key: "n", title: "设备名称" },
              { key: "no", title: "设备编号" },
              { key: "p", title: "所属项目" },
              { key: "s", title: "状态" },
              { key: "t", title: "最后心跳时间" },
              { key: "op", title: "操作" },
            ]}
      />
      <IotFormDialog open={open} title={action} onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="所属车场"><IotSelect placeholder="请选择" options={PARKS} /></IoField>
          <IoField label="所属区域"><IotSelect placeholder="请选择" options={["A区", "B区"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function AdminList() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="管理人员列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加人员</SkButton>}
        columns={[{ key: "n", title: "姓名" }, { key: "op", title: "操作" }]}
      />
      <IotFormDialog open={open} title="添加人员" onClose={() => setOpen(false)}>
        <IoField label="选择人员" required><SkInput placeholder="请输入姓名搜索" /></IoField>
      </IotFormDialog>
    </>
  );
}

function FreeReasons() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="免费原因"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加免费原因</SkButton>}
        columns={[
          { key: "n", title: "名称" },
          { key: "c", title: "使用次数" },
          { key: "s", title: "排序" },
          { key: "st", title: "状态" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加免费原因" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="名称" required><SkInput placeholder="请输入名称" /></IoField>
          <IoField label="排序"><SkInput placeholder="请输入排序" /></IoField>
          <IoField label="状态"><IotSelect placeholder="请选择状态" options={["启用", "停用"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function OfflinePayments() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="线下收款方式"
        actions={<><SkButton>刷 新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>新增收款方式</SkButton></>}
        columns={[
          { key: "n", title: "名称" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="新增收款方式" onClose={() => setOpen(false)}>
        <IoField label="收款方式名称" required><SkInput placeholder="请输入名称" /></IoField>
      </IotFormDialog>
    </>
  );
}

function ScreenRules() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="显屏规则"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加显屏规则</SkButton>}
        columns={[
          { key: "n", title: "规则名称" },
          { key: "t", title: "添加时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加显屏规则" onClose={() => setOpen(false)}>
        <IoField label="规则名称" required><SkInput placeholder="请输入规则名称" /></IoField>
      </IotFormDialog>
    </>
  );
}

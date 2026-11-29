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

const ROBOT_MENU: IotMenuItem[] = [
  { name: "机器人管理" },
  { name: "派件记录" },
  { name: "参数设置" },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];
const BUILDINGS = ["1号楼", "2号楼"];

export function RobotPage() {
  const [active, setActive] = useState("机器人管理");
  return (
    <div className="io-page">
      <IotSidebar brand="智能机器人" icon="org-menu-shebeixunjian" items={ROBOT_MENU} active={active} onChange={setActive} />
      <section className="io-main">
        {active === "机器人管理" ? <RobotDevices /> :
          active === "派件记录" ? <RobotDeliveries /> :
          <RobotParams />}
      </section>
    </div>
  );
}

function RobotDevices() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="s" label="设备状态"><IotSelect placeholder="请选择设备状态" options={["在线", "离线"]} /></IoField>,
          <IoField key="r" label="运行状态"><IotSelect placeholder="请选择运行状态" options={["空闲", "派件中", "充电中"]} /></IoField>,
          <IoField key="n" label="机器人名称"><SkInput placeholder="请输入机器人名称" /></IoField>,
        ]}
      />
      <IotListCard
        title="机器人列表"
        actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>+ 新增设备</SkButton><SkButton>更多 ⌄</SkButton></>}
        columns={[
          { key: "n", title: "机器人名称" },
          { key: "no", title: "序列号" },
          { key: "t", title: "设备类型" },
          { key: "p", title: "所属项目" },
          { key: "c", title: "舱位" },
          { key: "s", title: "设备状态" },
          { key: "r", title: "运行状态" },
          { key: "b", title: "电量" },
          { key: "lt", title: "最后通信时间" },
          { key: "at", title: "添加时间" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={open} title="新增设备" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="机器人名称" required><SkInput placeholder="请输入机器人名称" /></IoField>
          <IoField label="序列号" required><SkInput placeholder="请输入序列号" /></IoField>
          <IoField label="设备类型" required><IotSelect placeholder="请选择" options={["配送机器人", "清洁机器人"]} /></IoField>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="舱位"><SkInput placeholder="请输入舱位数" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function RobotDeliveries() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="s" label="状态"><IotSelect placeholder="请选择状态" options={["待派件", "派件中", "已完成"]} /></IoField>,
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="b" label="所属楼宇"><IotSelect placeholder="请选择所属楼宇" options={BUILDINGS} /></IoField>,
          <IoField key="r" label="机器人"><IotSelect placeholder="请选择机器人" options={["机器人01", "机器人02"]} /></IoField>,
          <IoField key="u" label="操作人员"><SkInput placeholder="请选择" /></IoField>,
          <IoField key="t" label="操作时间"><SkInput placeholder="请选择操作时间" /></IoField>,
          <IoField key="src" label="来源"><IotSelect placeholder="请选择来源" options={["APP", "小程序"]} /></IoField>,
          <IoField key="re" label="收件人员"><SkInput placeholder="请输入收件人员" /></IoField>,
          <IoField key="ph" label="收件人号码"><SkInput placeholder="请输入收件人号码" /></IoField>,
        ]}
      />
      <IotListCard
        title="派件记录"
        actions={<><SkButton>刷新</SkButton><SkButton>更多 ⌄</SkButton></>}
        columns={[
          { key: "re", title: "收件人员" },
          { key: "ph", title: "收件人号码" },
          { key: "ad", title: "收件人地址" },
          { key: "t", title: "收件时间" },
          { key: "r", title: "派件机器人/舱位" },
          { key: "ot", title: "操作时间" },
          { key: "u", title: "操作人员" },
          { key: "src", title: "来源" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function RobotParams() {
  const [editing, setEditing] = useState(false);
  return (
    <div style={{ padding: 16 }}>
      <div className="io-list-card" style={{ margin: 0 }}>
        <div className="io-list-head">
          <strong>普渡</strong>
          <SkButton onClick={() => setEditing((value) => !value)}>{editing ? "保 存" : "修改"}</SkButton>
        </div>
        <div style={{ padding: "10px 18px 24px", lineHeight: "34px", color: "rgba(0,0,0,.65)" }}>
          <div>hostAddr：{editing ? <SkInput defaultValue="https://open-platform.pudutech.com" /> : "https://open-platform.pudutech.com"}</div>
          <div>appId：{editing ? <SkInput placeholder="请输入 appId" /> : "--"}</div>
          <div>appSecret：{editing ? <SkInput placeholder="请输入 appSecret" /> : "--"}</div>
          <div>CallbackCode：{editing ? <SkInput placeholder="请输入 CallbackCode" /> : "--"}</div>
        </div>
      </div>
    </div>
  );
}

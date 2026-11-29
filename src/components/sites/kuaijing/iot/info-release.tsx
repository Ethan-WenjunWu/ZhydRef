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

const INFO_MENU: IotMenuItem[] = [
  { name: "设备管理" },
  { name: "节目单管理" },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];

export function InfoReleasePage() {
  const [active, setActive] = useState("设备管理");
  return (
    <div className="io-page">
      <IotSidebar brand="信息发布" icon="org-menu-xiaoxi" items={INFO_MENU} active={active} onChange={setActive} />
      <section className="io-main">{active === "设备管理" ? <InfoDevices /> : <InfoPrograms />}</section>
    </div>
  );
}

function InfoDevices() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={3}
        fields={[
          <IoField key="s" label="状态"><IotSelect placeholder="请选择状态" options={["在线", "离线"]} /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>,
          <IoField key="r" label="显示比例"><IotSelect placeholder="请选择显示比例" options={["16:9", "4:3", "9:16"]} /></IoField>,
        ]}
      />
      <IotListCard
        title="设备信息列表"
        actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>+ 添加</SkButton></>}
        columns={[
          { key: "n", title: "设备名称" },
          { key: "p", title: "所属项目" },
          { key: "r", title: "显示比例" },
          { key: "prog", title: "当前节目单" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加设备" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="显示比例" required><IotSelect placeholder="请选择" options={["16:9", "4:3", "9:16"]} /></IoField>
          <IoField label="设备编号"><SkInput placeholder="请输入设备编号" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function InfoPrograms() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="s" label="状态"><IotSelect placeholder="请选择状态" options={["已发布", "未发布"]} /></IoField>,
          <IoField key="d" label="发布设备"><IotSelect placeholder="请选择发布设备" options={["设备01", "设备02"]} /></IoField>,
          <IoField key="t" label="创建时间"><SkInput placeholder="请选择创建时间" /></IoField>,
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择所属项目" options={PROJECTS} /></IoField>,
          <IoField key="n" label="节目单名称"><SkInput placeholder="请输入节目单名称" /></IoField>,
          <IoField key="r" label="显示比例"><IotSelect placeholder="请选择显示比例" options={["16:9", "4:3", "9:16"]} /></IoField>,
        ]}
      />
      <IotListCard
        title="节目单信息列表"
        actions={<><SkButton>刷新</SkButton><SkButton variant="primary" onClick={() => setOpen(true)}>+ 添加</SkButton></>}
        columns={[
          { key: "n", title: "节目单名称" },
          { key: "v", title: "当前版本" },
          { key: "p", title: "所属项目" },
          { key: "r", title: "显示比例" },
          { key: "s", title: "状态" },
          { key: "d", title: "当前发布设备" },
          { key: "t", title: "创建时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加节目单" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="节目单名称" required><SkInput placeholder="请输入节目单名称" /></IoField>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="显示比例" required><IotSelect placeholder="请选择" options={["16:9", "4:3", "9:16"]} /></IoField>
          <IoField label="发布设备"><IotSelect placeholder="请选择" options={["设备01", "设备02"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

"use client";

import { useState } from "react";

import { SkButton, SkInput } from "../app/SettingsUI";
import { IoField, IotFormDialog, IotFormGrid, IotListCard, IotSelect } from "./common";

export function AirQualityPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="io-page">
      <section className="io-main">
        <IotListCard
          title="设备列表"
          actions={<SkButton variant="primary" onClick={() => setOpen(true)}>新增设备</SkButton>}
          columns={[
            { key: "n", title: "名称" },
            { key: "t", title: "设备类型" },
            { key: "l", title: "所在位置" },
            { key: "sn", title: "设备序列号" },
            { key: "h", title: "最后心跳时间" },
            { key: "op", title: "操作" },
          ]}
        />
      </section>
      <IotFormDialog open={open} title="新增设备" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="设备类型" required><IotSelect placeholder="请选择" options={["空气质量监测仪", "温湿度传感器"]} /></IoField>
          <IoField label="所在位置" required><SkInput placeholder="请输入所在位置" /></IoField>
          <IoField label="设备序列号" required><SkInput placeholder="请输入设备序列号" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </div>
  );
}

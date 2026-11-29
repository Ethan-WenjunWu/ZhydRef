"use client";

import { useState } from "react";

import { SkButton, SkDrawer, SkInput } from "../app/SettingsUI";
import {
  IoField,
  IotFormDialog,
  IotFormGrid,
  IotRadioRow,
  IotSectionTitle,
} from "./common";

export function FaceAccessPage() {
  const [paramOpen, setParamOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="io-page">
      <section className="io-main">
        <div className="io-page-head">
          <strong>设备列表 (<span style={{ color: "#2f7bf5" }}>今日出入次数 0 次</span>)</strong>
          <div className="io-toolbar-actions">
            <SkButton onClick={() => setParamOpen(true)}>参数配置</SkButton>
            <SkButton variant="primary" onClick={() => setAddOpen(true)}>+ 添加设备</SkButton>
          </div>
        </div>
        <div className="io-list-card" style={{ marginTop: 0, border: 0 }}>
          <table className="sk-table">
            <thead>
              <tr>
                {["项目名称", "安装位置", "设备名称", "设备类型", "设备方向", "测温功能", "IC卡", "最后心跳时间", "一键开门", "操作"].map((th) => (
                  <th key={th}>{th}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={10}>
                  <div className="io-chart-empty" style={{ height: 320 }}>暂无数据</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SkDrawer open={paramOpen} title="参数配置" width={520} onClose={() => setParamOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setParamOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={() => setParamOpen(false)}>保 存</SkButton>
          </>
        }
      >
        <div style={{ padding: "10px 0", fontSize: 15 }}>海康（云眸内部应用）</div>
        <div style={{ display: "grid", gap: 16 }}>
          <IoField label="Client Id"><SkInput placeholder="请输入" /></IoField>
          <IoField label="Client Secret"><SkInput placeholder="请输入" /></IoField>
        </div>
      </SkDrawer>

      <IotFormDialog open={addOpen} title="添加设备" onClose={() => setAddOpen(false)} width={920}>
        <IotSectionTitle>基础信息</IotSectionTitle>
        <IotFormGrid cols={3}>
          <IoField label="安装位置" required><SkInput placeholder="请选择位置" /></IoField>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="设备序列号" required><SkInput placeholder="请输入" /></IoField>
          <IoField label="使用场景" required><SkInput placeholder="请选择使用场景" /></IoField>
          <IoField label="设备类型" required><SkInput placeholder="请选择设备类型" /></IoField>
          <IoField label="NFC标签序列号"><SkInput placeholder="请输入" /></IoField>
          <IoField label="第三方对接标识"><SkInput placeholder="请输入第三方对接标识，可以为空" /></IoField>
          <IoField label="设备mac地址"><SkInput placeholder="请输入设备mac地址" /></IoField>
        </IotFormGrid>
        <IotSectionTitle>功能设置</IotSectionTitle>
        <IotFormGrid cols={3}>
          <IotRadioRow label="是否拥有人脸功能" name="face" options={["有", "没有"]} />
          <IotRadioRow label="设备安装方向" name="dir" options={["进入", "出门"]} />
          <IotRadioRow label="是否有测温功能" name="temp" options={["有", "没有"]} defaultValue="没有" />
          <IotRadioRow label="是否有IC卡功能" name="ic" options={["有", "没有"]} defaultValue="没有" />
          <IotRadioRow label="是否有身份证识别功能" name="idcard" options={["有", "没有"]} defaultValue="没有" />
          <IotRadioRow label="是否拥有密码功能" name="pwd" options={["有", "没有"]} defaultValue="没有" />
          <IotRadioRow label="是否拥有二维码功能" name="qr" options={["有", "没有"]} defaultValue="没有" />
          <IotRadioRow label="是否拥有一键开门" name="open" options={["有", "没有"]} />
          <IoField label="人脸识别阈值"><SkInput placeholder="请输入人脸识别阈值" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </div>
  );
}

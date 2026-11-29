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

const CHARGER_MENU: IotMenuItem[] = [
  { name: "设备管理" },
  { name: "属性设置" },
  { name: "月卡管理" },
  { name: "月卡订单" },
  { name: "充电订单" },
  { name: "退款订单" },
  { name: "站点管理" },
  { name: "用户余额" },
  { name: "提现申请" },
  { name: "管理员设置" },
];

const PROJECTS = ["大连华安物业管理有限公司", "智慧园区", "测试项目"];

export function ChargerPage() {
  const [active, setActive] = useState("设备管理");
  return (
    <div className="io-page">
      <IotSidebar brand="智能充电桩" icon="org-menu-shoufukuan" items={CHARGER_MENU} active={active} onChange={setActive} />
      <section className="io-main">
        {active === "设备管理" ? <ChargerDevices /> :
          active === "属性设置" ? <ChargerAttrs /> :
          active === "月卡管理" ? <ChargerCards /> :
          active === "月卡订单" ? <ChargerCardOrders /> :
          active === "充电订单" ? <ChargerOrders /> :
          active === "退款订单" ? <ChargerRefunds /> :
          active === "站点管理" ? <ChargerSites /> :
          active === "用户余额" ? <ChargerBalances /> :
          active === "提现申请" ? <ChargerWithdraw /> :
          <ChargerAdmins />}
      </section>
    </div>
  );
}

function ChargerDevices() {
  const [addOpen, setAddOpen] = useState(false);
  const [paramOpen, setParamOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择设备所属项目" options={PROJECTS} /></IoField>,
          <IoField key="n" label="设备名称"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="no" label="编号"><SkInput placeholder="请输入" /></IoField>,
          <IoField key="t" label="设备类型"><IotSelect placeholder="请选择" options={["电瓶车充电桩", "汽车充电桩"]} /></IoField>,
          <IoField key="s" label="状态"><IotSelect placeholder="全部" options={["全部", "在线", "离线"]} defaultValue="全部" /></IoField>,
        ]}
      />
      <IotListCard
        title="设备列表"
        actions={<><SkButton variant="primary" onClick={() => setAddOpen(true)}>+ 添加设备</SkButton><SkButton onClick={() => setParamOpen(true)}>+ 参数设置</SkButton></>}
        columns={[
          { key: "no", title: "编号" },
          { key: "n", title: "设备名称" },
          { key: "t", title: "设备类型" },
          { key: "m", title: "工作模式" },
          { key: "p", title: "所属项目" },
          { key: "h", title: "设备最后心跳时间" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
      <IotFormDialog open={addOpen} title="添加设备" onClose={() => setAddOpen(false)}>
        <IotFormGrid>
          <IoField label="所属项目" required><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="设备名称" required><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="设备编号" required><SkInput placeholder="请输入设备编号" /></IoField>
          <IoField label="设备类型" required><IotSelect placeholder="请选择" options={["电瓶车充电桩", "汽车充电桩"]} /></IoField>
          <IoField label="SN编号"><SkInput placeholder="请输入SN编号" /></IoField>
          <IoField label="工作模式"><IotSelect placeholder="请选择" options={["按电量", "按时长", "按次"]} /></IoField>
        </IotFormGrid>
      </IotFormDialog>
      <IotFormDialog open={paramOpen} title="参数设置" onClose={() => setParamOpen(false)} okText="保 存">
        <IotFormGrid>
          <IoField label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>
          <IoField label="设备名称"><SkInput placeholder="请输入设备名称" /></IoField>
          <IoField label="功率上限"><SkInput placeholder="请输入功率上限" /></IoField>
          <IoField label="最大充电时长"><SkInput placeholder="请输入分钟" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

const ATTR_ROWS: [string, string][] = [
  ["1", "设置电瓶车充电消费标准"],
  ["9", "设置汽车充电消费标准"],
  ["2", "设置标准功率"],
  ["3", "设置上报功率参数"],
  ["4", "设置极限功率"],
  ["5", "设置最大充电时长"],
  ["6", "设置充满断电参数"],
  ["7", "设置空载断电参数"],
  ["8", "设置上报温度阈值"],
];

function ChargerAttrs() {
  const [open, setOpen] = useState(false);
  const [row, setRow] = useState("设置电瓶车充电消费标准");
  return (
    <>
      <div className="io-list-card" style={{ marginTop: 12 }}>
        <div className="io-list-head">
          <div className="io-toolbar-actions" style={{ flexWrap: "wrap" }}>
            {["设置电瓶车充电消费标准", "查看默认值", "设置汽车充电消费标准", "设置标准功率", "设置上报功率参数", "设置极限功率", "设置最大充电时长", "设置充满断电参数", "设置空载断电参数", "设置上报温度阈值"].map((item) => (
              <SkButton key={item} onClick={() => { setRow(item.replace(/^设置/, "")); setOpen(true); }}>{item}</SkButton>
            ))}
          </div>
        </div>
        <table className="sk-table">
          <thead><tr><th>编号</th><th>功能属性名称</th><th>操作</th></tr></thead>
          <tbody>
            {ATTR_ROWS.map(([no, name]) => (
              <tr key={no}>
                <td>{no}</td>
                <td>{name}</td>
                <td style={{ color: "#2f7bf5", cursor: "pointer" }} onClick={() => { setRow(name); setOpen(true); }}>查看默认值</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ padding: "10px 16px", color: "rgba(0,0,0,.45)", fontSize: 13 }}>总数: 9 个　1　10 条/页</div>
      </div>
      <IotFormDialog open={open} title={row} onClose={() => setOpen(false)} okText="保 存">
        <IotFormGrid>
          <IoField label="属性值"><SkInput placeholder="请输入属性值" /></IoField>
          <IoField label="默认值"><SkInput placeholder="请输入默认值" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function ChargerCards() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="d" label="设备"><IotSelect placeholder="请选择" options={["充电桩01", "充电桩02"]} /></IoField>,
          <IoField key="n" label="月卡名称"><SkInput placeholder="请输入月卡名称" /></IoField>,
          <IoField key="no" label="编号"><SkInput placeholder="请输入编号" /></IoField>,
          <IoField key="s" label="状态"><IotSelect placeholder="全部" options={["全部", "启用", "停用"]} defaultValue="全部" /></IoField>,
        ]}
      />
      <IotListCard
        title="月卡列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加月卡</SkButton>}
        columns={[
          { key: "no", title: "编号" },
          { key: "d", title: "所属设备" },
          { key: "n", title: "月卡名称" },
          { key: "p", title: "月卡价格" },
          { key: "u", title: "使用次数" },
          { key: "t", title: "最后修改时间" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加月卡" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="所属设备" required><IotSelect placeholder="请选择" options={["充电桩01", "充电桩02"]} /></IoField>
          <IoField label="月卡名称" required><SkInput placeholder="请输入月卡名称" /></IoField>
          <IoField label="月卡价格" required><SkInput placeholder="请输入价格" /></IoField>
          <IoField label="使用次数" required><SkInput placeholder="请输入次数" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function ChargerCardOrders() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="no" label="订单号"><SkInput placeholder="请输入订单号" /></IoField>,
          <IoField key="u" label="用户"><SkInput placeholder="请输入用户" /></IoField>,
          <IoField key="m" label="手机号"><SkInput placeholder="请输入手机号" /></IoField>,
          <IoField key="d" label="设备"><IotSelect placeholder="请选择" options={["充电桩01", "充电桩02"]} /></IoField>,
          <IoField key="n" label="月卡名称"><SkInput placeholder="请输入月卡名称" /></IoField>,
          <IoField key="s" label="状态"><IotSelect placeholder="全部" options={["全部", "已完成", "已取消"]} defaultValue="全部" /></IoField>,
        ]}
      />
      <IotListCard
        title="月卡订单"
        columns={[
          { key: "no", title: "订单编号" },
          { key: "u", title: "用户" },
          { key: "m", title: "手机号" },
          { key: "n", title: "购买月卡名称" },
          { key: "p", title: "月卡价格" },
          { key: "t", title: "总次数" },
          { key: "u2", title: "使用次数" },
          { key: "r", title: "剩余次数" },
          { key: "ot", title: "下单时间" },
          { key: "s", title: "状态" },
          { key: "e", title: "截止日期" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function ChargerOrders() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="no" label="订单编号"><SkInput placeholder="请输入订单编号" /></IoField>,
          <IoField key="u" label="姓名"><SkInput placeholder="请输入姓名" /></IoField>,
          <IoField key="m" label="手机号"><SkInput placeholder="请输入手机号" /></IoField>,
          <IoField key="d" label="设备"><IotSelect placeholder="请选择" options={["充电桩01", "充电桩02"]} /></IoField>,
          <IoField key="tn" label="第三方订单号"><SkInput placeholder="请输入第三方订单号" /></IoField>,
          <IoField key="t" label="订单类型"><IotSelect placeholder="全部" options={["全部", "电瓶车", "汽车"]} defaultValue="全部" /></IoField>,
          <IoField key="s" label="状态"><IotSelect placeholder="全部" options={["全部", "已完成", "进行中"]} defaultValue="全部" /></IoField>,
          <IoField key="st" label="订单开始时间"><SkInput placeholder="请选择开始时间" /></IoField>,
        ]}
      />
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 28, padding: "0 16px 10px", color: "rgba(0,0,0,.65)" }}>
        <span>总计消费金额：<b>¥0.00</b></span>
        <span>总计消费电量：<b>0.00度</b></span>
        <SkButton>导 出</SkButton>
      </div>
      <IotListCard
        title="充电订单"
        columns={[
          { key: "d", title: "设备名称" },
          { key: "s", title: "插座号" },
          { key: "u", title: "用户信息" },
          { key: "o", title: "订单信息" },
          { key: "a", title: "订单总金额" },
          { key: "f", title: "服务费" },
          { key: "e", title: "电费" },
          { key: "r", title: "退款金额" },
          { key: "c", title: "消费电量/时长" },
          { key: "st", title: "订单状态" },
          { key: "p", title: "支付方式" },
          { key: "t", title: "支付时间" },
          { key: "tn", title: "第三方订单号" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function ChargerRefunds() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="no" label="退款订单号"><SkInput placeholder="请输入退款订单号" /></IoField>,
          <IoField key="u" label="姓名"><SkInput placeholder="请输入姓名" /></IoField>,
          <IoField key="m" label="手机号"><SkInput placeholder="请输入手机号" /></IoField>,
          <IoField key="tn" label="第三方订单号"><SkInput placeholder="请输入第三方订单号" /></IoField>,
          <IoField key="t" label="退款类型"><IotSelect placeholder="全部" options={["全部", "全额退款", "部分退款"]} defaultValue="全部" /></IoField>,
          <IoField key="s" label="退款状态"><IotSelect placeholder="请选择" options={["待审核", "已退款", "已拒绝"]} /></IoField>,
        ]}
      />
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 16px 10px", color: "rgba(0,0,0,.65)" }}>
        退款总金额：<b>¥0.00</b>
      </div>
      <IotListCard
        title="退款订单"
        columns={[
          { key: "u", title: "用户信息" },
          { key: "o", title: "退款订单信息" },
          { key: "r", title: "退款失败原因" },
          { key: "a", title: "退款金额" },
          { key: "t", title: "退款时间" },
          { key: "why", title: "退款原因" },
          { key: "tn", title: "第三方订单号" },
          { key: "au", title: "审核信息" },
          { key: "rm", title: "备注" },
          { key: "op", title: "操作" },
        ]}
        className="io-inner-table"
      />
    </>
  );
}

function ChargerSites() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IotListCard
        title="站点列表"
        actions={<SkButton variant="primary" onClick={() => setOpen(true)}>添加站点</SkButton>}
        columns={[
          { key: "no", title: "编号" },
          { key: "n", title: "站点名称" },
          { key: "p", title: "客服电话" },
          { key: "t", title: "营业时间" },
          { key: "b", title: "最小使用余额" },
          { key: "l", title: "最后使用时间" },
          { key: "op", title: "操作" },
        ]}
      />
      <IotFormDialog open={open} title="添加站点" onClose={() => setOpen(false)}>
        <IotFormGrid>
          <IoField label="站点名称" required><SkInput placeholder="请输入站点名称" /></IoField>
          <IoField label="客服电话"><SkInput placeholder="请输入客服电话" /></IoField>
          <IoField label="营业时间"><SkInput placeholder="请输入营业时间" /></IoField>
          <IoField label="最小使用余额"><SkInput placeholder="请输入最小使用余额" /></IoField>
        </IotFormGrid>
      </IotFormDialog>
    </>
  );
}

function ChargerBalances() {
  return (
    <>
      <IotSearch
        columns={5}
        fields={[
          <IoField key="p" label="所属项目"><IotSelect placeholder="请选择" options={PROJECTS} /></IoField>,
          <IoField key="n" label="姓名"><SkInput placeholder="请输入姓名" /></IoField>,
          <IoField key="m" label="手机号"><SkInput placeholder="请输入手机号" /></IoField>,
          <IoField key="pc" label="物理卡号"><SkInput placeholder="请输入物理卡号" /></IoField>,
          <IoField key="lc" label="逻辑卡号"><SkInput placeholder="请输入逻辑卡号" /></IoField>,
          <IoField key="o" label="充值订单号"><SkInput placeholder="请输入充值订单号" /></IoField>,
          <IoField key="to" label="充值第三方订单号"><SkInput placeholder="请输入充值第三方订单号" /></IoField>,
        ]}
      />
      <IotListCard
        title="用户余额列表"
        actions={<><SkButton>绑定卡号</SkButton><SkButton>提现须知</SkButton></>}
        columns={[
          { key: "p", title: "所属项目" },
          { key: "n", title: "姓名" },
          { key: "m", title: "手机号" },
          { key: "s", title: "站点名称" },
          { key: "pc", title: "物理卡号" },
          { key: "lc", title: "逻辑卡号" },
          { key: "b", title: "钱包余额" },
          { key: "op", title: "操作" },
        ]}
      />
    </>
  );
}

function ChargerWithdraw() {
  return (
    <>
      <IotSearch
        columns={4}
        fields={[
          <IoField key="no" label="提现单号"><SkInput placeholder="请输入提现单号" /></IoField>,
          <IoField key="n" label="申请人"><SkInput placeholder="请输入申请人" /></IoField>,
          <IoField key="t" label="申请时间"><SkInput placeholder="请选择申请时间" /></IoField>,
          <IoField key="ty" label="退款类型"><IotSelect placeholder="全部" options={["全部", "微信", "支付宝"]} defaultValue="全部" /></IoField>,
        ]}
      />
      <IotListCard
        title="申请提现列表"
        columns={[
          { key: "no", title: "提现单号" },
          { key: "n", title: "申请人" },
          { key: "m", title: "手机号" },
          { key: "a", title: "申请金额" },
          { key: "t", title: "申请时间" },
          { key: "why", title: "申请原因" },
          { key: "s", title: "状态" },
          { key: "op", title: "操作" },
        ]}
      />
    </>
  );
}

function ChargerAdmins() {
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

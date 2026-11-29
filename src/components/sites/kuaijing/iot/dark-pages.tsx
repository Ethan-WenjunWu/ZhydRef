"use client";

import { useEffect, useState } from "react";

import { SpriteIcon } from "../app/icons";
import "./iot.css";

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const initial = window.setTimeout(() => setNow(new Date()), 0);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, []);
  return now;
}

function DarkEmpty({ text = "暂无数据" }: { text?: string }) {
  return (
    <div className="io-screen-empty">
      <div className="box" />
      <span>{text}</span>
    </div>
  );
}

export function ParkGatePage() {
  const [selectOpen, setSelectOpen] = useState(true);
  const [lane, setLane] = useState("");
  const [park, setPark] = useState("");

  return (
    <div className="io-standalone">
      <div className="io-kiosk">
        <aside className="io-kiosk-left">
          <div className="io-kiosk-head">
            <button type="button" className="io-kiosk-btn is-danger">交换班</button>
            <button type="button" className="io-kiosk-btn">设置 ⌄</button>
          </div>
          <div className="io-kiosk-section">
            <h4>当班收入</h4>
            <div className="io-kiosk-amount">¥0</div>
            <div className="io-kiosk-cols">
              <div>现金收入<b>0</b></div>
              <div>电子收入<b>0</b></div>
            </div>
          </div>
          <div className="io-kiosk-section">
            <h4>剩余车位（个）</h4>
            <div className="io-kiosk-amount">--</div>
            <div className="io-kiosk-cols" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div>总车位数<b>--</b></div>
              <div>临时车辆<b>0</b></div>
              <div>固定车辆<b>0</b></div>
            </div>
          </div>
          <div style={{ marginTop: 18, borderTop: "1px solid rgba(45,120,180,.35)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "12px 4px", color: "#9fc7e6", fontSize: 13 }}>
              <span>车牌号</span><span>状态</span><span>通行时间</span>
            </div>
            <div className="io-screen-empty" style={{ height: 150 }}>
              <div className="box" />
              <span>暂无数据</span>
            </div>
          </div>
        </aside>

        <div className="io-kiosk-center">
          <div className="placeholder" style={{ height: "56%" }}>
            <SpriteIcon name="org-caozuo-wailian" style={{ fontSize: 48, opacity: 0.4 }} />
            <span>{lane ? `${park} / ${lane}` : "未选择车道"}</span>
          </div>
          <div className="io-kiosk-bottom">
            <div className="io-kiosk-cell">
              {[
                ["入场时间", "--"],
                ["出场时间", "--"],
                ["停车时长", "--"],
                ["车辆标签", "--"],
              ].map(([k, v]) => (
                <div className="io-kiosk-row" key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div className="io-kiosk-cell">
              {[
                ["停车费", "--"],
                ["已预付", "--"],
                ["已减免", "--"],
                ["车辆类型", "-- / --"],
              ].map(([k, v]) => (
                <div className="io-kiosk-row" key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div className="io-kiosk-cell" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div className="io-kiosk-row"><span>应收/实收</span><b>--</b></div>
                <div style={{ padding: "26px 0 12px", textAlign: "right", fontSize: 22 }}>
                  待缴金额 <span style={{ color: "#ff8a72" }}>¥--</span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                <button type="button" className="io-kiosk-action is-red">取消</button>
                <button type="button" className="io-kiosk-action is-green">免费放行</button>
                <button type="button" className="io-kiosk-action is-blue">现金收款</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectOpen ? (
        <div className="io-dark-modal-root">
          <div className="io-dark-modal" role="dialog" aria-modal="true">
            <div className="io-dark-modal-head">
              <span>请选择要管理的车道</span>
              <button type="button" onClick={() => setSelectOpen(false)} style={{ color: "#cfe8ff", background: "none", border: 0, cursor: "pointer", fontSize: 18 }}>×</button>
            </div>
            <div className="io-dark-modal-body">
              <div className="io-dark-field">
                <span>视频播放</span>
                <div style={{ display: "flex", gap: 18, color: "#cfe8ff", fontSize: 13 }}>
                  <label><input type="radio" name="video" defaultChecked /> 本地视频</label>
                  <label><input type="radio" name="video" /> 互联网视频</label>
                </div>
              </div>
              <div className="io-dark-field">
                <span>选择车场</span>
                <select className="io-dark-input" value={park} onChange={(event) => setPark(event.target.value)}>
                  <option value="">请选择所属车场</option>
                  <option value="智慧园区停车场">智慧园区停车场</option>
                  <option value="测试项目停车场">测试项目停车场</option>
                </select>
              </div>
              <div className="io-dark-field">
                <span>选择车道</span>
                <select className="io-dark-input" value={lane} onChange={(event) => setLane(event.target.value)}>
                  <option value="">请选择绑定车道</option>
                  <option value="入口车道01">入口车道01</option>
                  <option value="出口车道01">出口车道01</option>
                </select>
              </div>
            </div>
            <div className="io-dark-modal-foot">
              <button type="button" className="io-kiosk-btn" onClick={() => setSelectOpen(false)}>取 消</button>
              <button type="button" className="io-kiosk-btn" style={{ background: "#1677ff", borderColor: "#1677ff" }} onClick={() => setSelectOpen(false)}>确 认</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ParkMonitorPage() {
  const [open, setOpen] = useState(true);
  const [park, setPark] = useState("");
  return (
    <div className="io-standalone">
      <div style={{ minHeight: "100vh", background: "#000" }}>
        <div className="io-monitor-head">
          <div style={{ width: 120 }} />
          <div className="io-monitor-title">
            <SpriteIcon name="org-menu-cheweifangtaitu" style={{ color: "#2f9dff" }} />
            <span>车场监控</span>
            <span style={{ color: "#9fc7e6", fontSize: 14 }}>王（值班中 <span style={{ color: "#2f9dff" }}>⇄</span>）</span>
          </div>
          <button type="button" className="io-kiosk-btn" style={{ minWidth: 90 }}>切换相机</button>
        </div>
        <div className="io-monitor-body">
          <div className="io-screen-empty" style={{ color: "#4d6274" }}>
            <div className="box" style={{ borderColor: "#3e586d", width: 90, height: 68 }} />
            <span>暂无视频信号</span>
          </div>
        </div>
      </div>
      {open ? (
        <div className="io-dark-modal-root">
          <div className="io-dark-modal" role="dialog" aria-modal="true" style={{ width: 540 }}>
            <div className="io-dark-modal-head">
              <span>请选择要管理的车场</span>
              <button type="button" onClick={() => setOpen(false)} style={{ color: "#cfe8ff", background: "none", border: 0, cursor: "pointer", fontSize: 18 }}>×</button>
            </div>
            <div className="io-dark-modal-body">
              <div className="io-dark-field">
                <span>选择车场</span>
                <select className="io-dark-input" value={park} onChange={(event) => setPark(event.target.value)}>
                  <option value="">请选择所属车场</option>
                  <option value="智慧园区停车场">智慧园区停车场</option>
                  <option value="测试项目停车场">测试项目停车场</option>
                </select>
              </div>
            </div>
            <div className="io-dark-modal-foot">
              <button type="button" className="io-kiosk-btn" onClick={() => setOpen(false)}>取 消</button>
              <button type="button" className="io-kiosk-btn" style={{ background: "#1677ff", borderColor: "#1677ff" }} onClick={() => setOpen(false)}>确 认</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ParkScreenPage() {
  const now = useClock();
  const week = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const pad = (value: number) => String(value).padStart(2, "0");
  const time = now ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}` : "--:--:--";
  const date = now ? `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` : "";

  return (
    <div className="io-standalone">
      <div className="io-screen">
        <div className="io-screen-topline" />
        <div className="io-screen-header">
          <div className="io-screen-clock">
            <SpriteIcon name="org-menu-riqishiqu" style={{ fontSize: 22, color: "#59b7ff" }} />
            <div>
              <div className="time">{time}</div>
              <div className="date">{now ? week[now.getDay()] : ""} {date}</div>
            </div>
          </div>
          <div className="io-screen-title">智慧停车场数据大屏</div>
        </div>
        <div className="io-screen-grid">
          <div style={{ display: "grid", gap: 14 }}>
            <div className="io-screen-panel">
              <h3>车位使用率</h3>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, height: 150 }}>
                <div style={{ position: "relative", width: 110, height: 110, border: "12px solid rgba(35,183,255,.25)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "#fff" }}>
                  0
                </div>
                <div style={{ display: "grid", gap: 8, fontSize: 13, color: "#9fc7e6" }}>
                  <span><i className="io-screen-dot" style={{ background: "#2f9dff" }} />允许停车 0</span>
                  <span><i className="io-screen-dot" style={{ background: "#2fe0c0" }} />已停放车辆 0</span>
                  <span><i className="io-screen-dot" style={{ background: "#56b4ff" }} />状态未知 0</span>
                </div>
              </div>
              <div style={{ textAlign: "center", color: "#9fc7e6" }}>车位总数</div>
            </div>
            <div className="io-screen-panel">
              <h3>场地数据汇总</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["车场数量", "0"], ["区域数量", "0"], ["已使用车位", "0"], ["可使用车位", "0"]].map(([k, v], index) => (
                  <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "rgba(10,55,95,.7)", borderTop: `2px solid ${["#2f9dff", "#2fe0c0", "#f8b551", "#b6e04a"][index]}` }}>
                    <div>
                      <div style={{ color: "#9fc7e6", fontSize: 12 }}>{k}</div>
                      <div style={{ color: "#fff", fontSize: 24 }}>{v}</div>
                    </div>
                    <span style={{ color: "#2f9dff", fontSize: 22 }}>◎</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="io-screen-panel">
              <h3>车位概述</h3>
              <DarkEmpty />
            </div>
          </div>

          <div className="io-screen-panel" style={{ display: "flex", flexDirection: "column" }}>
            <h3>车位分布</h3>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -40, marginBottom: 10 }}>
              <select className="io-dark-input" style={{ width: 190, height: 34, background: "rgba(8,44,78,.9)", color: "#cfe8ff" }}>
                <option>车场名称/区域名称</option>
              </select>
            </div>
            <div style={{ flex: 1, minHeight: 440, background: "radial-gradient(circle at 50% 50%, rgba(20,82,140,.35), rgba(4,20,38,.85))", border: "1px solid rgba(40,120,190,.35)" }} />
            <div style={{ display: "flex", justifyContent: "center", gap: 18, paddingTop: 12, color: "#9fc7e6", fontSize: 12, flexWrap: "wrap" }}>
              {["已停放车辆", "禁止停车", "允许停车", "测温摄像头", "地磁设备"].map((item) => (
                <span key={item}><i className="io-screen-dot" style={{ background: "#2f9dff" }} />{item}</span>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gap: 14 }}>
            <div className="io-screen-panel">
              <h3>近七天车位占用趋势</h3>
              <div style={{ height: 230, display: "flex", alignItems: "flex-end", gap: 10, padding: "0 6px 8px", borderBottom: "1px solid rgba(70,150,210,.35)" }}>
                {["11-23", "11-24", "11-25", "11-26", "11-27", "11-28", "11-29"].map((day) => (
                  <div key={day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "#8fc4e8", fontSize: 11 }}>
                    <span style={{ width: 1, height: 120, background: "linear-gradient(180deg, rgba(47,157,255,.7), transparent)" }} />
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="io-screen-panel">
              <h3>最新温度预警</h3>
              <DarkEmpty />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

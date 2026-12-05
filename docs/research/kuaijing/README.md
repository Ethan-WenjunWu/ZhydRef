# 快鲸资产管理运营系统 — login, agreement, workbench, and settings clone

Source: `https://asset.kuaijingai.com/orgs/#/user/login?redirect=/index`
plus the documents it links to and the post-login `#/index` workbench.

Inspected 2026-11-27 in Chrome at 1280×760, 1440×900, 1920×1080, 2560×1177,
and 390×844 (DPR 3, mobile emulation).

## Route map

| Source URL | Local route | Owner files |
| --- | --- | --- |
| `/orgs/#/user/login?redirect=/index` | `/orgs` (canonical mirror), `/` (alias) | `src/app/orgs/page.tsx`, `src/app/page.tsx`, `src/components/sites/kuaijing/LoginPage.tsx` |
| `/orgs/#/index` | `/orgs/index` | `src/app/orgs/index/page.tsx`, `src/components/sites/kuaijing/app/AppShell.tsx`, `WorkbenchPage.tsx` |
| `/orgs/#/index` → 数据中心 left menu | `/orgs/data/<slug>` (19 routes) | `src/app/orgs/data/[slug]/page.tsx`, `app/DataShell.tsx`, `data/DataPages.tsx`, `data/*.tsx` |
| 数据可视化 submenu | `/datav` and `/datav/<slug>` (5 routes) | `src/app/datav/page.tsx`, `src/app/datav/[slug]/page.tsx`, `datav/DataVizScreen.tsx` |
| `/orgs/#/index` → 资产管理 left menu | `/orgs/asset/<slug>` (37 routes) | `src/app/orgs/asset/[slug]/page.tsx`, `app/AssetShell.tsx`, `asset/AssetPages.tsx`, `asset/*.tsx` |
| `/orgs/#/index` → 资源管理 left menu | `/orgs/resource/<slug>` (15 routes) | `src/app/orgs/resource/[slug]/page.tsx`, `app/ResourceShell.tsx`, `resource/ResourcePages.tsx`, `resource/*.tsx` |
| `/orgs/#/index` → 招商管理 left menu | `/orgs/investment/<slug>` (19 routes) | `src/app/orgs/investment/[slug]/page.tsx`, `app/InvestShell.tsx`, `investment/InvestPages.tsx`, `investment/*.tsx` |
| `/orgs/#/index` → 客商管理 left menu | `/orgs/customer/<slug>` (7 routes) | `src/app/orgs/customer/[slug]/page.tsx`, `app/CustomerShell.tsx`, `customer/CustomerPages.tsx`, `customer/*.tsx` |
| `/orgs/#/index` → 业务财务 left menu | `/orgs/finance/<slug>` (33 routes) | `src/app/orgs/finance/[slug]/page.tsx`, `app/FinanceShell.tsx`, `finance/FinancePages.tsx`, `finance/*.tsx` |
| `/orgs/#/index` → 成本管理 left menu | `/orgs/cost/<slug>` (24 routes) | `src/app/orgs/cost/[slug]/page.tsx`, `app/CostShell.tsx`, `cost/CostPages.tsx`, `cost/pages/*.tsx` |
| `/orgs/#/index` → 租赁管理 left menu | `/orgs/rent/<slug>` (65 routes) | `src/app/orgs/rent/[slug]/page.tsx`, `app/RentShell.tsx`, `rent/RentPages.tsx`, `rent/pages/*.tsx` |
| 招商平台 (new window) | `/platform` | `src/app/platform/page.tsx`, `platform/PlatformPage.tsx` |
| `/orgs/#/index` → 系统设置 left menu | `/orgs/settings/<slug>` (20 routes) | `src/app/orgs/settings/[slug]/page.tsx`, `app/SettingsShell.tsx`, `SettingsPages.tsx`, `SettingsUI.tsx` |
| `/orgs/#/index` → 行政办公 left menu | `/orgs/office/<slug>` (16 routes) | `src/app/orgs/office/[slug]/page.tsx`, `app/OfficeShell.tsx`, `office/OfficePages.tsx`, `office/*.tsx` |
| `/orgs/#/index` → 物业管理 left menu | `/orgs/property/<slug>` (31 routes) | `src/app/orgs/property/[slug]/page.tsx`, `app/PropertyShell.tsx`, `property/PropertyPages.tsx`, `property/*.tsx` |
| `/orgs/#/index` → 运营管理 left menu | `/orgs/operation/<slug>` (44 routes) | `src/app/orgs/operation/[slug]/page.tsx`, `app/OperationShell.tsx`, `operation/OperationPages.tsx`, `operation/*.tsx` |
| `/public/system/agreement/use` | `/public/system/agreement/use` | `src/app/public/system/agreement/use/page.tsx` |
| `/public/system/agreement/privacy` | `/public/system/agreement/privacy` | `src/app/public/system/agreement/privacy/page.tsx` |

The login source is a Vue 3 + Ant Design Vue SPA; the hash segment is a
client-side route state. The two agreement pages are plain server-rendered HTML
with no scripts or stylesheets beyond an inline `<style>`; they share one
component (`AgreementPage.tsx`) and verbatim body copy extracted from the
source (`agreement-content.ts`).

## What the source is

- Full-viewport light-blue page (`#eff3ff`, `bg.png` cover) with a 70px header:
  150×33 logo left, "简体中文" language button right (globe 14px, caret 10px).
- Centered 1200px flex container (`calc(100vh - 125px)`, `min-height: 650px`,
  padding `0 40px`). Left: 540×560 marketing image vertically centered inside a
  650px hotspot; hidden at ≤1199px. Right: 476×632 white card, radius 20,
  shadow `0 5px 15px rgba(0,0,0,.05)`, padding `48px 43px 32px`.
- Card title 24px/32px, weight 500, `#0c0d0e`, letter-spacing `.003em`.
- Tabs 16px, active `#1664ff` weight 500 with an 80%-wide 2px underline.
- Inputs: 40px tall, 13px text, radius 2, border `#d9d9d9`; hover `#4281ff`;
  focus `#0055ff` + `0 0 0 2px rgba(22,100,255,.3)`. `+86` addon 47px wide,
  `#fafafa`, left radius only.
- Primary button `#1664ff` / border `#0055ff`; disabled `#a0c0ff`, white text.
  "获取验证码" disabled `#f5f5f5`, enabled `#f6f8fa` / `#dde2e9` / `#41464f`.
- Divider text `#80838a`; two `#eaedf1` rules. Collapsed method button is a
  32px circle; the current method expands to a pill (`#f3f7ff`, border
  `#97bcff`, text `#1664ff`). Hovering or clicking a method makes it current.
- Page footer 12px `#41464f`, ICP `皖ICP备19022900号-9`.
- Fonts: the system UI stack (`-apple-system, system-ui, "Segoe UI", …,
  "Noto Sans", sans-serif`) — no webfonts on the page.

## States reproduced

1. 验证码登录 (default): phone + code, code button disabled until
   `/^1[3-9]\d{9}$/`; login disabled until phone + 6-digit code.
2. 密码登录: phone (with mobile prefix icon), password (lock prefix,
   eye/eye-invisible toggle); login enabled with phone + any password.
3. WeChat login: QR card (220×220) + "请使用微信扫一扫"; tabs disappear;
   footer offers 手机号登录 / 企业微信登录, and switching methods resets the
   form (matches the source component remount).
4. 企业微信登录 modal: 580px Ant modal, "企业微信登录" title, 580×440 QR frame,
   close by X / mask click / Escape.
5. Language dropdown: 106px menu, single selected "简体中文" (`#2681f3` on
   `#f0f9ff`), closes on outside click / Escape / item click.
6. 服务协议 and 隐私政策 open the cloned local documents in a new tab, as the
   source does; the ICP mark keeps its real external MIIT destination.
7. Slider captcha (`go-captcha`): opens on password-login submit and on
   "获取验证码"; dragging the block moves the tile with the source's ratio
   `(350-64)/(350-82)`; the captured challenge's gap is at tile x = 209, so a
   correct drag snaps the overlay closed. 关闭 / 刷新 / 失败重置 are wired.

## Agreement pages

- 50px header, `linear-gradient(270deg, #1269db, #0045c6)`, `line-height: 50px`.
- Centered 960px inner container; logo 124×28 at `left: 0; top: 11px`; white
  20px title. Rendered in the browser default font (Times + platform serif for
  Chinese) because the source declares no fonts.
- Body 960px wide, `margin: 20px auto`, 14px/1.5. At ≤960px: container 100%,
  logo 100×20 at `left: 10px; top: 15px`, title 16px, body `width: 100%;
  margin: 20px 10px` (the source overflows to 400px at a 390px viewport).
- Verified identical geometry: use page body 294px tall at 2560; privacy body
  4011px (scrollH 4101 desktop / 6621 mobile), matching the source exactly.

## Workbench (`#/index`)

- App shell: 56px header (`linear-gradient(270deg, #1269db, #0045c6)`), 210px
  logo block, 105px top-menu items (13 modules; overflow becomes 更多 at 1440),
  180px `#1f283e` sider (68px when collapsed), 40px `#e8edf3` tab strip, and a
  fixed 380×380 repeated watermark image.
- Workbench: `#f0f2f5` background; warning alert (`#fffbe6`, `#ffe58f`, red tag);
  left flex column with 4-column 120px cards (`linear-gradient(90deg,
  rgba(38,129,243,.1), #fff)`) and 4-column 66px quick-function items; right
  column fixed at 38% with a 485px schedule/calendar card and a flexible
  announcement card.
- Calendar: antd-mini styling (36px header, 24px year/month selects, 4px panel
  padding + `#f0f0f0` top rule, 48px cells, 24×24 date boxes, today `#2681f3`).
- Notification drawer: 70% width, 47px header, 336px notice list with
  全部/未处理/已完成 tabs, 69px message rows, right detail pane empty state, and
  the watermark repeated over the drawer.
- Shell interactions implemented: sidebar collapse/expand, group expand/collapse,
  top-menu overflow menu, tab-bar 更多 dropdown (refresh/maximize/fullscreen/new
  window/close actions), notification drawer with tab filtering, calendar
  month/year switching, and tab reload.
- The captured account data is used on this page: company name, building "2",
  user "王", the notification list, and the watermark tile (which includes the
  account name/company/session time).

## 系统设置 (A13) — all 20 pages

The settings shell selects 系统设置, uses the settings sidebar (including the
nested 组织架构 → 通讯录管理 group), and accumulates a tab per visited page
(client-side store; the tab strip scrolls and 更多 keeps refresh/fullscreen/
new-window/close actions). As in the source, the settings tab strip contains only
settings pages; the workbench is reached from 数据中心.

| # | Page | Local route | Layout |
| --- | --- | --- | --- |
| 01 | 企业信息 | `/orgs/settings/company-info` | 240px inner menu (基本/门户/安全/通知) + form, upload tiles |
| 02 | 公司列表 | `/orgs/settings/company-list` | search card + toolbar + wide table + pagination |
| 03 | 收支账户 | `/orgs/settings/accounts` | single card: inline search, import/export/add, table |
| 04 | 支付配置 | `/orgs/settings/payment-config` | toolbar + empty table |
| 05 | 成员/部门 | `/orgs/settings/members` | 成员/部门/岗位 tabs, department tree + member table |
| 06 | 角色管理 | `/orgs/settings/roles` | role list + member table split |
| 07 | 菜单管理 | `/orgs/settings/menus` | info alert + default-menu tree + custom-menu editor |
| 08 | 查看权限 | `/orgs/settings/contact-auth` | three rule sections with empty tables |
| 09 | 资料显示 | `/orgs/settings/contact-display` | two policy rows with 修改/查看 |
| 10 | 基础设置 | `/orgs/settings/ai-basic` | centered 40vw vertical form, checkbox groups |
| 11 | 模型参数 | `/orgs/settings/ai-model` | 基础配置/知识库 inner menu + model form |
| 12 | 问题库 | `/orgs/settings/ai-questions` | tabs + search + populated question table |
| 13 | 智能体 | `/orgs/settings/ai-agents` | tabs + search + empty agent table |
| 14 | 微信服务号 | `/orgs/settings/wechat-service` | brand inner menu + bind table |
| 15 | 微信小程序 | `/orgs/settings/wechat-mini` | brand inner menu + bind table |
| 16 | 企业微信 | `/orgs/settings/wecom` | 企业授权 card + authorize button |
| 17 | 钉钉 | `/orgs/settings/dingtalk` | bind table |
| 18 | 飞书 | `/orgs/settings/feishu` | app list table |
| 19 | APP | `/orgs/settings/app` | app list table |
| 20 | 操作日志 | `/orgs/settings/operation-log` | inline filters + log table |

This is a demonstration clone: every page is populated with the source's captured
demo data (including the employee directory and operation-log rows). No privacy
sanitization is applied, and none should be applied to later pages either.

## 行政办公 (A11) — all 16 pages

The office shell selects 行政办公 and keeps its own nested sidebar
(通用审批 → 我的审批/审批管理; 汇报管理 → 汇报列表/汇报模板/汇报报表).
Tabs accumulate across settings and office pages, as in the source.

| # | Page | Local route | Layout |
| --- | --- | --- | --- |
| 01 | 数据总览 | `/orgs/office/overview` | 8 stat cards, 3 chart cards, 4 mini statistic cards |
| 02 | 发起审批 | `/orgs/office/approval-new` | 考勤 section + 请假/补卡 cards + centered request forms |
| 03 | 审批中心 | `/orgs/office/approval-center` | 400px tabbed list + empty detail pane |
| 04 | 审批分类 | `/orgs/office/approval-category` | category tree + approval rows + save/cancel footer |
| 05 | 数据管理 | `/orgs/office/approval-data` | six-column filters + 6-row approval table + detail drawer |
| 06 | 审批代办 | `/orgs/office/approval-proxy` | info alert + filters + proxy table |
| 07 | 汇报列表 | `/orgs/office/report-list` | 我收到的/我提交的 tabs + search + empty list |
| 08 | 汇报模板 | `/orgs/office/report-template` | 240px template groups + toolbar + template cards |
| 09 | 汇报报表 | `/orgs/office/report-statements` | search row + empty statistics table |
| 10 | 企业公告 | `/orgs/office/notice` | 240px category panel + announcement toolbar/search/list |
| 11 | 考勤管理 | `/orgs/office/attendance` | 210px menu panel + 3 attendance-group rows |
| 12 | 知识库 | `/orgs/office/wiki` | 240px category panel + knowledge-base card grid |
| 13 | 智能表格 | `/orgs/office/smart-table` | centered empty guide + 3-step flow + recycle bin |
| 14 | 公文管理 | `/orgs/office/document` | 210px menu + 收文发文/我的公文 cards + document tabs |
| 15 | 人才招聘 | `/orgs/office/recruit` | 210px menu + recruitment filter/table + new-plan drawer |
| 16 | 邮箱管理 | `/orgs/office/mail` | 288px mailbox menu + 378px list + detail pane |

Interactions wired across these pages: dashboard stat shortcuts, approval request
forms and submission gating, approval-center tabs/filter, category tree and
add-group/create-approval/sort dialogs, approval data search/export/detail,
proxy creation, report template groups/templates/sort, notice categories/new
announcement/admin settings, attendance group create/edit/delete and inner menu,
knowledge-base categories and creation drawer, smart-table category dialog and
recycle bin, document receive/draft registration, recruitment plans, and the
three-pane mail UI with compose/send/folders/settings.

Office visuals use the source's HR/approval PNG icons, wiki/mail illustrations,
and the additional `workHr` / `workApproval` / `workReport` / `workNotice` /
`workMail` iconfont symbols appended to the shared sprite.

## 物业管理 (A10) — all 31 pages

The property shell selects 物业管理 and reproduces the source's nested sidebar
(物料管理 → 即时库存/入库/派发退库/调拨/处置/调整/员工申请单据, with nested
物料盘点/物料设置/我的物料 groups; 空调申请 → 申请管理/空调时间设置).
Several pages contain their own secondary menu systems:

- 在线报修 / 投诉建议 / 服务工单: 数据看板、工单调度、工单列表、工单归档、
  参数设置（工单分类/编号设置/工单设置/工时设置）、订单记录、付款单记录、
  工单费用报表、工单台账、二维码报修.
- 设备巡检 / 安防巡更 / 品质核查 / 绿化检查 / 保洁检查: 数据看板、
  巡检台账、巡检计划、巡检任务、参数设置（巡检点/标签/位置/表单/编号）.
- 服务计划: 数据看板、巡检台账、服务计划、计划任务、参数设置.
- 水电抄表: 表管理、能耗统计、智能表（电表/水表/网关/充值/阈值）、
  系统设置（表种类/抄表计划/价格标准）.
- 出入证管理: 出入证信息、出入记录、黑名单、出入证设置（管理员/编号）.
- 访客预约 / 物品放行: 申请记录、管理员设置.

| # | Page | Local route |
| --- | --- | --- |
| 01–03 | 在线报修 / 投诉建议 / 服务工单 | `/orgs/property/repair`, `complaint`, `service-order` |
| 04 | 水电抄表 | `/orgs/property/energy` |
| 05–09 | 设备巡检 / 安防巡更 / 品质核查 / 绿化检查 / 保洁检查 | `patrol-equipment`, `patrol-security`, `patrol-quality`, `patrol-green`, `patrol-clean` |
| 10 | 服务计划 | `/orgs/property/service-plan` |
| 11–13 | 出入证管理 / 访客预约 / 物品放行 | `pass`, `visitor`, `release` |
| 14–20 | 即时库存 / 物料入库 / 派发退库 / 物料调拨 / 物料处置 / 库存调整 / 员工申请单据 | `stock`, `stock-in`, `stock-handout`, `stock-transfer`, `stock-handle`, `stock-adjust`, `stock-receive` |
| 21–22 | 盘点任务 / 盘点计划 | `inventory-task`, `inventory-plan` |
| 23–26 | 物料分类 / 档案 / 仓库 / 编码设置 | `category-setting`, `archive-setting`, `warehouse-setting`, `code-setting` |
| 27–28 | 物料清单 / 申请记录 | `my-material`, `apply-records` |
| 29–30 | 空调申请管理 / 空调时间设置 | `aircon-management`, `aircon-time` |
| 31 | 快递代收 | `/orgs/property/express` |

Interactions wired: work-order filters/create drawer, patrol dashboards and
parameter tabs, meter search/tabs/create drawer, visitor pass/visitor/release
dialogs, material document creation, inventory plan/task views, category/archive/
warehouse/code dialogs, material list/application statuses, air-conditioner rule
creation, and express delivery creation. Page-level data is demo state only.

## 运营管理 (A8) — all 44 pages

The operation shell selects 运营管理 and reproduces its 13 nested groups,
including 进退场管理、收费管理、营业额管理、巡场管理、租户管理、商业管理、
公寓运营、资格管理、C端运营、溯源管理 and the top-level 会议室/场地预约/投票问卷.

| Group | Pages / local routes |
| --- | --- |
| 进退场管理 | 进场管理 `checkin`、装修管理 `decoration`、退场管理 `checkout` |
| 收费管理 | 商户应收 `merchant-receivable`、运营费用 `operation-cost`、押金管理 `deposit`、商户账单 `merchant-bill`、账单管理 `bill-management`、优惠管理 `discount`、开票记录 `invoice`、收银台 `cashier` |
| 营业额管理 | 日报 `turnover-daily`、录入 `turnover-entry`、看板 `turnover-board`、联销结算 `turnover-settle` |
| 巡场管理 | 商铺巡检 `patrol-merchant`、空铺巡检 `patrol-vacancy` |
| 租户管理 | 商户信息 `merchant-info`、商户奖励 `merchant-reward`、商户违规 `merchant-violation` |
| 商业管理 | 店铺管理 `store` |
| 公寓运营 | 公寓房态 `apartment-status`、快捷短租 `short-rental`、待办事项 `todo`、公寓入住 `apartment-checkin`、公寓退租 `apartment-checkout`、公寓智能硬件 `apartment-device` |
| 会议室 / 场地预约 / 投票问卷 | `meeting-room`、`venue`、`survey`（会议室/场地含内部二级菜单） |
| 资格管理 | 轮候管理 `waiting`、个人资格审批 `qualification-personal`、单位资格审批 `qualification-unit`、看房管理 `showings` |
| C端运营 | 页面装修 `page-design`、资讯列表 `news`、邻里论坛 `forum`、活动报名 `activities` |
| 溯源管理 | 商品信息 `goods-info`、货主信息 `cargo-owner`、经营户信息 `business-owner`、IC卡管理 `ic-card`、溯源管理 `traceability`、进场收费 `entrance-fee` |

Deep-page work was captured after every click with a 5-second wait. The
进场管理/装修/退场 pages use the source's status sidebar (待提交/审批中/已进场/
已退场/已作废 etc.), organization selector/tree and list tables. The 新增
multi-step drawer reproduces 基础信息 / 抄表及物品 / 入住协议、材料与事项.
收费 pages share the source billing layout (14 statistics, date summary,
wide collection table); 营业额看板 uses floor/room cards; 会议室/场地预约 use
their internal side menus; qualification/C-end/origin pages use their captured
filters, statistics and table columns.

## 数据中心 (A1) — all pages and visualisation screens

The data shell selects 数据中心 and keeps the source's 数据看板 / 剖面图 /
报表统计 / 数据可视化 groups. The workbench tab remains available.

| Group | Pages / local routes |
| --- | --- |
| 数据看板 | 数据总览 `overview`、项目概况 `project`、资产评估 `asset`、资源分析 `resource`、租赁分析 `lease-analysis`、租客分析 `tenant-analysis`、物业分析 `property-analysis` |
| 剖面图 | 资管房态图 `lease-drawing`、物管房态图 `property-drawing`、公寓房态图 `apartment-drawing`、车位房态图 `parking-drawing` |
| 报表统计 | 财务报表 `financial-report`、收入报表 `income-report`、退房报表 `retreat-report`、物业报表 `property-report` |
| 数据可视化 | `/datav/overview`、`/datav/lease`、`/datav/merchant`、`/datav/property`（源站以新窗口打开；入口页 `/datav`） |

Implemented details:

- 数据总览: expiring alert, 8 KPI cards, occupancy warning bars, room donut,
  rate/price panel, contract execution, smart devices, and the bottom
  approval/notice/merchant panels.
- Other data dashboards: captured statistics and panel headings, chart slots
  and data tables; 物业分析 exposes 工单看板/巡检看板/能源看板/在线报修 tabs.
- Floor plans: company/project/building/floor tree, 7 KPI cards, status legend,
  and 50 rooms per floor rendered as the source's room grid; 2D-plan/更多 actions.
- 财务报表: all nine horizontal tabs (应收/应支/调整单据/结转报表/收入单据/
  租赁收益/支付方式/费用类型/开票统计) with captured columns and row data,
  表格/图表 switch and export.
- 收入报表/退房报表/物业报表: captured tabs, filters, statistics and tables.
- 数据可视化: standalone dark-screen projection pages. `/datav` reproduces the
  project-selection screen; the four `/datav/*` routes reproduce the big-screen
  header, project strip, left/right chart panels, map canvas, bottom KPI cards
  and notification drawer. The 4 sidebar entries open in a new tab.

## 资产管理 (A2) — all 37 pages

The asset shell selects 资产管理 and reproduces the nested 固定资产 / 资产设置 /
我的资产 groups, plus 资产巡检、资产盘点、资产合同、合同设置、采购管理.

| Group | Pages / local routes |
| --- | --- |
| 固定资产 | 资产概览 `overview`、资产清单 `list`、派发/退库 `dispatch`、资产入库 `storage`、借出/归还 `handout`、变更领用人 `change-receiver`、资产调拨 `transfer`、资产维修 `repair`、资产处置 `handle`、资产保养 `maintain`、员工申请单据 `employee-apply` |
| 资产设置 | 分类 `asset-category`、编码 `asset-code`、位置 `asset-location`、标签 `asset-label`、保养 `asset-maintain-setting` |
| 我的资产 | 仪表盘 `my-dashboard`、清单 `my-list`、申请记录 `my-applications`、审批记录 `my-approvals` |
| 资产巡检 | `patrol`（数据看板/巡检台账/巡检计划/巡检任务/参数设置） |
| 资产盘点 | 盘点计划 `inventory-plan`、盘点任务 `inventory-task` |
| 资产合同 | 采购合同 `purchase-contract`、租售合同 `sale-contract`、资产账单 `asset-bill`、合同终止 `contract-stop` |
| 合同设置 | 打印模板 `contract-print`、退租协议 `contract-retreat`、到期提醒 `contract-expire`、条款类型 `contract-clause`、创建模板 `contract-template` |
| 采购管理 | 仪表盘 `purchase-dashboard`、采购申请单 `purchase-request`、采购订单 `purchase-order`、供应商 `supplier`、招标 `tender` |

Major interaction work:

- 资产概览 reproduces the 14 colored pending-approval tiles, 资产概况 donut
  with 数量/金额 toggle, and the three tabs (资产分类统计/资产位置统计/使用部门统计).
- 资产巡检 reuses the captured inspection shell; 巡检台账/计划/任务/参数设置
  switch after the source-side 5-second wait.
- Asset documents and settings use their captured filters, toolbar actions, table
  columns; 资产标签设置 reproduces template selection, field checkboxes and print
  size settings.
- My-assets dashboard, applications and approvals are wired; purchase dashboard
  keeps the captured statistics and pending-approval summary.

## 成本管理 (A9) — all 19 pages and click-through routes

The cost shell selects 成本管理 and reproduces the five captured sidebar groups.
The 19 menu pages plus 创建服务合同/创建采购合同/新建付款账单/新增模板/
客户预存 are routed under `/orgs/cost/<slug>`.

| Group | Pages / local routes |
| --- | --- |
| 服务合同 | 合同管理 `contracts`、变更管理 `contract-change`、续签管理 `contract-renew`、合同解除 `contract-terminate`、创建服务合同 `contract-new` |
| 账单管理 | 应付账单 `payable`、付款流水 `payment-stream`、收款流水 `receipt-stream`、逾期账单 `overdue`、费用类型 `fee-types`、新建付款账单 `bill-new`、客户预存 `customer-deposit` |
| 预算管理 | 预算科目 `budget-subject`、预算方案 `budget-plan`、预算报表 `budget-report` |
| 合同设置 | 合同条款类型 `clause-types`、合同到期提醒 `expire-reminder`、合同解除模板 `terminate-template`、合同创建模板 `create-template`、新增模板 `template-new` |
| 采购管理 | 采购申请 `purchase-apply`、采购订单 `purchase-order`、采购合同 `purchase-contract`、创建采购合同 `purchase-contract-new` |

Deep work:

- 服务合同 pages share one list shell with a nested status panel
  (合同管理 全部/执行前/执行中/已终止/作废; 变更/续签/解除 use the source's
  audit states), a collapsed filter card with 11 fields, and the 15-column
  contract table. 采购合同 uses 6 filters, 12 columns, and a split
  `+ 合同` menu (从采购订单创建 / 直接创建合同).
- 创建服务合同/创建采购合同 reproduce the three steps (基本信息 → 费用条款 →
  合同文本) with source labels, 乙方信息, 合同标签/拓展字段, 保证金/含税/费用
  sections, 备注条款, 生成账单明细, and the attachment table. Steps are
  directly clickable and the footer stays pinned.
- 应付账单: chips (账单状态/应付开始时间/应付结束时间), 6 KPI cells, 24-column
  table, 隐藏未到应付期 toggle, and `+ 账单` → 新建付款账单 (10 fields, 附件,
  footer actions). 付款/收款流水: 16 filters in a 6-column grid, 4 match KPI
  cells, 16/18-column tables, 客户预存 route, and the 新建收支流水 drawer.
- 客户预存 reproduces 业户预存 with 预存项设置/预存记录 tabs and the two captured
  project rows. 逾期账单 reproduces the three centered KPIs, 10 filters and the
  21-column table.
- 费用类型 is a split page (费用分类 list + fee table) with 新建分类,
  新建费用类型/编辑, 删除 confirmation and the 拓展字段 drawer. 预算科目/方案
  打开 their source modals (新增科目, 新增预算方案 with control/warning rules).
- 合同条款类型 has 服务条款/采购条款 tabs, the source rows, and the
  添加服务/采购条款类型 drawer. 合同到期提醒 uses the two-step 添加提醒规则
  modal (90 自然日 default). 合同解除模板 opens the upload drawer;
  合同创建模板 opens the full 新增模板 form with 合同编号 preview and
  模板适用范围.
- 采购申请 opens 新增采购单据 (物料/固定资产/其他物品 tabs, 物料明细, 附件).
  采购订单 reproduces 从采购申请创建 and 直接创建订单 modals. All cost data is
  the captured empty/demo state held in page-level React state with no API layer.

## 租赁管理 (A6) — all 65 routes

The rent shell selects 租赁管理 and reproduces the nine rental groups (房屋 /
公寓 / 车位 / 场地 / 广告位 / 摊位 / 工位 / 仓库 / 床位), 租入合同, and the
合同设置 group, all under `/orgs/rent/<slug>`.

| Group | Pages / local routes |
| --- | --- |
| 房屋租赁 | 租赁合同 `room-contracts`、变更管理 `room-change`、续租管理 `room-renew`、退租管理 `room-terminate`、意向合同 `room-intent`、优惠合同 `room-discount` |
| 公寓租赁 | `apartment-contracts`、`apartment-change`、`apartment-renew`、`apartment-terminate`、`apartment-intent`、`apartment-discount` |
| 车位租赁 | `car-contracts`、`car-change`、`car-renew`、`car-terminate`、`car-intent`、`car-discount` |
| 场地租赁 | `site-contracts`、`site-change`、`site-renew`、`site-terminate`、`site-intent`、`site-discount` |
| 广告位租赁 | `ad-contracts`、`ad-change`、`ad-renew`、`ad-terminate`、`ad-intent`、`ad-discount` |
| 摊位租赁 | `stall-contracts`、`stall-change`、`stall-renew`、`stall-terminate`、`stall-intent`、`stall-discount` |
| 工位租赁 | `station-contracts`、`station-change`、`station-renew`、`station-terminate`、`station-intent`、`station-discount` |
| 仓库租赁 | `warehouse-contracts`、`warehouse-change`、`warehouse-renew`、`warehouse-terminate`、`warehouse-intent`、`warehouse-discount` |
| 床位租赁 | `bed-contracts`、`bed-change`、`bed-renew`、`bed-terminate`、`bed-intent`、`bed-discount` |
| 租入合同 | `rent-in` |
| 合同设置 | 电子合同配置 `econtract`、合同条款类型 `clause-types`、合同到期提醒 `expire-reminder`、分成合同提醒 `share-reminder`、合同打印模板 `print-template`、合同退租协议 `retreat-agreement`、合同创建模板 `create-template` |
| 深层页面 | 创建租赁合同 `contract-new`、创建意向合同 `intent-new`、新增模板 `template-new` |

Deep work:

- All nine contract lists share a shell: the source status tree (合同 全部合同/
  执行前/执行中/已终止/作废; 变更/退租 审核中/审核通过/审核不通过; 续租
  审核中/审核通过; 意向 adds 作废), an org select and company/building tree, a
  search bar, a collapsed filter card (15 fields; 变更/续租/退租/意向 add 签约方式),
  and the 27-column contract table. The resource column header varies by type
  (房屋/公寓→房屋名称, 车位→车位名称, 场地→场地名称, 广告位→广告位名称,
  摊位→商铺/摊位名称, 工位→工位名称, 仓库→仓位名称, 床位→床位名称); 续租
  adds 续租类型 after 合同编号 and 退租 adds 退租日期 after 单据编号.
- 优惠合同: three statistics, org tree, 业户名称/合同编号 search, 优惠类型
  filter, and the 10-column discount table.
- 租入合同: four statistics, org tree, 9 filters, and the 12-column rent-in table.
- 创建租赁合同 / 创建意向合同: three-step wizard (基本信息 → 费用条款 →
  合同文本) with template/room selection, 乙方信息, 违约金, 合同标签/拓展字段,
  保证金/租金含税/租金, term links, 生成账单明细, and the attachment table.
  Steps are directly clickable; the footer stays pinned. The source requires
  业户 + room data that this account lacks to reach steps 2–3, so those steps
  are reproduced from the same wizard structure.
- 电子合同配置: company e-seal table with the 新增电子合同章 modal (签约方式,
  对接参数, 自动签章, 业务参数).
- 合同条款类型: 租赁条款/物业条款 rows with green 开启 dots and the 添加条款类型
  drawer (条款权限 / 条款内容 checkboxes, 费用类型).
- 合同到期提醒 / 分成合同提醒: rule tables and the two-step 添加提醒规则 modal
  (基本信息 with 关联楼宇 checkboxes → 提醒规则 with 90 自然日).
- 合同打印模板: 合同打印模板 / 合同水印 tabs, inner 正式合同 / 意向合同 tabs,
  and the 新建合同打印模版 drawer (docx upload, 合同分类, 楼宇 tree).
- 合同退租协议: 退租配置 / + 模板 and the new-template drawer.
- 合同创建模板: 合同配置模板 with the 租赁 tab and three source rows; 新增模板
  opens the full template form (合同模板信息, 合同编号 preview, 违约金,
  模板适用范围, 合同条款, 合同附件).

All menu, status, tab, and add/edit states were captured after a 5-second wait.
Data is the source's empty/demo state held in page-level React state; there is
no API layer.

## 资源管理 (A3) — all 15 pages

The resource shell selects 资源管理 with the source's flat sidebar:

| Page | Local route |
| --- | --- |
| 租控管理 | `/orgs/resource/rent-control` |
| 房产项目 / 物管项目 | `projects`, `property-projects` |
| 产权房屋 | `property-house` |
| 房产资料（商业/住宅/公寓/菜场/工位/床位） | `business`, `residence`, `apartment`, `food-market`, `station`, `bed` |
| 场地资料 / 广告位资料 / 车位资料 / 车辆资料 / 仓库资料 | `venue`, `ad-space`, `parking`, `vehicle`, `warehouse` |

Deep-page work:

- 租控管理: project/building tree with search and 新建项目/新建楼宇; project delete/edit;
  thirteen horizontal tabs – 项目概况、楼栋楼层、车库车位、配套资源、出租床位、
  工单动态、资产记录、智能硬件、水电能耗、项目信息、项目进展、常用电话、
  项目周边 – each clicked with the 5-second wait and reproduced.
- 项目概况 KPI grid, 业户分析 panels and 租金单价排行; 楼栋楼层/车库车位 dual tables;
  配套资源 categories/search/table; 床位/工单/资产/硬件/能耗/项目信息/进展/电话/周边
  sections.
- 房产项目 and 物管项目 keep the captured KPI cards, filters, full column sets and
  the two real project rows; property-type pages reproduce their type-specific
  filters, columns and sample rows (商业 20 rows, 床位 one row).
- Each list page keeps 放大/刷新/添加/批量删除/更多 actions and the appropriate
  add buttons.

## 招商管理 (A4) — all pages and the招商 portal

The investment shell selects 招商管理 with the captured flat menu plus the
招商配置 group (招商人员/标签管理/页面配置); 招商平台 opens a standalone
browser tab at `/platform`.

| Group | Pages / local routes |
| --- | --- |
| 招商资源 | 招商项目 `investment-projects`、招商公寓 `investment-apartments`、招商房源 `investment-rooms`、招商车位 `investment-parking`、招商场地 `investment-sites`、招商合同 `investment-contracts` |
| 客户与线索 | 线索管理 `clues`、意向客户 `customers`、客户跟进 `follow-ups`、客户带看 `viewings` |
| 销售与渠道 | 销售计划 `sales-plans`、渠道管理 `channels`、佣金管理 `commissions` |
| 分析/品牌 | 招商分析 `analysis`、品牌库 `brands` |
| 招商配置 | 招商人员 `staff`、标签管理 `tags`、页面配置 `page-config` |
| 招商平台 | `/platform`（源站新窗口） |

Deep work:

- 线索管理: five horizontal tabs (我的线索/全部线索/线索公海/线索审核/跟进状态)
  each clicked with a 5-second wait; KPI cards, filters, toolbars and the
  自建线索 drawer with 意向项目/客户/手机号/公司/需求面积/来源 fields.
- 意向客户: five tabs (我的客户/全部客户/客户看板/客户公海/客户状态), KPI cards,
  filters, table and add-customer modal fields.
- 销售计划 has 未开始/进行中/已完成/未完成 columns; 渠道管理 has 7 KPI cards and
  渠道信息/待审核/渠道类型/黑名单 tabs; 佣金管理 has three tabs.
- 招商分析 has five captured analysis tabs; 页面配置 reproduces the public-page
  editor preview, image replacement, yes/no switches and 应用 action.
- `/platform` reproduces the public 招商 homepage: header navigation, 1920×680
  banner, search panel, area/price selectors, feature icons, project cards, news
  and footer.

## Asset map

| Source | Local | Notes |
| --- | --- | --- |
| `.../system_config_img/20250828/68b00397d795d75534.png` | `public/sites/kuaijing/images/logo.png` | 273×60, rendered 150×33 |
| `.../system_config_img/20250828/68b003cf01f9118871.png` | `public/sites/kuaijing/images/banner.png` | 1080×1120, rendered 540×560 |
| `/public_web/static/images/common/bg.png` | `public/sites/kuaijing/images/bg.png` | 3840×2160, cover |
| `.../system_config_img/20250116/67885d7ce591216862.png` | `public/sites/kuaijing/images/favicon.png` | 198×200 favicon |
| `mp.weixin.qq.com/cgi-bin/showqrcode?ticket=…` | `public/sites/kuaijing/images/wechat-qr.jpg` | captured ticket image |
| `login.work.weixin.qq.com/wwlogin/sso/login?…` iframe | `public/sites/kuaijing/images/wecom-login-frame.png` | captured 580×440 frame |
| `/common/captcha/generate` → `data.image` | `public/sites/kuaijing/images/captcha-bg.jpg` | captured 350×200 challenge |
| `/common/captcha/generate` → `data.thumb` | `public/sites/kuaijing/images/captcha-tile.png` | captured 64×64 puzzle tile |
| header logo data URL | `public/sites/kuaijing/images/org-logo.png` | 52×48, rendered 36×36 white tile |
| `/public_h5/static/images/user/avatar.png` | `public/sites/kuaijing/images/user-avatar.png` | 18×18 header avatar |
| `#bailing_watermark` background | `public/sites/kuaijing/images/watermark.png` | 380×380 captured watermark tile |
| iconfont sprite subset | `public/sites/kuaijing/iconfont-sprite.svg` | 70 symbols used across the shell, workbench, and settings |
| `/public_web/static/images/workbench/*` | `public/sites/kuaijing/workbench/cards/` | 8 card thumbnails |
| `/public_web/static/images/orgApp/*` | `public/sites/kuaijing/workbench/apps/` | 8 quick-function images |
| `/public_web/static/images/message/*` | `public/sites/kuaijing/workbench/messages/` | 3 notification avatars |
| `/public_web/static/images/hr/icon*.png` | `public/sites/kuaijing/office/hr/` | 6 dashboard statistic icons |
| `/public_web/static/images/approval/*.png`, `/property/approval/*.png` | `public/sites/kuaijing/office/approval/` | approval category/request icons |
| `/public_web/static/images/wiki/icon0.png` | `public/sites/kuaijing/office/wiki/icon0.png` | knowledge-base card icon |
| `/public_web/static/images/work_wiki/smart_empty_guide.png` | `public/sites/kuaijing/office/smart-empty-guide.png` | smart-table empty state |
| `/public_web/static/images/workMail/mail_empty.png`, `mail.png` | `public/sites/kuaijing/office/mail-empty.png`, `mail.png` | mailbox empty/welcome illustrations |

The captcha chrome (overlay 476×632 at 50% black, modal 376×330, header 36px,
body 350×200, footer 50px, 82×40 blue drag block, icons) is reproduced from the
source's computed styles and `go-captcha` CSS variables.

Icon paths were extracted from the rendered Ant Design icons (global, down,
mobile, lock, eye, eye-invisible, wechat, close) and the page iconfont symbol
`org-xingzhuang` for WeCom (`docs/research/kuaijing/source/wecom-symbol.svg`).

## Known gaps

- No authentication backend: the 登录 button enables/disables correctly but
  submit does not contact the source API.
- 获取验证码 is gated by the slider captcha and then runs the source's
  60-second countdown in its real button format, `获取验证码 (Ns)`; no SMS is
  sent.
- The captcha uses one captured challenge and validates the drag locally
  against its gap (x = 209). The source fetches a random challenge per attempt
  and verifies it server-side, so 刷新 reuses the captured image here.
- The WeChat QR is a captured ticket; the source requests a fresh ticket per
  click and old tickets return 404.
- The WeCom modal shows a captured screenshot of the third-party
  `login.work.weixin.qq.com` iframe rather than embedding the live SSO widget.
- The ICP mark links to the official MIIT registry
  (`https://beian.miit.gov.cn/`), a separate government origin rather than a
  page of this product; it stays an external link.
- Workbench navigation is visual only for now: top-module switches, sidebar
  leaf links, card/quick-function links, 自定义, 新建日程, 日程管理/企业公告
  更多, calendar date selection, the user menu, and the building selector do not
  navigate or open their source dialogs. They will be wired as each page is
  cloned.
- Notification drawer rows select/highlight but do not open the message detail;
  the 全部/未处理/已完成 filters are implemented against the captured notices.
- The calendar is anchored to the captured month, November 2026 (27 highlighted);
  month/year switching works, but "today" and the captured watermark keep the
  2026-11-27 session time.
- The page uses the captured account's company name, building, user initial,
  notices, and watermark.
- 系统设置 pages have their demo interactions wired: search/reset filtering,
  status filters, pagination and page size, add/edit/delete dialogs and drawers,
  switches, copy/refresh invite code, upload previews, CSV export, inner tab
  switching (企业信息 门户/安全/通知, 模型参数 知识库, 成员/部门/岗位, 三方
  integration menus), member/department/position management, role creation and
  member transfer, menu drag-drop/quick-add/publish, permission rules, profile
  field display, question categories/questions, WeChat/DingTalk/Feishu/APP bind
  forms, and operation-log filters (user/IP/service/port/date range).
- All settings changes live in page-level React state. They are not sent to a
  backend and reset on a full reload; the clone has no API layer.
- The tab strip accumulates pages in a client store and also resets on a full
  reload. It scrolls horizontally rather than reproducing Ant Design's overflow
  更多 popup exactly.
- Inner 三方集成 tabs that require a bound account show the source's empty-state
  copy ("请至少绑定一个服务号", "请先绑定用户端小程序").
- 行政办公 pages use the source's captured demo data and page-level React state;
  approvals/announcements/wiki/attendance/document/recruitment/mail created in
  the UI are not persisted and reset on a full reload. Dashboard charts are
  static SVG/CSS reproductions of the captured values, not a live chart library.

## Evidence

Screenshots live in `docs/design-references/`:

- Source: `kuaijing-login-desktop.png`, `kuaijing-login-1920.png`,
  `kuaijing-login-mobile.png`, `kuaijing-login-password.png`,
  `kuaijing-login-filled-enabled.png`, `kuaijing-lang-dropdown.png`,
  `kuaijing-hover-wecom.png`, `kuaijing-wechat-click.png`,
  `kuaijing-wecom-click.png`, `kuaijing-agreement-use-desktop.png`,
  `kuaijing-agreement-use-mobile.png`, `kuaijing-agreement-privacy-desktop.png`,
  `kuaijing-agreement-privacy-mobile.png`, `kuaijing-captcha-source.png`,
  `kuaijing-workbench-source-1440.png`, `kuaijing-workbench-source-2560.png`,
  `kuaijing-workbench-source-drawer-1440.png`,
  `kuaijing-workbench-source-collapsed-1440.png`,
  `kuaijing-workbench-source-calendar.png`,
  `settings-source-01.png` … `settings-source-20.png`,
  `office-source-01.png` … `office-source-16.png`,
  `property-source-01/04/06/11/14/25.png`,
  `operation-source-01.png`, `operation-source-01-modal.png`,
  `data-source-overview.png`, `data-source-datav-select.png`, `data-source-datav-lease.png`,
  `asset-source-overview.png`,
  `resource-source-rent.png`, `resource-source-projects.png`,
  `invest-source-clues.png`, `invest-source-platform.png`,
  `cost-source-contracts.png`, `cost-source-change.png`, `cost-source-renew.png`,
  `cost-source-termination.png`, `cost-source-payable.png`,
  `cost-source-payment-stream.png`, `cost-source-receipt-stream.png`,
  `cost-source-overdue.png`, `cost-source-fee-types.png`,
  `cost-source-budget-subject.png`, `cost-source-budget-plan.png`,
  `cost-source-budget-report.png`, `cost-source-clause-types.png`,
  `cost-source-clause-types-purchase.png`, `cost-source-clause-type-add.png`,
  `cost-source-expire-reminder.png`, `cost-source-expire-reminder-add.png`,
  `cost-source-expire-reminder-step2.png`, `cost-source-termination-template.png`,
  `cost-source-termination-template-add.png`, `cost-source-create-template.png`,
  `cost-source-create-template-add.png`, `cost-source-purchase-apply.png`,
  `cost-source-purchase-order.png`, `cost-source-purchase-contract.png`,
  `cost-source-contract-new.png`, `cost-source-contract-step2.png`,
  `cost-source-contract-step1-full.png`, `cost-source-contract-step2-bottom.png`,
  `cost-source-contract-step3.png`
- Rent source: `rent-source-room-contracts.png`, `rent-source-room-contracts-filter.png`,
  `rent-source-room-contract-new-step1.png`, `rent-source-room-change.png`,
  `rent-source-room-renew.png`, `rent-source-room-terminate.png`,
  `rent-source-room-intent.png`, `rent-source-room-discount.png`,
  `rent-source-apartment-contracts.png`, `rent-source-car-contracts.png`,
  `rent-source-rent-in-contract.png`, `rent-source-settings-econtract.png`,
  `rent-source-settings-econtract-add.png`, `rent-source-settings-clause.png`,
  `rent-source-settings-clause-add.png`, `rent-source-settings-expire.png`,
  `rent-source-settings-expire-add.png`, `rent-source-settings-expire-add-step2b.png`,
  `rent-source-settings-share-reminder.png`, `rent-source-settings-print-template.png`,
  `rent-source-settings-print-add2.png`, `rent-source-settings-watermark.png`,
  `rent-source-settings-retreat-agreement.png`, `rent-source-settings-create-template.png`,
  `rent-source-settings-create-template-add.png`
- Local: `kuaijing-local-initial.png`, `kuaijing-local-password.png`,
  `kuaijing-local-filled.png`, `kuaijing-local-wechat.png`,
  `kuaijing-local-wecom-modal.png`, `kuaijing-local-lang.png`,
  `kuaijing-local-mobile.png`, `kuaijing-local-countdown.png`,
  `kuaijing-local-hover-wecom.png`, `kuaijing-local-agreement-use-2560.png`,
  `kuaijing-local-agreement-use-mobile.png`,
  `kuaijing-local-agreement-privacy-2560.png`,
  `kuaijing-local-agreement-privacy-mobile.png`, `kuaijing-local-captcha.png`,
  `kuaijing-local-captcha-modal.png`, `kuaijing-local-countdown.png`,
  `kuaijing-local-workbench-1440.png`, `kuaijing-local-workbench-2560.png`,
  `kuaijing-local-workbench-drawer-1440.png`,
  `kuaijing-local-workbench-collapsed-1440.png`,
  `settings-local-01.png` … `settings-local-20.png`,
  `office-local-01.png` … `office-local-16.png`,
  `property-local-01/04/06/11/14.png`,
  `operation-local-01/04/13/30.png`,
  `data-local-overview.png`, `data-local-floorplan.png`, `data-local-financial.png`, `data-local-datav-overview.png`,
  `asset-local-overview.png`, `asset-local-list.png`, `asset-local-label.png`,
  `resource-local-rent.png`, `resource-local-projects.png`,
  `invest-local-clues.png`, `invest-local-platform.png`,
  `cost-local-contracts.png`, `cost-local-payable.png`,
  `cost-local-payment-stream.png`, `cost-local-fee-types.png`,
  `cost-local-clause-types.png`, `cost-local-purchase-order.png`,
  `cost-local-budget-subject.png`, `cost-local-contract-new.png`,
  `cost-local-expire-reminder.png`
- Rent local: `rent-local-room-contracts.png`, `rent-local-room-discount.png`,
  `rent-local-contract-new.png`, `rent-local-econtract.png`,
  `rent-local-econtract-add.png`, `rent-local-print-template.png`,
  `rent-local-create-template.png`, `rent-local-rent-in.png`

## Deliberate deviations from the source

These apply to every existing and future cloned route:

- `<html>` carries `translate="no"` and every `<head>` includes
  `<meta name="google" content="notranslate">`; both live in
  `src/app/layout.tsx` (`metadata.other.google`).
- The account-traced watermark overlay (`王@…6033 / 2026-11-27 14:26`) is
  removed from the app background and the notification drawer. Do not
  reintroduce `ka-watermark` / `ka-drawer-watermark` or
  `public/sites/kuaijing/images/watermark.png` when adding pages.

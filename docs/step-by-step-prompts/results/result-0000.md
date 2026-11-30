# 一级菜单与本地 URL 对照

## A. 顶部一级菜单（点击切换模块，左侧菜单随之切换）

| 编号 | 名称 | URL |
|---|---|---|
| A0 | 登录 | http://localhost:3000/orgs |
| A1 | 数据中心（当前选中） | http://localhost:3000/orgs/index |
| A2 | 资产管理 | http://localhost:3000/orgs/asset/overview |
| A3 | 资源管理 | http://localhost:3000/orgs/resource/rent-control |
| A4 | 招商管理 | http://localhost:3000/orgs/investment/investment-projects |
| A5 | 客商管理 | http://localhost:3000/orgs/customer/tenants |
| A6 | 租赁管理 | http://localhost:3000/orgs/rent/room-contracts |
| A7 | 业务财务 | http://localhost:3000/orgs/finance/receivable |
| A8 | 运营管理 | http://localhost:3000/orgs/operation/checkin |
| A9 | 成本管理 | http://localhost:3000/orgs/cost/contracts |
| A10 | 物业管理 | http://localhost:3000/orgs/property/repair |
| A11 | 行政办公 | http://localhost:3000/orgs/office/overview |
| A12 | 智慧物联 | http://localhost:3000/orgs/iot/unified-devices |
| A13 | 系统设置 | http://localhost:3000/orgs/settings/company-info |

## 说明

- 登录页本地路由为 `/orgs`，`http://localhost:3000/orgs/#/user/login?redirect=/index` 与 `/` 同样可打开登录页（见 [result-0001.md](result-0001.md)）。
- 各模块 URL 取「点击该一级菜单后落地的页面」（左栏第一项），与 [AppShell.tsx](../../../src/components/sites/kuaijing/app/AppShell.tsx) 的顶部导航跳转一致；例如 A1 数据中心落地「工作台」`/orgs/index`。
- A4 招商管理落地「招商项目」`/orgs/investment/investment-projects`；[result-0011.md](result-0011.md) 中的预览地址 `orgs/investment/clues` 是重点页面「线索管理」，同属该模块。
- 其余模块的落地页：A2 资产概览、A3 租控管理、A5 业户列表、A6 租赁合同、A7 应收账单、A8 进场管理、A9 合同管理、A10 在线报修、A11 数据总览、A12 统一设备管理、A13 企业信息。
- 依据：[result-0003.md](result-0003.md)（A1）、[result-0009.md](result-0009.md)（A2）、[result-0010.md](result-0010.md)（A3）、[result-0011.md](result-0011.md)（A4）、[result-0012.md](result-0012.md)（A5）、[result-0015.md](result-0015.md)（A6）、[result-0013.md](result-0013.md)（A7）、[result-0007.md](result-0007.md)（A8）、[result-0014.md](result-0014.md)（A9）、[result-0006.md](result-0006.md)（A10）、[result-0005.md](result-0005.md)（A11）、[result-0016.md](result-0016.md)（A12）、[result-0004.md](result-0004.md)（A13）。

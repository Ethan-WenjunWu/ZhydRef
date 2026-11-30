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

---
可以共享，但**不能把当前目录原样整包发送**。关键问题是 `node_modules`（595M，含 macOS arm64 原生二进制）和 `.next`（531M，构建缓存与平台相关产物），换机器后不仅体积大，还会直接报错。对方的 VSCode 只是编辑器，真正跑起来需要对方装好 Node 并重新安装依赖。

## 推荐方式：让对方从 GitHub clone

你这个仓库已经是干净的，且和远端同步（`main...origin/main`，最新提交 `6d68621`）：

- 仓库：`https://github.com/Ethan-WenjunWu/ZhydRef`
- 如果是私有仓库，先在 GitHub 里把对方加成协作者

对方机器上：

```bash
git clone https://github.com/Ethan-WenjunWu/ZhydRef.git
cd ZhydRef
npm ci          # 按 package-lock.json 精确安装；失败再退回 npm install
npm run dev     # 启动开发服务器
```

然后浏览器打开 http://localhost:3000 。登录页在 `/orgs`，其余页面直接访问 `/orgs/...`、`/datav/...`、`/platform` 即可，项目**没有登录拦截、没有后端、没有数据库**，所有页面都能直接打开（URL 清单见 [result-0000.md](docs/step-by-step-prompts/results/result-0000.md)）。

## 方式二：发压缩包

在项目根目录执行，排除依赖、构建产物、Git 历史和 82M 的对比截图：

```bash
cd /Users/wenjun.wu/Documents/A/ZhydRef
zip -r ~/Desktop/ZhydRef-src.zip . \
  -x "node_modules/*" ".next/*" ".git/*" "docs/design-references/*" "*.DS_Store"
```

压缩包会从 1.3G 降到约 5M（`src` 1.9M + `public` 2.6M + 配置与文档）。对方解压后同样是 `npm ci` → `npm run dev`。若想保留 `docs/design-references` 里的对照截图，把那条 `-x` 去掉即可（约 87M）。

## 启动方式的区别

| 命令 | 用途 | 说明 |
|---|---|---|
| `npm run dev` | 日常查看/开发 | 页面按需编译，首次访问某个页面会慢几秒；左下角有 Next 开发指示器 |
| `npm run build` + `npm start` | 演示/交付 | 全部页面预渲染，访问更快、无开发指示器；`npm start` 默认也是 3000 端口 |

端口被占用时：`npm run dev -- -p 3001` 或 `PORT=3001 npm start`。
想让同一局域网的其他电脑访问：`npm run dev -- -H 0.0.0.0`，再用 `http://<你的IP>:3000` 打开。

## 需要提前告知对方的三件事

1. **Node 版本**：[package.json](package.json) 声明 `"node": ">=24"`，建议装 Node 24 LTS。对方若用 Node 18/20，可能安装或运行异常。
2. **首次 `npm ci` 需要联网**访问 npm registry。
3. **Google Fonts 是唯一的离线隐患**：[layout.tsx:2](src/app/layout.tsx#L2) 用了 `next/font/google` 的 Geist 字体，`next dev`/`next build` 时会去 `fonts.googleapis.com` 下载字体文件，访问不了 Google 的网络环境会直接启动失败。而这两个字体变量 `--font-geist-sans` / `--font-geist-mono` 目前**没有被任何样式使用**，所以完全可以去掉。需要的话我可以现在把它改成系统字体，这样对方即使离线、或在国内网络环境也能正常启动。

另外提醒：**不要**在共享包里带 `.next`。即便同是 macOS，把旧构建直接给别人也可能遇到缓存/路径问题；让对方自己 `npm ci` 后重新构建最稳妥。如果对方只想“看页面、不想装 Node”，可以发 `output: "standalone"` 的构建产物（`.next/standalone` + `public` + `.next/static`，用 `node server.js` 启动），但要求对方与你的操作系统/CPU 架构一致。
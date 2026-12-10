# 快鲸资产管理系统帮助文档（静态克隆）

已完成菜单：**入门**（8 页）、**数据中心**（10 页），共 18 个内容页 + 1 个入口页。

- 源站：`https://help.kuaijingai.com/v3/`（VitePress v1.3.2）
- 本地目录：`src/doc/`（静态 HTML，可 `file://` 直接打开，也可用任意静态服务器）
- 入口：`src/doc/index.html`

## 页面映射（入门菜单全部层级）

| 侧边栏路径 | 源 URL | 本地文件 |
| --- | --- | --- |
| 入门 / 系统初始化事项清单 | `/v3/bypgus0vs1er6koc.html` | `bypgus0vs1er6koc.html` |
| 入门 / 快速使用流程图 | `/v3/dusw5ael899g3ik2.html` | `dusw5ael899g3ik2.html` |
| 入门 / 楼宇各角色登录端口 | `/v3/lgyhrnvgdmmd2r3g.html` | `lgyhrnvgdmmd2r3g.html` |
| 入门 / 基本操作 / 注册/登录账号 | `/v3/kle1unrzqgb5qbzk.html` | `kle1unrzqgb5qbzk.html` |
| 入门 / 基本操作 / 成员/部门 | `/v3/uxgly8m65agzem6c.html` | `uxgly8m65agzem6c.html` |
| 入门 / 基本操作 / 个人信息修改 | `/v3/lg3f5zwt0sdrg4sc.html` | `lg3f5zwt0sdrg4sc.html` |
| 入门 / 升级日志 | `/v3/ndgiezckpbyhsges.html` | `ndgiezckpbyhsges.html` |
| 入门 / 联系我们 | `/v3/hgfyklmgiz672xem.html` | `hgfyklmgiz672xem.html` |

## 数据中心菜单页面映射

| 侧边栏路径 | 源 URL | 本地文件 |
| --- | --- | --- |
| 数据中心 / 工作台 | `/v3/hwn31e4zplh09lfz.html` | `hwn31e4zplh09lfz.html` |
| 数据中心 / 数据看板 | `/v3/pirvis7c7r6t80rg.html` | `pirvis7c7r6t80rg.html` |
| 数据中心 / 剖面图 / 资管房态图 | `/v3/tb3nvnb6im4b9ux2.html` | `tb3nvnb6im4b9ux2.html` |
| 数据中心 / 剖面图 / 物管房态图 | `/v3/oc4d7o12axcwhy5r.html` | `oc4d7o12axcwhy5r.html` |
| 数据中心 / 剖面图 / 公寓房态图 | `/v3/zuprrgdxwww80q6u.html` | `zuprrgdxwww80q6u.html` |
| 数据中心 / 剖面图 / 车位房态图 | `/v3/sdcb52o6b0xq08y7.html` | `sdcb52o6b0xq08y7.html` |
| 数据中心 / 报表统计 / 财务报表 | `/v3/elmkemici6xhhgkk.html` | `elmkemici6xhhgkk.html` |
| 数据中心 / 报表统计 / 收入报表 | `/v3/ly4f21xtgw8hll92.html` | `ly4f21xtgw8hll92.html` |
| 数据中心 / 报表统计 / 退房报表 | `/v3/eqp30gdgnc8rm8dw.html` | `eqp30gdgnc8rm8dw.html` |
| 数据中心 / 数据可视化 / 2D鸟瞰图 | `/v3/clnuz8o2dcyo4522.html` | `clnuz8o2dcyo4522.html` |

## 资产

- `src/doc/assets/style.css` — VitePress 原样式；字体已内联为 `data:font/woff2`，避免 `file://` 下的 CORS 限制。
- `src/doc/assets/fonts/` — 原始 Inter woff2 文件（保留备查）。
- `src/doc/assets/images/` — 站点 logo 与全部正文截图（43 张，OSS 的 `w_1800` 压缩版本）。
- `src/doc/assets/app.js` / `app.css` — 静态页补齐的交互与少量样式。

## 实现说明

- 页面 HTML 取自源站**水合后**的 DOM，保留原 DOM、`data-v-*` 作用域属性与完整侧边栏结构。
- `src/doc` 内已克隆页面的链接改为相对路径；未克隆的菜单项指向线上帮助文档。
- 源站 VitePress 的 SSR 会丢弃 Markdown 中的原始 HTML 块（例如 `<font>` 包裹的 FAQ 标题与答案，如「A1：您可以通过总后台【用户管理】…」）。这些内容只在客户端水合后出现，因此克隆必须保存水合后的 DOM，而不是 `curl` 到的 SSR HTML。
- 静态补齐的交互：侧边栏展开/收起、当前页高亮、右侧目录滚动定位、移动端菜单、明暗主题切换（`vitepress-theme-appearance`）、页面内搜索（Cmd/Ctrl+K，仅检索已克隆页面）、图片点击放大、返回顶部。

## 未克隆 / 差异

- 搜索为本地简易检索，不接入源站 DocSearch 索引。
- 侧边栏中「入门」以外的菜单仍指向 `https://help.kuaijingai.com/v3/...`，后续步骤克隆后再改为本地相对链接。

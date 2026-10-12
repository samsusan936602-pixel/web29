# BrewCraft Lab Shopify 交付说明

交付日期：2026-08-27  
主题根目录：`theme/`  
可上传包：`theme/BrewCraft-Lab-Batch-Ledger.zip`

## 本次完成

- 已完成独立 Shopify Online Store 2.0 主题：Liquid、JSON templates、Sections、Blocks、theme settings、Cart Drawer、产品/集合/搜索/内容模板齐全。
- 首页采用 Batch Ledger 视觉并按 Hero → 酿造流程 → 精选商品 → BrewCraft Method → Learn/Batch Notes → Newsletter 排列。Hero 和 Method 默认使用已确认品牌资产，主题编辑器可覆盖图片、文案、CTA、Collection 与 Blog。
- 已将 100 个产品设为 Active；每个产品为一个 `Default Title` 变体，库存追踪已开启，库存为 1000，重量未填写。
- 已创建并填充五个手动集合：`starter-kits`（19）、`fermentation`（20）、`testing-tools`（20）、`bottling-accessories`（21）、`cleaning-tools`（20）。
- 已上传 99 个商品图片和 5 个集合图。`BCL-CL-020 / Craft a Brew Carboy Cleaning Brush` 的本地源图片不存在，未使用替代图。
- `BrewCraft Lab - Batch Ledger Source Parity v2`（`gid://shopify/OnlineStoreTheme/154076577927`）已由店铺所有者发布为当前 `MAIN` 主主题，内含与源站对齐的首页与加固后的商品页。后续自动化不会写入该线上主主题。
- 企业资料更新已准备在未发布 Theme `BrewCraft Lab - Business Details Update`（`gid://shopify/OnlineStoreTheme/154223804551`）：页脚将显示法定企业名称、企业地址和支持邮箱，且这些字段可在 Theme Editor 中维护。由于该更新涉及当前线上主主题，需由店铺所有者手动发布此草稿。
- 商品详情页已采用 Shopify 原生产品、变体、媒体和库存可售状态：图片缩略图切换、数量控制、价格/SKU/可售状态同步、无变体媒体时的首图回退，以及 Shopify Product Recommendations。商品卡仅对单变体商品直接加购；多变体商品先进入详情选择实际选项。
- 已创建 `BrewCraft Main Menu` 及 Shop、Company、Support 三个页脚导航菜单；主题可自动读取这些菜单。
- 已准备审核型 CSV、商品审核映射、图片映射、Learn/页面备份、菜单草案和 301 Redirect 映射。

## 没有执行的线上操作

- 未通过自动化发布 Theme；v2 已由店铺所有者手动发布为主主题。后续不会自动写入当前主主题，以免覆盖正在使用中的前台。storefront password 已用于远程预览复核，浏览器会话已清除。
- 未创建或发布 Pages、Blog、Articles、Policies、Redirects。
- 未修改付款、税务、配送、市场、Customer Accounts、订阅服务、域名或店铺设置；未创建任何订单。

## 关键交接文件

| 文件 | 用途 |
|---|---|
| `audit/迁移审计报告.md` | 源站审计、页面映射、授权风险、线上目录执行记录 |
| `audit/深度复核报告.md` | Theme Check、静态检查、构建和 ZIP 核验结果 |
| `客户上线检查清单.md` | 店铺所有者在发布前必须完成的项目 |
| `import/products.csv` | 保守的重导入/回滚用 Draft CSV；不是本次已激活目录的来源 |
| `import/product-review-map.csv` | 每个商品的 Vendor、价格、SKU、图片权利、变体、合规复核表 |
| `import/redirects.csv` | 源路径到 Shopify URL 的 301 映射候选 |

## 重要运营说明

用户明确授权了本次产品、图片和集合的上传及 Active 状态。该授权不等同于供应商销售权、媒体版权或价格/促销/合规确认。当前在线商品的 Vendor、SKU、商品文案、价格、库存、税务、配送、条码、图片权利和产品合规信息，仍须由店铺所有者在正式开放销售前逐项复核并替换。

当前店铺没有 Online Store sales channel publication，商品仅发布到 Microsoft Copilot；因此原生 `/collections/*`、产品页和精选商品区尚不能对顾客提供真实目录。启用 Online Store 后，主题会自动改用已创建的集合和导航，无需发布或替换当前主主题。

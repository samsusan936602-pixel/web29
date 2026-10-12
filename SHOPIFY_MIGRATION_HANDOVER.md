# BrewCraft Lab → Shopify 迁移交接文档

更新日期：2026-08-26  
当前源码目录：`E:\web\web29`

## 1. 迁移目标

将 BrewCraft Lab 从目前的 Next.js 前端原型迁移为可上线的 Shopify 商店。目标不是把 React 页面逐行翻译成 Liquid，而是保留已确认的品牌视觉、目录信息架构与内容，同时由 Shopify 接管真实的商品、购物车、结账、支付、客户账户、订单、税费和物流能力。

品牌：**BrewCraft Lab**  
定位：家庭酿造与发酵工具品牌；售卖工具、配件和工作台组织用品，不售卖酒类或酿造原料。  
市场：美国；当前文案以 Denver, Colorado 为背景，但所有公司信息仍是占位数据，必须在上线前替换。

## 2. 信息可信度与不可回退规则

`HANDOVER.md` 是较早的项目记录，其中首页结构、配色、图片数量、支付状态和部分“已知限制”已经过时。迁移时请按以下优先级判断：

1. 当前源代码与 `src/lib/data/scraped-products.json`
2. 本文档
3. `HANDOVER.md`（仅作历史背景参考）

必须遵守：

- 不在任何顾客可见位置出现 `demo`、`test mode`、`coming soon`、`payment processing is not active`、待上线或等价提示。
- 不复刻当前 Next.js 的模拟结账、模拟账户、模拟订单成功流程；统一切换为 Shopify 原生流程。
- 不用 AI 图替换可购买商品的商品图。AI 生成图仅可作为非商品的品牌/编辑内容图。
- 不把 Amazon、第三方零售商或供应商来源的数据视为可直接商用的最终商品资料；必须先取得销售授权、真实 SKU、价格、库存、图片使用权和商品文案确认。

## 3. 当前项目快照

| 项目 | 当前事实 |
|---|---|
| 技术 | Next.js 16、React 19、TypeScript、Tailwind CSS v4、Framer Motion、Zustand |
| 页面 | 27 个路由，最近一次 `npm run build` 通过 |
| 目录 | 100 个产品、5 个商品分类 |
| 商品图片 | `scraped-products.json` 引用 100 张本地主图；目录中另有历史/补充图片，不应盲目全部导入 |
| 商品变体 | 当前数据 0 个真实变体、0 个多图商品；迁移前需按真实货源补齐 |
| 推荐商品 | 5 个 `featured`，5 个 `bestSeller` |
| 促销价格 | 33 个商品具有 `compareAtPrice`，需重新核验，不可直接发布 |
| 内容 | About、Learn（3 篇）、Community、Contact、8 个政策页 |
| 当前首页 | 已重做为 **Batch Ledger** 编辑式视觉，且已加入两张本地品牌宣传图 |

### 商品分类与数量

| Shopify Collection Handle | 名称 | 数量 |
|---|---:|---:|
| `starter-kits` | Starter Kits | 19 |
| `fermentation` | Fermentation | 20 |
| `testing-tools` | Testing Tools | 20 |
| `bottling-accessories` | Bottling Accessories | 21 |
| `cleaning-tools` | Cleaning Tools | 20 |

商品源字段的历史统计：Amazon 89、`curated` 6、`verified-vendor` 5。该字段仅是数据来源痕迹，不代表可销售授权。

## 4. 当前品牌与首页视觉（迁移优先保留）

### 视觉方向

已确认的首页方向为 **Batch Ledger**：有温度的家庭工作间、深青绿色工坊、旧纸张、笔记与精密测量工具。它应该看起来像认真记录每一批次的酿造工作台，而不是泛化的酒类网站，也不是黑铜色的模板商城。

首页要点：

- 全宽摄影 Hero；左侧深青绿色高对比文案面板，右侧是工坊人物与器具。
- 标题：`Make something worth sharing.`
- 主 CTA：`Build your setup`；次 CTA：`Shop equipment`。
- 分类以酿造流程组织：Prepare、Measure、Ferment、Package；Cleaning 作为补充流程区。
- 商品区保留真实商品图，使用纸张色、细网格、编号、衬线标题与紧凑无衬线/等宽标签。
- 方法区使用静物工作台图，不呈现虚构可销售商品。
- 保留可访问性：可见键盘焦点、足够对比度、减少动效偏好。

### 首页的最新本地宣传图

| 用途 | 文件 | 说明 |
|---|---|---|
| Hero 背景 | `public/images/brand/hero-batch-ledger-workshop-v1.png` | 1672 × 941；人物在右侧，左侧留文案空间 |
| 方法区 | `public/images/brand/method-batch-ledger-workbench-v1.png` | 1122 × 1402；笔记本、量杯、金属工具的垂直静物 |

这两张图可迁移为 Shopify Files/CDN 文件或主题 `assets`。推荐使用 Shopify Files 并由 Theme Editor 配置为图片选择器，便于后续替换。

### 颜色与排版指引

首页的最新 token：

| 角色 | 色值 |
|---|---|
| Paper | `#F3EEE3` |
| Ink | `#172B31` |
| Deep teal | `#16363C` / `#10262C` |
| Terracotta CTA | `#A9472B` |
| Soft salmon accent | `#E4A087` |
| Light copy | `#F4EDDF` |
| Divider | `#C9C0B2` |

优先使用编辑感的高对比衬线标题、简洁无衬线正文和小号等宽大写标签。保留现有“纸张 + 深青工坊 + 陶土红”体系；不要把首页回退为旧版黑铜色渐变 UI。

## 5. 可迁移资产与源文件地图

| 内容 | 源位置 | Shopify 落点 |
|---|---|---|
| 商品数据 | `src/lib/data/scraped-products.json` | 经审核后导入 Products；先生成审阅表/CSV 或通过 Admin API 创建草稿商品 |
| 类型定义 | `src/lib/types/index.ts` | 商品导入字段映射参考 |
| 分类定义 | `src/lib/data/categories.ts` | 5 个手动或自动 Collection、导航菜单 |
| 产品查询与推荐逻辑 | `src/lib/data/products.ts` | Collection、推荐产品、Search & Discovery 配置 |
| 全局导航 | `src/components/layout/Header.tsx` | Shopify Navigation + `sections/header.liquid` |
| 页脚与政策链接 | `src/components/layout/Footer.tsx` | `sections/footer.liquid` + Shopify policy objects |
| 首页装配 | `src/app/page.tsx` | `templates/index.json` + 可配置的 Section 顺序 |
| Hero | `src/components/home/HeroSection.tsx` | 自定义 `batch-ledger-hero` section |
| 分类流程网格 | `src/components/home/CategoryGrid.tsx` | `brew-stage-grid` section |
| 精选商品 | `src/components/home/BestSellers.tsx` | `featured-collection` section，数据从 Collection 读取 |
| 方法区 | `src/components/home/BrandStory.tsx` | `brew-method` section |
| 学习内容入口 | `src/components/home/BatchNotes.tsx` | `batch-notes` section，链接 Blog/Pages |
| 邮件订阅 | `src/components/home/Newsletter.tsx` | Shopify Forms、Klaviyo 或已选 ESP 的真实表单 |
| 商品详情 | `src/app/product/[slug]/page.tsx` | `templates/product.json` / `main-product` section |
| 商品列表与分类页 | `src/app/shop/**` | `collection` 模板 + 原生 Shopify Search |
| 静态内容页 | `src/app/about`、`learn`、`community`、`contact` | Shopify Pages 或 Blog（建议 Learn → Blog） |
| 政策 | `src/app/policies/**` | Shopify Admin → Settings → Policies；必要说明作为页面补充 |
| 商品图片 | `public/images/products/` | 仅从商品 JSON 的 `images[]` 映射导入，且先完成权利核验 |
| 其他编辑图 | `public/images/hero/` | 对应 Page/Blog/Collection 媒体；使用前检查来源许可 |

## 6. Next.js 路由到 Shopify 的映射

| 当前路径 | Shopify 实现 |
|---|---|
| `/` | `templates/index.json`，由可配置首页 Sections 组成 |
| `/shop` | `/collections/all` 或名为 “All equipment” 的集合 |
| `/shop/[category]` | `/collections/{handle}` |
| `/product/[slug]` | `/products/{handle}` |
| `/cart` | 原生 Shopify cart 页面 + AJAX cart drawer |
| `/checkout` | Shopify 托管 checkout；主题只调用 `routes.cart_url` 或 checkout 按钮 |
| `/account/*` | Shopify Customer Accounts / classic customer accounts；不迁移 mock 表单 |
| `/learn` 与 3 篇文章 | Shopify Blog `journal`（推荐）及其 Articles，或 Pages |
| `/about`、`/community` | Shopify Pages |
| `/contact` | Shopify Page + `{% form 'contact' %}` |
| `/policies/*` | Shopify policy URL/objects；必要时补充 Page |
| `/search` | Shopify 原生 Search，Header 使用 `routes.search_url` |

上线前应建立 301 Redirects：`/shop` → `/collections/all`，旧分类、旧产品、学习文章和政策路径逐项映射到 Shopify 新 URL。不要让现有搜索收录直接变成 404。

## 7. Shopify 实施要求

### 主题

- 使用 Shopify Online Store 2.0 的 Liquid / JSON templates / Sections / Blocks，优先构建独立主题目录，不污染现有 Next.js 源码。
- 首先检查是否已有 Shopify store、主题仓库、Shopify CLI 与主题 ID。没有管理员授权时，只创建本地可审阅的主题；不得修改在线店铺。
- Hero、方法区、各首页文本、CTA、精选 Collection、图片必须可在 Theme Editor 配置。
- 使用 Shopify 原生 `product`, `collection`, `cart`, `routes`, `linklists`, `shop` 变量；不要把 JSON 写死在 Liquid。
- 购物车使用 Shopify AJAX Cart API 或主题原生实现；结账用 Shopify checkout。
- 支付标识只能显示 Shopify 当前启用的支付方式，例如使用 `shop.enabled_payment_types` 与 `payment_type_svg_tag`。不要沿用自绘或未经验证的支付 logo。
- 商品结构化数据、canonical、Open Graph、sitemap 应优先采用 Shopify 原生 SEO 能力；仅在确有缺口时增加符合 schema.org 的 JSON-LD。
- 使用 CSS 动效并遵守 `prefers-reduced-motion`，不必迁移 Framer Motion。

### 商品与内容导入

当前 JSON 适合做导入参考，不是可直接上传的 Shopify CSV。它没有可靠的变体、库存、重量、供应商、条码、真实多媒体、税务分类或销售授权信息。

正确顺序：

1. 先建立“商品主数据审核表”：保留/下架、供货商、真实 SKU、成本、售价、库存、重量、HS/税务字段、变体、图片权利、合规状态。
2. 将合格商品创建为 Draft；为每项补足 `Title`、`Handle`、HTML 描述、`Vendor`、`Product Type`、`Tags`、价格、`Compare-at price`、SKU、库存及媒体。
3. 通过 Shopify Admin 导入、GraphQL Admin API 或经过验证的 CSV 工具上传。产品 CSV 的图片列需要可公开访问的 HTTPS URL；不能直接填写本地 `public/...` 路径。
4. 商品审核后才加入 5 个 Collection，并配置 `featured` / `bestSeller` 作为标签或 Collection 规则。
5. 用 Shopify Search & Discovery 配置相关商品、筛选器与搜索同义词。

建议标签：`featured`、`best-seller`、`starter-kits`、`fermentation`、`testing-tools`、`bottling-accessories`、`cleaning-tools`、`home-brewing`。`featured` 与 `best-seller` 是当前 JSON 标记的语义，并非真实销量证明。

### 合规和真实运营资料

- 目前姓名、地址、电话和邮箱均为占位符。上线前必须替换为真实法定主体和客户支持信息。
- Shipping、Returns、Refund、Privacy、Cookie、Terms、Accessibility、FAQ 的现有文本仅是前端草稿；需以实际履约、退货地址、适用州法、数据处理和律师意见为准。
- 当前产品文案、评论分数、评论数量、促销价以及品牌归属均需供应商/法务核验。未经授权不能导入或发布。
- Newsletter 必须连接真实同意记录与邮件服务；不要保留“点一下就成功”的假提交。
- Cookie/隐私同意应采用 Shopify Customer Privacy API 或合规应用，并按目标市场配置。

## 8. 验收清单

在迁移完成前逐项验证：

- [ ] 主题在桌面与移动端保留 Batch Ledger 的信息层级与摄影氛围。
- [ ] 首页 Hero、方法区使用最新两张品牌图；商品卡使用审核通过的真实商品媒体。
- [ ] 5 个 Collection、100 个经过审核的商品、产品 handle、价格、库存、变体和图片均正确。
- [ ] Header、Footer、Search、Collection filters、Add to Cart、cart drawer 和 checkout 链路真实可用。
- [ ] 原生 payment icons 仅展示店铺实际启用的方式。
- [ ] Customer accounts、Contact、newsletter、政策页面及 cookie privacy 流程均连接真实服务。
- [ ] 无顾客可见的演示、测试、待上线、模拟结账或虚假成功提示。
- [ ] 配置 SEO title/description、产品/collection metadata、图片 alt 文本、robots、sitemap、域名和 301 redirects。
- [ ] 用 Shopify Theme Check、主题预览及至少一次测试订单完成 QA。

## 9. 推荐的新对话起点

将 `SHOPIFY_MIGRATION_PROMPT.md` 的完整内容复制到新的对话，并确保新对话拥有 `E:\web\web29` 的工作区访问权限。

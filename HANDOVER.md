# BrewCraft Lab — 独立站交接文档

## 项目概述

| 项目 | 说明 |
|---|---|
| 品牌名 | BrewCraft Lab |
| Slogan | Tools For Small Batch Creators |
| 定位 | Home Brewing & Fermentation Lifestyle Brand（工具/配件/组织管理，非酒类/原料） |
| 技术栈 | Next.js 16 + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand |
| 部署模式 | 静态前端，API 接口预留（mock 数据，后端对接时替换实现） |
| 公司所在地 | 美国科罗拉多州 Denver |
| 目标用户 | 美国 30-65 岁男性，精酿爱好者/DIY 玩家 |
| 项目路径 | E:\web\web29 |

---

## 快速启动

```bash
cd E:\web\web29
npm install        # 安装依赖
npm run dev        # 开发模式 (http://localhost:3000)
npm run build      # 生产构建
npm run start      # 生产模式运行

# 自定义端口
node node_modules/next/dist/bin/next dev -p 3011
```

---

## 当前状态

| 维度 | 数据 |
|---|---|
| 页面总数 | 27 |
| 产品总数 | 100（5个分类） |
| 本地图片 | 156 个（全部本地化，0远程URL） |
| 组件文件 | 46 个 .tsx |
| 政策页面 | 8 个 |
| Build | 0错误0警告 |

### 分类分布
| 分类 | 产品数 |
|---|---|
| Starter Kits | 19 |
| Fermentation | 20 |
| Testing Tools | 20 |
| Bottling Accessories | 21 |
| Cleaning Tools | 20 |

> 注意：brewing-workspace 分类已删除（0产品），Header/Footer/sitemap 已清理引用。

---

## 配色系统

```
背景最深     #0F0B08
背景主色     #1A1410
背景次级     #2B2318
卡片背景     微渐变 linear-gradient(135deg, #2B2318, #241D16)
铜色（品牌） #B87333  — 仅用于 CTA 按钮、链接 hover、装饰图标
亮铜         #D4924A
奶油白       #F5F0E6  — 用于价格数字、标题文字
钢灰         #8A8A8A  — WCAG AA 合规 (4.5:1+)
浅钢灰       #9A9A9A
成功绿       #4A7C59
```

---

## 网站结构（27 页面）

```
/ (首页)
├── Hero — Create Your Own Small Batch Brew
├── Category Grid — Tools For Every Stage (3个主分类 + 2个副分类)
├── Best Sellers — 5个爆款产品
├── Process Timeline — Prepare → Ferment → Monitor → Store → Enjoy
├── Brand Story — We Don't Sell Beer. We Sell the Craft.
└── Newsletter — 邮件订阅

/shop (全产品列表，100个产品，含搜索功能)
├── /shop/starter-kits (19 products)
├── /shop/fermentation (20 products)
├── /shop/testing-tools (20 products)
├── /shop/bottling-accessories (21 products)
└── /shop/cleaning-tools (20 products)

/product/[slug] (产品详情页)
├── JSON-LD 结构化数据 (Product + BreadcrumbList)
├── 多图轮播
├── 变体选择器
├── 规格表
├── Add to Cart（含"Added!"反馈动画）
├── 信任徽章（免运费/7天退换/安全结账）
└── 相关产品推荐

/cart (购物车页)
/checkout (三步结账：信息→配送→支付)
/account/login (登录 + 社交登录按钮)
/account/register (注册 + 表单验证)
/account (账户面板)
/account/forgot-password (忘记密码)

/learn
├── /learn/beginner-guide (新手指南)
├── /learn/brewing-tips (酿造技巧)
└── /learn/setup-ideas (工作站搭建)

/community (社区)
/about (关于我们)
/contact (联系我们)

/policies (政策索引页)
├── /policies/shipping (运输政策)
├── /policies/returns (退换货政策 — 7天)
├── /policies/refund (退款政策)
├── /policies/privacy (隐私政策 — CCPA + Colorado Privacy Act)
├── /policies/cookie (Cookie 政策)
├── /policies/terms (服务条款 — 科罗拉多州法律)
├── /policies/accessibility (无障碍声明 — ADA/WCAG 2.1 AA)
└── /policies/faq (常见问题)

/error.tsx (错误边界)
/not-found.tsx (404页面)
/loading.tsx (加载动画)
```

---

## 技术架构

```
src/
├── app/
│   ├── layout.tsx              # 根布局（JSON-LD Organization+WebSite、OG meta、Cookie同意）
│   ├── page.tsx                # 首页
│   ├── globals.css             # 全局样式 + 配色变量 + 动画
│   ├── error.tsx               # 错误边界
│   ├── not-found.tsx           # 404 页面
│   ├── loading.tsx             # 加载动画
│   ├── shop/                   # 商城
│   │   ├── page.tsx            # 全产品列表（含搜索）
│   │   ├── layout.tsx          # Shop metadata
│   │   └── [category]/page.tsx # 分类页
│   ├── product/[slug]/page.tsx # 产品详情（JSON-LD Product+Breadcrumb）
│   ├── cart/page.tsx           # 购物车
│   ├── checkout/page.tsx       # 结账
│   ├── account/                # 账户
│   ├── learn/                  # 学习
│   ├── about/                  # 关于
│   ├── community/              # 社区
│   ├── contact/                # 联系
│   └── policies/               # 政策（8个页面）
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # 导航栏（搜索功能、购物车、移动端菜单、hydration修复）
│   │   ├── Footer.tsx          # 页脚（链接、CCPA链接、Newsletter表单）
│   │   ├── CartDrawer.tsx      # 滑出式购物车（变体匹配）
│   │   └── CookieConsent.tsx   # Cookie 同意横幅
│   ├── home/
│   │   ├── HeroSection.tsx     # Hero（暖色叠加层）
│   │   ├── CategoryGrid.tsx    # 分类网格
│   │   ├── BestSellers.tsx     # 爆款产品
│   │   ├── ProcessTimeline.tsx # 制作流程
│   │   ├── BrandStory.tsx      # 品牌故事
│   │   └── Newsletter.tsx      # 邮件订阅
│   ├── ui/
│   │   └── PaymentIcons.tsx    # 支付方式 SVG 图标（7种）
│   └── policies/
│       └── PolicyLayout.tsx    # 政策页面通用布局
├── lib/
│   ├── types/index.ts          # TypeScript 类型定义
│   ├── stores/cart-store.ts    # Zustand 购物车+用户状态（变体匹配）
│   ├── api/client.ts           # API 客户端（预留后端接口）
│   └── data/
│       ├── products.ts         # 产品查询函数
│       ├── categories.ts       # 分类数据（5个分类）
│       └── scraped-products.json  # 100个产品数据
└── public/
    ├── images/
    │   ├── products/           # 100个产品图
    │   └── hero/               # 12个展示图
    ├── robots.txt
    └── sitemap.xml
```

---

## API 接口预留

所有接口在 `src/lib/api/client.ts` 中定义，当前返回 mock 数据，后端对接时替换实现：

```
POST /api/auth/login        → { token, user }
POST /api/auth/register     → { token, user }
POST /api/auth/logout       → { success }
GET  /api/products          → { products[], pagination }
GET  /api/products/[slug]   → { product, related[] }
GET  /api/cart              → { items[] }
POST /api/cart/add          → { items[] }
POST /api/cart/update       → { items[] }
POST /api/checkout          → { orderId, status }
GET  /api/user/profile      → { user }
PATCH /api/user/profile     → { user }
```

---

## 政策合规清单

| 要求 | 状态 | 文件 |
|---|---|---|
| 退换货 7 天（非30天） | ✅ | `/policies/returns` |
| 科罗拉多州法律管辖 | ✅ | `/policies/terms` |
| CCPA 合规 | ✅ | `/policies/privacy` |
| Colorado Privacy Act | ✅ | `/policies/privacy` |
| Cookie 同意横幅 | ✅ | `CookieConsent.tsx` |
| "Do Not Sell My Personal Information" 链接 | ✅ | `Footer.tsx` |
| 独立退款政策 | ✅ | `/policies/refund` |
| 独立 Cookie 政策 | ✅ | `/policies/cookie` |
| ADA / WCAG 2.1 AA 无障碍声明 | ✅ | `/policies/accessibility` |
| robots.txt | ✅ | `public/robots.txt` |
| sitemap.xml | ✅ | `public/sitemap.xml` |
| JSON-LD 结构化数据 | ✅ | Organization + WebSite + Product + BreadcrumbList |
| Open Graph + Twitter Card | ✅ | `layout.tsx` |
| 支付图标（SVG，非文字） | ✅ | `PaymentIcons.tsx`（Visa/Mastercard/Amex/Discover/PayPal/Apple Pay/Google Pay） |
| 不卖酒类/原料声明 | ✅ | `/policies/terms` + `/policies/faq` |
| WCAG AA 对比度 | ✅ | #8A8A8A (4.5:1+) |
| 政策日期 | ✅ | July 2026 |

---

## 支付方式

SVG 图标（非文字），位于 `PaymentIcons.tsx`：
- Visa / Mastercard / American Express / Discover / PayPal / Apple Pay / Google Pay

---

## 图片资产

| 类型 | 数量 | 位置 |
|---|---|---|
| 产品图 | 100 | `public/images/products/` |
| 展示图 | 12 | `public/images/hero/` |
| 总计 | 112 | 全部本地化，0远程URL |

展示图清单：
- `hero-workspace.jpg` — 首页 Hero
- `hero-starter-kits.jpg` — Starter Kits 分类
- `hero-fermentation.jpg` — Fermentation 分类
- `hero-shop.jpg` — Shop 页面
- `hero-about.jpg` — About 页面
- `hero-cleaning.jpg` — Cleaning Tools 分类
- `hero-bottling.jpg` — Bottling 分类
- `hero-process.jpg` — Learn 页面 Hero
- `learn-beginner.jpg` — 新手指南
- `learn-tips.jpg` — 酿造技巧
- `learn-setup.jpg` — 工作站搭建

### 图片质量
- 87% 达到 30KB+ 合格质量
- 13张仍偏小（<30KB），主要是小配件类，Amazon/其他电商源未找到高清匹配
- 产品图来源：Amazon 商品页（同一链接抓取名称+图片+价格）

---

## 已实现功能

| 功能 | 状态 |
|---|---|
| 购物车（Zustand 持久化 + 变体匹配） | ✅ |
| 滑出式 CartDrawer | ✅ |
| 三步结账流程 | ✅ |
| 订单确认页 | ✅ |
| 登录/注册（SPA导航） | ✅ |
| 忘记密码页 | ✅ |
| 搜索功能（Header → /shop?search=） | ✅ |
| 产品详情 JSON-LD | ✅ |
| 面包屑导航 | ✅ |
| Add to Cart 反馈动画 | ✅ |
| Cookie 同意横幅 | ✅ |
| Loading 状态 | ✅ |
| Error 边界 | ✅ |
| 404 页面 | ✅ |
| Newsletter 表单（Footer） | ✅ |
| 社交登录按钮（Google/Facebook） | ✅ |
| 产品卡片等高对齐 | ✅ |
| Hero 暖色叠加 | ✅ |

## 已知限制

1. **无后端** — 登录/注册/结账使用 mock 数据，需对接真实 API
2. **搜索** — 前端搜索（搜索100个产品），大数据量时需改为后端搜索
3. **Account 子页面** — Orders/Wishlist/Addresses/Settings 标记为 "Coming Soon"
4. **Community** — 页面内容较简单，只有统计数据和订阅表单
5. **Newsletter 表单** — UI 完整但未接通邮件服务
6. **字体** — 使用系统字体栈（移除了 Google Fonts 以避免构建时网络依赖）
7. **13张产品图偏小** — 小配件类，多电商源均未找到高清匹配
8. **支付** — demo 状态，政策已注明"支付处理未激活"

---

## 需要填写的公司资料

以下占位信息需要替换为真实数据：

| 项目 | 当前占位值 | 需替换为 |
|---|---|---|
| 域名 | brewcraftlab.com | 真实域名 |
| 邮箱 | support@brewcraftlab.com | 真实客服邮箱 |
| 隐私邮箱 | privacy@brewcraftlab.com | 真实隐私邮箱 |
| 无障碍邮箱 | accessibility@brewcraftlab.com | 真实无障碍邮箱 |
| 电话 | +1 (303) 555-0142 | 真实科州电话 |
| 地址 | Denver, Colorado | 真实科州地址 |
| 社交媒体链接 | 已移除（Footer 无社交图标） | 如需可添加 |

### 需要检查的文件（含公司信息）
- `src/app/layout.tsx` — JSON-LD 中的地址、电话、邮箱
- `src/app/policies/shipping/page.tsx` — 电话、邮箱
- `src/app/policies/returns/page.tsx` — 电话、邮箱
- `src/app/policies/refund/page.tsx` — 电话、邮箱
- `src/app/policies/privacy/page.tsx` — 电话、邮箱、隐私邮箱
- `src/app/policies/cookie/page.tsx` — 电话、邮箱
- `src/app/policies/terms/page.tsx` — 电话、邮箱
- `src/app/policies/accessibility/page.tsx` — 电话、邮箱、无障碍邮箱
- `src/app/contact/page.tsx` — 电话、邮箱、地址
- `src/app/about/page.tsx` — 地址
- `public/robots.txt` — 域名
- `public/sitemap.xml` — 域名

---

## 构建验证

```bash
npm run build
```

预期输出：
```
27 pages
0 errors, 0 warnings
所有页面 prerendered as static content
```

---

## 脚本工具

以下脚本位于 `scripts/` 目录，可用于维护和审查：

| 脚本 | 用途 |
|---|---|
| `full-review.js` | 全站自动审查（图片/URL/产品数据/SEO） |
| `deep-review.js` | 深度审查（产品数量/描述/规格/重复/功能） |
| `check-img-consistency.js` | 图片一致性检查 |
| `scrape-products.js` | 主爬虫（Amazon + MoreBeer） |
| `download-images.js` | 图片下载 |
| `upgrade-images.js` | Amazon 高清图升级 |
| `supplement-images.js` | AliExpress/MoreBeer/NorthernBrewer 补充 |
| `final-image-upgrade.js` | 最终图片优化 |
| `optimize-images.js` | 图片压缩（ffmpeg） |
| `re-scrape-images.js` | 重新抓取不相关产品图 |

---

## 后续工作清单

### 1. 公司资料填写（全局搜索替换）
- 域名、邮箱、电话、地址

### 2. 部署
- `npm run build` → 部署 `.next/` 到 Vercel / Netlify / 自建服务器
- 域名 DNS 指向部署平台
- 更新 `robots.txt` 和 `sitemap.xml` 中的域名

### 3. 后端对接
- 替换 `src/lib/api/client.ts` 中的 mock 实现
- 对接 Stripe/PayPal 支付
- 对接邮件服务（Newsletter）
- 对接用户认证系统

### 4. 内容补充（可选）
- Community 页面扩充
- Account 子页面实现（Orders/Wishlist/Addresses/Settings）
- 产品评论系统
- 最近浏览产品

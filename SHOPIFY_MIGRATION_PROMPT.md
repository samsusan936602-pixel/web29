# 新对话提示词：BrewCraft Lab Shopify 迁移

将以下内容完整复制到新的对话中：

---

我需要将 BrewCraft Lab 家庭酿造工具独立站迁移为可上线的 Shopify 商店。项目工作区在 `E:\web\web29`。

先完整阅读以下文件，再开始任何实现：

1. `E:\web\web29\SHOPIFY_MIGRATION_HANDOVER.md`（本次迁移的唯一最新交接依据）
2. `E:\web\web29\HANDOVER.md`（历史背景；如与现有代码或 Shopify 迁移交接冲突，以前两者为准）
3. `E:\web\web29\src\lib\data\scraped-products.json`
4. `E:\web\web29\src\lib\data\categories.ts`
5. `E:\web\web29\src\app\page.tsx` 和 `E:\web\web29\src\components\home\` 下的全部首页组件
6. `E:\web\web29\src\components\layout\Header.tsx`、`Footer.tsx`、`CartDrawer.tsx`

目标是将当前 Next.js 前端原型转换为 Shopify Online Store 2.0 店铺，而不是继续完善 Next.js 的 mock 功能。请自主推进，不要因为常规实现细节反复向我提问；只有当必须取得 Shopify 店铺凭据、域名、真实公司主体资料、供应商授权或不可逆的线上发布权限时才暂停并向我索取。

工作要求：

1. 先基于现有代码做 Shopify 迁移审计，给出精确的页面、数据、资产和功能映射，然后直接开始实施本地 Shopify 主题。
2. 不要破坏或覆盖 `E:\web\web29` 现有的 Next.js 源码。将新的 Shopify 主题放在清晰的独立目录中，例如 `E:\web\web29\shopify-theme`；如果已有主题目录或 Git 结构，先检查并顺应现有结构。
3. 使用 Shopify Online Store 2.0 标准：Liquid、JSON templates、Sections、Blocks、theme settings 和 Shopify CLI/Theme Check。优先让 Hero、首页区块、图片、CTA、精选 Collection 和文案可由 Theme Editor 配置。
4. 视觉必须保留最新确认的 **Batch Ledger** 风格：深青绿色工坊、纸张色、陶土红 CTA、编辑式编号/细网格、高对比衬线标题。首页优先读取并使用：
   - `public/images/brand/hero-batch-ledger-workshop-v1.png`
   - `public/images/brand/method-batch-ledger-workbench-v1.png`
   商品卡与分类卡必须继续使用真实商品图片；不得用 AI 图替换可购买商品图。
5. 首页目标结构：沉浸式 Hero → 按酿造流程的分类入口 → 精选商品 → BrewCraft Method → Learn/Batch Notes → Newsletter。请把旧 Next.js 的动画替换为克制的 CSS 动效，并尊重 `prefers-reduced-motion`。
6. Shopify 原生能力必须替代 mock：
   - Cart：Shopify AJAX cart 或主题原生 cart drawer；
   - Checkout：Shopify 托管 checkout；
   - Account：Shopify Customer Accounts；
   - Search：Shopify 搜索；
   - Contact：Shopify contact form；
   - Newsletter：Shopify Forms、Klaviyo 或已配置 ESP 的真实提交；
   - Payment methods：只从 `shop.enabled_payment_types` 动态渲染，不能硬编码或伪造支付品牌。
7. 顾客可见文案中，禁止出现任何 demo、test mode、not active、coming soon、待上线、模拟支付/结账或同义提示。也不要制造假的“下单成功”或“订阅成功”状态。
8. 当前 `scraped-products.json` 的 100 个商品是迁移参考数据，不是已授权的线上目录。先生成商品审核/导入映射和 Draft 导入方案，标明缺失的 Vendor、真实 SKU、库存、重量、变体、条码、图片授权、价格/促销价和合规信息。未经确认不得将第三方来源的图片、评论、价格或商品文案发布到 Shopify。
9. 将分类映射为 5 个 Shopify Collections：`starter-kits`、`fermentation`、`testing-tools`、`bottling-accessories`、`cleaning-tools`；将 Learn 映射为 Blog/Articles；将政策迁入 Shopify Policies/Pages。准备旧 URL 到 Shopify URL 的 301 Redirect 映射。
10. 当前公司地址、电话、邮箱、域名与政策文本含占位信息。将这些集中为主题设置或清晰的上线前待填项，不要假定为真实资料。
11. 完成后运行 Theme Check（如果环境可用）、本地主题预览/静态检查，并给出：已实现内容、待用户提供的真实运营资料、未执行的线上操作、商品导入所需的下一步，以及文件链接。

执行节奏：先写迁移审计和实施计划到项目文档，再按计划连续实现主题与导入准备；每完成一个有价值的阶段主动验证并继续。不得部署、发布主题、创建真实支付订单、修改线上 Shopify 店铺或导入产品到生产店，除非我在新对话中明确授权并提供所需访问权限。

---

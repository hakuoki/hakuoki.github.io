# 个人主页开发日志

本文件用于开发交接和进度回顾，按日期倒序追加。建立于 2026-12-09。
历史条目根据现有文件与聊天记录补录，不代表今天重新执行或验证过。

## 项目位置与入口

- 开发目录：本仓库的 `source` 分支；`main` 仅存放静态发布产物。
- 技术栈：Astro + TypeScript + Tailwind，保留 Aemeath 的 Svelte 组件，使用 React 扩展。
- 开发启动：`npm run dev -- --background`；访问终端实际输出的地址。
- 检查：`npm run check`；构建：`npm run build`。
- 个人内容说明：`docs/个人内容修改指南.md`。
- 图片素材说明：`docs/personal-images.md`。
- 原始迁移记录：`docs/reference-migration.md`。
- 面向访客的站点更新数据：`src/data/blog-changelog.ts`，与本开发日志分开维护。

## 2026-12-15｜GitHub Pages 发布准备

- 以 12 月 10 日的 Arcaea 开场与轻量化版本为基准，沿用原仓库的 source / main 分支分工。
- 加入 .nojekyll 以保留 Astro 的下划线资源目录，提供旧 Hexo 缓存的退出脚本。
- 发布前核对源文件和构建产物，排除本机目录、依赖目录和编辑备份。
- 验证：189 个文件类型检查通过（0 错误，0 警告，1 条旧 API 提示），静态构建 29 页，Pagefind 收录 6 页。两篇文章正文、履历等仍待补充。

## 2026-12-10｜代码审阅：可插拔与轻量化清理

- 目标：按「模块可插拔、尽量轻量、便于维护」原则审阅全站代码，移除冗余。改动前完整备份至对话 scratch 目录 `pre-review-backup.tgz`（当前 worktree 的 git 链接失效，无法用 git 回滚）。
- 开场模块：
  - `homePortfolioIntro.ts` 新增 `enabled` 总开关；关闭后不挂载组件、不输出防闪烁脚本与导航隐藏类，设置面板入口同步隐藏。
  - 移除 Motion Lab 调试面板（HTML/CSS/JS 约 270 行）、`?intro=lab`、倍速/视差开关/读数、预设按钮与「预览快门」等死逻辑；`data-ak-preset` 更名为 `data-preset`。`ArcaeaIntro.astro` 781→638 行，`arcaea-intro.css` 1071→940 行。
  - `MainGridLayout.astro` 的防闪烁脚本不再硬编码存储键，改为 `define:vars` 读取配置。
- 全局挂载按配置开关：`WalineManager` 仅在 `commentConfig.type === "waline"` 时挂载（此前评论关闭仍全站注入 Waline 样式）；`SakuraEffect` 仅在开启或可切换时挂载；`SpineModel` 仅在启用时挂载。
- 删除死代码与资源：`ChangelogManager.astro`（对应页面早已删除）、`BackgroundPlayer.astro`、`DisplaySettings.svelte`、`LayoutSwitchButton.svelte`、`WallpaperSwitch.svelte`、`MonthlyExperiment.svelte`、`pages/bangumi/*`、`sakura-manager.ts`、`language-utils.ts`、`photoswipe.css`、`scrollbar.css`、`widget-responsive.css`；GPT 头像贴纸残留样式与拖拽分支、`public/images/home-stickers/`；未使用的 `introCharacter` 配置与 `intro-catgirl.png`；一次性脚本 `personalize-images.mjs`、`quarantine-bad-posts.mjs`；`setting-utils.ts` 两段不可达旧分支、`WelcomeToast` 未使用函数。
- `probe-friends.ts` 登记为 `npm run probe-friends`。
- 验证：`npm run check` 189 files，0 errors / 0 warnings / 1 hint；`npm run build` 59 图标、202 条 LQIP、29 页通过；浏览器冒烟（开场、快门进站、贴纸拖拽、设置面板、跨页返回不重播）0 报错。
- 未处理（需联网或产品决策）：疑似未直接引用的依赖 `@astrojs/compiler-rs`、`@astrojs/markdown-satteri`、`satteri`、`@napi-rs/wasm-runtime`、`wrangler`；超大单文件页面（`posts/[...slug].astro` ~7000 行、`analytics.astro` ~4000 行等）的拆分。

## 2026-12-09｜开场字幕改为《樱之诗》开篇《春与修罗·序》三句中日双语诗句

- 目标：将首页 Arcaea 竖幅镜头缓降途中的三段自拟英文/中文文案，替换为《樱之诗》（サクラノ詩）开篇引用宫泽贤治《春与修罗·序》的经典前三句中日双语诗句，并改用《樱之诗》文学气质的明朝体/宋体错落排版。
- 实际改动：
  - 更新 `src/config/homePortfolioIntro.ts` 中 `IntroStanza`（`zh` / `ja`）与 `stanzas`，采用《春与修罗·序》前三句：
    1. `名为「我」的现象` / `わたくしといふ現象は`
    2. `是被假定的有机交流电灯的` / `仮定された有機交流電燈の`
    3. `一盏青色的照明` / `ひとつの青い照明です`
  - 更新 `src/components/features/ArcaeaIntro.astro` 与 `src/styles/arcaea-intro.css`：移除原先硬朗的工业等宽字体与半透明黑底方框衬条（`.arc-stanza-streak`），改为带 `lang="zh-CN"` / `lang="ja"` 字形特化的宋体与日文明朝体阶梯错落排版、左侧 1px「青色照明」微光丝线及无边框羽化暗雾衬底，并将下移与诗句停留时长微调至约 5.65s 以留出舒展阅读节奏。
- 关键文件：`src/config/homePortfolioIntro.ts`、`src/components/features/ArcaeaIntro.astro`、`src/styles/arcaea-intro.css`。
- 验证命令及结果：
  - `npm run check`：193 files，0 errors、0 warnings、4 hints。
  - `npm run build`：60/60 图标、213 条 LQIP、29 个静态页面及 Pagefind 搜索索引构建通过。
  - 浏览器实测（`http://localhost:4325`，桌面 `1440×900` & 移动 `390×844`）：三句《春与修罗·序》中日双语诗句在暗色（`ETERNAL` 破碎星穹）与亮色云层（`LUMINOUS` 光之圣堂）下均单行清晰、无黑底方框感，白光绽放衔接 `Hakuoki` 头像主体与双翼快门进站流畅，控制台 0 报错。

## 2026-12-09｜复刻 Arcaea 游戏开场演出（竖幅缓降 + 双语序诗 + 白光头像主体 + 双翼快门）

- 目标：对照《Arcaea》游戏冷启动开场录屏，采用 Arcaea Wiki 官方纯净超长竖幅全景背景，完整实现「背景从高空缓缓下移 → 三段双语序诗依次浮现并淡出 → 白光绽放显现个人主页主体（头像、名称、简介铭牌）→ 点击触发双翼斜切快门（Shutter）开门进入主页」。
- 实际改动：
  - 从 Arcaea Wiki（`Menu_Backgrounds`）获取三张无文字无角色的纯净竖幅全景原画，优化为高清 WebP 存入 `public/assets/images/arcaea/`（`wbg-lost-world.webp`、`wbg-final-verdict.webp`、`wbg-luminous-sky.webp`），并在 `sources.json` 记录原始文件名、直链与 `© lowiro` 版权说明。
  - 重构 `src/config/homePortfolioIntro.ts`（`hakuoki.arcaea-opening.*`）、`src/components/features/ArcaeaIntro.astro` 与 `src/styles/arcaea-intro.css`：
    1. 竖幅全景层（`225svh` / 移动端 `172svh`）通过 GPU 合成层 `translate3d` 从顶部星空/高塔平滑下移至底部圣堂/水面（约 5.15s），搭配反向缓升晶尘微粒；
    2. 下移途中左中依次浮现三段带水平流光衬条的双语序诗（0.7s / 1.8s / 2.9s），在落定前（4.3s ~ 4.9s）整体柔和淡出；
    3. 镜头落定瞬间（4.9s）绽放纯净白光，浮现个人主页主体毛玻璃卡片（旋转星轨头像框、双端菱形底线 `Hakuoki` 徽标、副标题、简介、模块标签与 `TAP TO ENTER` 菱形按钮）；
    4. 支持下移途中提前点击屏幕直达白光与头像主体定格态；在主体出现后点击卡片或任意空白处，绽放双菱形冲击波并执行两拍式 `(56%→50%→44%)` 双翼斜切机械快门合拢锁扣→背后切换真实主页与顶栏→双翼弹开进站。
  - 保留顶栏与显示设置面板的三套竖幅场景实时切换（`ETERNAL` 破碎星穹 / `VERDICT` 倒悬终章 / `LUMINOUS` 光之圣堂）以及 Motion Lab（`/?intro=lab`，支持 `0.25x / 0.5x / 1x` 慢放、直达主体与快门开门单独预览）。
- 关键文件：`public/assets/images/arcaea/`、`src/config/homePortfolioIntro.ts`、`src/components/features/ArcaeaIntro.astro`、`src/styles/arcaea-intro.css`、`src/layouts/MainGridLayout.astro`。
- 验证命令及结果：
  - `npm run check`：193 files，0 errors、0 warnings、4 hints。
  - `npm run build`：60/60 图标生成成功，`lqips.json` 新增 3 条竖幅全景记录（共 213 条），29 个静态页面与 Pagefind 搜索索引构建通过。
  - 浏览器交互验证：桌面端（`1440×900`）头像主体居中定格、点击卡片双翼快门开门揭示顶栏与主页，以及移动端（`390×844`）下移途中点击快进定格与无溢出检查均已跑通（浏览器子代理在最后一步总结前触发 `flash` 模型 429 配额上限停止）。

## 2026-12-09｜改版为 Arcaea 记忆棱镜开幕与双翼斜切快门转场（已升级为竖幅缓降游戏开场版）

- 目标：将首页开幕界面由明日方舟活动风格重制为《Arcaea》（韵律源点）标题开幕与双翼斜切快门（Shutter）进入风格，并彻底移除非 Arcaea 的黑猫女孩立绘遮挡，直接呈现主壁纸中光（Hikari，`Story_0-3_cg`）原画与记忆玻璃碎片穹顶。
- 实际改动：
  - 新建 `src/components/features/ArcaeaIntro.astro` 与 `src/styles/arcaea-intro.css`，移除 `ArknightsIntro.astro` 与 `arknights-intro.css`。
  - 去除前景黑猫立绘层与重度模糊遮罩，保留 `main-wallpaper.jpg`（`Story_0-3_cg`）清晰原画；周围环绕 8 枚修长三角/菱形折射记忆玻璃碎片（带青/粉虹彩色散边缘、内部错位壁纸折射与鼠标 3D 倾角视差）及中心多切面双菱形星盘。
  - 实现音游式宽字距对焦标题入场（`letter-spacing: 0.38em -> 0.16em` + 模糊收拢）、全屏任意处 `Tap to Start` 点击双菱形冲击波涟漪，以及标志性两拍式 `(56%→50%→44%)` 双翼斜切机械快门转场（快门合拢并在中心菱形锁扣闪光 → 快门背后零闪烁切换并解锁真实主页与顶栏 → 双翼快门向两侧弹开揭示主页）。
  - 支持「光 · 纯白（LIGHT）」「对立 · 幽紫（CONFLICT）」「星穹 · 冰镜（AETHER）」三套色调在开幕顶栏、显示设置面板及 Motion Lab（`/?intro=lab`）中实时切换，支持 `0.25x / 0.5x / 1x` 全局慢放与快门转场单独预览。
  - 同步更新 `src/config/homePortfolioIntro.ts`（`hakuoki.arcaea-intro.*`）、`MainGridLayout.astro`、`DisplaySettingsIntegrated.svelte`、`README.md`、`docs/个人内容修改指南.md` 与 `src/data/blog-changelog.ts`（V0.3.0）。
- 关键文件：`src/config/homePortfolioIntro.ts`、`src/components/features/ArcaeaIntro.astro`、`src/styles/arcaea-intro.css`、`src/layouts/MainGridLayout.astro`、`src/components/controls/DisplaySettingsIntegrated.svelte`。
- 验证命令及结果：
  - `npm run check`：193 files，0 errors、0 warnings、4 hints。
  - `npm run build`：60/60 图标生成成功，29 个静态页面及 Pagefind 搜索索引构建通过。
  - 浏览器实测（`http://localhost:4323`，桌面 `1440×900` & 移动 `390×844`）：确认无黑猫立绘遮挡、主标题单行居中、3D 碎片视差、LIGHT/CONFLICT/AETHER 切换、Motion Lab 慢放、点击 `TAP TO START` 双翼快门合拢/弹开进站及显示设置面板重播全部通过，控制台 0 报错。

## 2026-12-09｜明日方舟活动风格开场大厅与上游残留清理（已被 Arcaea 版替换）

- 目标：打造参考《明日方舟》现代活动（如《直到大地变成一颗酸橙》）的首页开场大厅与 UI 动效学习实验室（Motion Lab），并同步清理上游模板残留文件。
- 实际改动：
  - 新建 `src/components/features/ArknightsIntro.astro` 与 `src/styles/arknights-intro.css`，替换原 `HomePortfolioIntro.astro`。保留 `#home-portfolio-intro` 与 `home-portfolio-intro-complete` / `home-portfolio-intro-settings-change` 事件契约，与顶栏 WAAPI 揭示及 `HomeWallpaperDecor` 无缝衔接。
  - 实现三阶段入场编排（SVG 网格描边 → 纸面斜切背板与标题色块擦除 → 立绘斜切入场与卡片错峰滑入）、`requestAnimationFrame` + `lerp` 五层 2.5D 鼠标视差、手帐邮戳/胶带装饰、双层斜切幕布退场转场及 `prefers-reduced-motion` 降级。
  - 内置 Motion Lab 动效实验室（`/?intro=lab` 或顶栏 `LAB` 按钮），支持 `0.25x / 0.5x / 1x` 全局慢放（CSS `--ak-t` 变量统一驱动）、入场/退场单步重播、三套配色预设（雪原霞光 / 酸橙公路 / 银雪终端）切换与实时阶段/视差读数。
  - 在 `MainGridLayout.astro` 挂载开场组件并更新 `hakuoki.arknights-intro.*` 防闪烁脚本；在 `DisplaySettingsIntegrated.svelte` 偏好页接入「首页活动开场」控制区，清理未使用的旧角色/横幅函数。
  - 清理上游残留：删除 `src/pages/changelog.astro`、`src/data/notice.html`、`src/components/article/GrandmaTimeFilm.svelte` 以及 `public/` 下 `dd5c6845bdaa3bdb252327d236acea31.txt`、`zzty.*`、`index.*`、`monthly-2026-08/`、`in-grandmas-white-hair-i-saw-time/`；清理 `navBarConfig.ts`、`PostCard.astro`、`posts/[...slug].astro`、`friends.astro`、`rss.xml.ts`、`friends-feed.ts` 中的失效引用；同步更新 `README.md`、`docs/个人内容修改指南.md` 与 `src/data/blog-changelog.ts`（V0.3.0）。
- 关键文件：`src/config/homePortfolioIntro.ts`、`src/components/features/ArknightsIntro.astro`、`src/styles/arknights-intro.css`、`src/layouts/MainGridLayout.astro`、`src/components/controls/DisplaySettingsIntegrated.svelte`、`src/data/blog-changelog.ts`。
- 验证命令及结果：
  - `npm run check`：193 files，0 errors、0 warnings、4 hints。
  - `npm run build`：60 个图标全部成功生成，`lqips.json` 自动清理 72 条失效图片记录，成功构建 29 个静态页面及 Pagefind 搜索索引。
  - 浏览器实测（`http://localhost:4322`，桌面 `1440×900` & 移动 `390×844`）：开场入场编排、Motion Lab 慢放与配色切换、斜切退场与顶栏揭示、显示设置重播、快捷卡片跳转、`/blog-changelog/` V0.3.0、`/friends/` 正常渲染及 `/changelog/` 返回 404 均通过，控制台 0 报错。
- 未完成项：两篇文章正文、关于我、学术履历与作品集真实内容仍待填充；上线前需复核图片/音频使用许可并完成 Git 里程碑提交与部署流水线配置。

## 2026-12-09｜建立开发日志

- 检查现有文档：迁移说明和站点更新数据只记录最初迁移，尚无持续维护的开发日志。
- 新建本文件，整理已完成工作、最近验证和后续事项。
- 确认后续开发使用 `personal-page`。聊天工作目录绑定的切换尝试未成功，不能视为已完成；操作时应显式指定项目路径。
- 本次仅增加文档，未重新运行构建或启动开发服务器。

## 2026-12-04｜猪猪相册与文章封面（历史补录）

- 工具推荐页新增 PigHub，指向 `https://pighub.top/`。
- 从 `BadFish-HSrui/PigHub-DB` 随机下载 20 张猪猪图，放在 `public/gallery/piggy/`。
- 新增「猪猪日常」相册；`sources.json` 保留图片名称、来源和版权提示。
- 两篇占位文章使用 `image: piggy-random`，通过文章 ID 从 20 张图片中固定分配封面，不是每次刷新重抽。
- 当前分配：本科生生存指南为「肥瘦相间」，电脑入门指南为「猪睡觉」。
- 猪猪封面采用完整显示模式，避免裁掉文字；封面容器维持统一比例。
- 相关文件：`src/pages/tools.astro`、`src/config/galleryConfig.ts`、`src/utils/image-utils.ts`、`src/components/common/CoverImage.astro`、`src/content/posts/`。
- 当时验证：主页、工具页、猪猪相册、两篇文章均返回 HTTP 200；`npm run check` 为 0 errors、0 warnings、5 hints。

## 2026-12-04｜动漫图库与统一封面（历史补录）

- 动漫封面图库补齐 10 张，存放在 `public/gallery/anime-covers/`，保留来源清单。
- `local-random` 根据文章 ID 固定选择动漫封面；图库仍保留，两篇当前文章已改用猪猪封面。
- 文章列表及网格封面统一为 2:1，修正封面高度受文字内容影响的问题。
- 动漫封面按容器裁切；猪猪表情另设完整显示规则；相册保留原图。
- 当时验证：主页 HTTP 200，10 张文件存在；类型检查无错误和警告，存在 5 个提示。

## 更早的个人化工作｜日期未逐项核实

以下为聊天历史回顾，非今天逐项复测：

- 调整导航为文章、我的、友链、朋友圈；移除 Bangumi，使用 B 站追番，UID 为 `33072719`。
- 更换个人壁纸、头像、立绘及涂鸦角色贴纸；头像装饰改用 GPT 元素。
- 移除首次加载动画和背景视频功能；保留个人主页展示内容。
- 整理个人配置与内容修改指南；修改站点文案为「夢の歩みを見上げて」及「拂却他年成雪色，如见白雪如见我」。
- 调整每日一语内容；更换本地音乐及专辑封面，清理原鸣潮相关音乐和相册素材。
- 个人项目指向 GitHub 小工具，推荐数智文献处理平台；工具区改为「一些工具推荐」，介绍为「喵喵喵」。
- 两篇文章标题改为「呢喃史院本科生生存指南」和「我终于学会了用电脑（面向电脑新人的数字技术指南）」，正文仍是占位。

## 2026-09-28｜Aemeath 迁移

- 基于 Aemeath 提交 `376af918eb2cd8a15c3acf1c993654700ae6ce82` 迁移，保留原版组件并接入 React。
- 新增作品与学术履历入口，替换站点身份，禁用或清空原作者账号服务。
- 原迁移文档记载：构建成功，生成 29 个页面；类型检查为 0 错误、0 警告、4 个提示，并完成桌面与移动端交互验证。
- 以上是当时结果，不代表当前页面数量或依赖审计状态。迁移说明中关于开屏、视频等描述已被后续需求覆盖。

## 待办与注意事项

- 补写两篇文章正文，完善个人简介、学术简历和作品内容。
- 上线前核对图片、表情和音乐的使用许可，保留来源；公开仓库不等于素材授权。
- 评估留言板开关（当前 `siteConfig.pages.guestbook: true` 而 `commentConfig.type: "none"`）。
- 下一次发布前重新运行类型检查、完整构建以及桌面/移动端检查；本日志不代表已部署上线。
- 当前工作树有大量历史未提交改动，勿重置、覆盖或批量清理；待确认后整理里程碑提交与 GitHub Pages / Cloudflare 自动部署。

## 后续记录格式

每次开发结束追加：日期、目标、实际改动、关键文件、验证命令及结果、未完成项。
未执行的验证明确标注；历史补录、计划和已完成工作分开记录。

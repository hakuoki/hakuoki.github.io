# Hakuoki 的个人主页

基于 [Aemeath](https://github.com/Jarvis0227/Aemeath) 定制，参考版本 `376af918eb2cd8a15c3acf1c993654700ae6ce82`。保留 Astro + Svelte 的主题、壁纸与布局交互，配有 Arcaea 风格开场、双语序诗和双翼快门转场，并接入 React + TypeScript + Tailwind。

[访问主页](https://hakuoki.github.io/) · [重播开场](https://hakuoki.github.io/?intro=1)

源码在 `source` 分支。运行检查与构建后，将 `dist/` 的内容（含 `.nojekyll`）发布到 `main` 根目录。图片和音乐不随代码的 MIT 许可授权。

## 开发

Node.js >= 22.12。运行 `npm install` 后使用 `npm run dev -- --background`，浏览器访问终端输出的本机地址。`npm run astro -- dev stop` 停止后台服务器。

- `npm run check`：类型与模板检查
- `npm run build`：图标、图片占位、静态页面及 Pagefind 搜索索引
- `npm run preview`：生产构建预览
- `npm run new-post`：创建文章

`.npmrc` 保留上游的依赖解析行为：代码高亮插件的 peer 声明尚未覆盖 Astro 7，实际兼容性以构建结果为准。

## 常改配置

**先看 [个人内容修改指南](docs/个人内容修改指南.md)**：包含个人信息、文章、作品、简历、图片和相册的完整修改步骤。

- `src/config/personalConfig.ts`：常用个人资料统一入口
- `src/data/projects.ts`：作品数据（作品页和关于页共用）
- `src/content/spec/about.md` / `cv.md`：个人介绍和学术简历

- `src/config/siteConfig.ts`：主题色、页面开关等主题配置
- `src/config/profileConfig.ts`：将统一个人配置适配到主题，一般不需修改
- `src/config/backgroundWallpaper.ts`：四种壁纸模式、图库、轮播、横幅
- `src/config/homePortfolioIntro.ts`：开场总开关、全景背景、双语序诗与头像文案；访问 `/?intro=1` 重播。
- `src/config/sidebarConfig.ts`：左右侧栏组件开关与顺序
- `src/config/navBarConfig.ts`：导航菜单
- `src/content/posts/`：Markdown / MDX 文章
- `src/components/react/`：React 扩展组件（作品页已有可运行的筛选示例）

原作者统计、评论、打赏与个人账号已停用或清空。文章是占位示例，Bangumi 已移除，B 站 UID 在统一个人配置填写。部分角色、音乐与图库暂作演示资源。上游许可见 `LICENSE`；迁移说明见 `docs/reference-migration.md`。

上一版自定义设计保存在 Git 提交 `1a8a978`，可随时查看。

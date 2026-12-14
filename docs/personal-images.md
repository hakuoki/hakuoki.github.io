# 个人图片替换（2026-09-28）

- 主壁纸：用户提供 Story_0-3_cg.jpg，保存为 public/assets/images/personal/main-wallpaper.jpg，桌面/手机共用，不再随机切换。
- 头像：用户提供第三张图片，保存为 public/assets/images/personal/avatar.jpg，并生成四种网站图标尺寸。
- 立绘：曾保存为 public/assets/images/personal/intro-catgirl.png 用作开屏角色；2026-12-10 开屏改为 Arcaea 竖幅开场后已不再使用，文件与 `introCharacter` 配置一并移除。
- 曾使用内置 imagegen 尝试两次，提示词核心为“保留完整角色、移除白底、真实透明 alpha、清理边缘、不改变画风”；两次输出均没有 alpha，未用于网站。用户确认后改用一次性本地脚本处理原图（脚本已于 2026-12-10 移除）。
- 新相册：东方 Project、初音未来、Shiratama，各两张。每个相册的 sources.json 记录网络来源和署名，页面展示来源链接；授权未核实，暂作本地预览，公开发布前需确认。
- 原流萤和加密示例相册从配置移除，素材文件保留，可恢复。鸣潮相册保留。
- 下载不完整文件移至 /private/tmp/hakuoki-incomplete-images，未进入相册。

所有用户原始文件均未修改。网络图片不适用本站文章的 CC 许可。

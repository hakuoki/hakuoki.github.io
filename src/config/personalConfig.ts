import type { ProfileConfig } from "@/types/profileConfig";

/** 常用个人配置入口。只修改这里的值，不必改页面组件。 */
export const personalConfig = {
	name: "Hakuoki",
	bio: "记录技术与生活，收藏每一次心动。",
	subtitle: "夢の歩みを見上げて",
	description: "Hakuoki 的个人主页，记录技术实践、学术笔记、作品与游戏体验。",
	siteUrl: "https://hakuoki.github.io",
	githubUrl: "https://github.com/hakuoki",
	repository: "hakuoki/hakuoki.github.io",
	avatar: "/assets/images/personal/avatar.jpg",
	wallpaper: "/assets/images/personal/main-wallpaper.jpg",
	bilibiliUid: "33072719", // 填数字 UID 字符串，不是昵称或主页 URL。
	announcement: "👋🏻 Hi，我是 Hakuoki，欢迎来到我的个人主页！这里记录技术、作品、游戏与生活。网站正在建设，当前文章和图片为示例占位。",
	interests: ["技术", "研究", "开源", "动画", "游戏"],
	stack: ["React", "TypeScript", "Astro", "Svelte", "Tailwind CSS"],
};

/** 首页和侧栏的社交链接；没有的账号不要填示例地址。 */
export const personalLinks: ProfileConfig["links"] = [
	{ name: "GitHub", icon: "fa7-brands:github", url: personalConfig.githubUrl, showName: false },
];

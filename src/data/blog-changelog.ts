export type BlogChangelogTone = "blue" | "mint" | "gold" | "violet";
export type BlogChangelogEntry = {
	date: string;
	version: string;
	displayDate: string;
	kind: string;
	title: string;
	summary: string;
	details: string[];
	tags: string[];
	tone: BlogChangelogTone;
};
export const blogChangelogEntries: BlogChangelogEntry[] = [
	{
		date: "2026-12-09",
		version: "V0.3.0",
		displayDate: "2026 年 12 月 9 日",
		kind: "视觉与动效",
		title: "Arcaea 游戏开场演出与双翼斜切快门进站上线",
		summary:
			"复刻《Arcaea》游戏启动开场演出：竖幅全景背景从高空缓缓下移、三段双语序诗依次浮现淡出、白光绽放浮现主页头像主体，点击后触发双翼斜切快门开门进入主页。",
		details: [
			"接入「破碎星穹」「倒悬终章」「光之圣堂」三套竖幅全景开场场景，可在顶栏与显示设置实时切换。",
			"完整串联镜头下移、序诗渐显淡出、白光衔接头像主体卡片以及 (56%→44%) 双翼机械快门合拢/弹开转场。",
			"内置 Motion Lab 动效实验室（/?intro=lab），支持 0.25x / 0.5x / 1x 慢放、直达主体与快门转场单独预览。",
		],
		tags: ["Arcaea Opening", "UI Motion", "Astro"],
		tone: "violet",
	},
	{
		date: "2026-12-04",
		version: "V0.2.0",
		displayDate: "2026 年 12 月 4 日",
		kind: "内容与图库",
		title: "新增猪猪日常相册与统一比例封面",
		summary:
			"补充猪猪日常与动漫封面相册，统一文章卡片 2:1 封面布局，并整理个人文献工具推荐。",
		details: [
			"新增「猪猪日常」20 张表情相册与「动漫封面集」10 张封面图库，保留来源署名说明。",
			"工具推荐页整理本人文献处理项目与 PigHub 等常用工具。",
		],
		tags: ["相册", "封面布局", "工具推荐"],
		tone: "gold",
	},
	{
		date: "2026-09-28",
		version: "V0.1.0",
		displayDate: "2026 年 9 月 28 日",
		kind: "框架搭建",
		title: "迁移 Aemeath 原版组件",
		summary: "以 Aemeath 为基底，保留主题与交互组件，接入 React 扩展能力。",
		details: [
			"保留主题面板、壁纸模式、侧栏与文章布局。",
			"接入 React，增加作品集与学术履历入口。",
			"更换站点身份，文章与图片暂为示例。",
		],
		tags: ["Astro", "Svelte", "React"],
		tone: "blue",
	},
];

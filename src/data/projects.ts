/** 作品页和关于页共用。kind 自动成为作品页的筛选分类。 */
export type PersonalProject = {
	id: string;
	title: string;
	kind: string;
	description: string;
	tags: string[];
	href?: string; // 可省略；外部链接使用完整 https:// 地址。
};

export const projects: PersonalProject[] = [
	{ id: "homepage", title: "个人主页", kind: "网站", description: "基于 Aemeath，保留原版主题与交互组件，持续定制中。", tags: ["Astro", "Svelte", "React"], href: "/" },
	{ id: "notes", title: "技术笔记（待整理）", kind: "内容", description: "源码解读、优秀方案和有趣的技术实践。", tags: ["技术", "写作"] },
];

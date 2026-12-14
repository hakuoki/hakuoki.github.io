import { personalConfig } from "./personalConfig";

/**
 * 首页「Arcaea 游戏开场演出 & 双翼快门进站」配置。
 *
 * 完整复刻《Arcaea》游戏冷启动开场原理：
 *   1. 竖长全景背景从高空缓缓下移（Camera Descent）
 *   2. 下移途中左侧依次浮现三句《春与修罗·序》日中诗句，落定前柔和淡出
 *   3. 镜头落定于底部圣堂时白光绽放，浮现主页主体（头像、站点名、副标题）
 *   4. 点击主页主体（或屏幕任意处）触发双翼斜切机械快门（Shutter）闭合→锁扣→弹开进入主页
 *
 * 可插拔：把 `enabled` 改为 false 即整体卸载（不渲染组件、不输出脚本与样式、设置面板隐藏入口）。
 * 调试：访问 `/?intro=1` 强制重播开场。
 */

export type IntroPresetId = "lost-world" | "final-verdict" | "luminous-sky";

export type IntroPresetSelection = IntroPresetId | "random";

export type IntroStanza = {
	/** 中文诗句（《春与修罗·序》） */
	zh: string;
	/** 日文原句（宮沢賢治『春と修羅』序） */
	ja: string;
};

export type IntroPreset = {
	id: IntroPresetId;
	/** 显示设置面板与顶栏胶囊名称 */
	label: string;
	/** 顶栏简短英文代号 */
	sideTag: string;
	/** Arcaea Wiki 竖幅全景背景路径（1600×2560+） */
	panorama: string;
	/** 舞台初始底色 */
	sky: string;
	/** 主题强调色（菱形饰线、快门发光缝、铭牌高光） */
	accent: string;
	/** 主题辅高光色 */
	highlight: string;
	/** 快门左翼底色 */
	shutterA: string;
	/** 快门右翼底色 */
	shutterB: string;
	/** 快门接缝饰线色 */
	shutterTrim: string;
	/** 主页主体毛玻璃卡片底色 */
	cardBg: string;
	/** 主页主体文字主色 */
	cardInk: string;
};

export const homePortfolioIntroSettings = {
	/** 模块总开关：false 时首页不挂载开场组件 */
	enabled: true,
	enabledStorageKey: "hakuoki.arcaea-opening.enabled.v1",
	seenSessionKey: "hakuoki.arcaea-opening.seen.v1",
	presetStorageKey: "hakuoki.arcaea-opening.preset.v2",
	lastPresetSessionKey: "hakuoki.arcaea-opening.last-preset.v1",
	defaultEnabled: true,
	defaultPresetId: "random" as IntroPresetSelection,
	/** 主体出现后无操作自动开门进站的等待毫秒数；0 表示停留等待点击。 */
	autoEnterMs: 0,
	/** 镜头下移途中依次浮现的三句中日双语序诗（致敬《樱之诗》开篇引用宫泽贤治《春与修罗·序》） */
	stanzas: [
		{
			zh: "名为「我」的现象",
			ja: "わたくしといふ現象は",
		},
		{
			zh: "是被假定的有机交流电灯的",
			ja: "仮定された有機交流電燈の",
		},
		{
			zh: "一盏青色的照明",
			ja: "ひとつの青い照明です",
		},
	] satisfies IntroStanza[],
	/** 镜头落定、白光绽放后出现的主页主体（头像、名称、副标题与点击引导） */
	heroSubject: {
		avatar: personalConfig.avatar,
		name: personalConfig.name,
		subtitle: personalConfig.subtitle,
		tapPrompt: "TAP TO ENTER",
	},
	presets: [
		{
			id: "lost-world",
			label: "破碎星穹",
			sideTag: "ETERNAL",
			panorama: "/assets/images/arcaea/wbg-lost-world.webp",
			sky: "#172042",
			accent: "#6e86e8",
			highlight: "#7fd6f5",
			shutterA: "#eef2fb",
			shutterB: "#dce4f6",
			shutterTrim: "#798ce8",
			cardBg: "rgba(246, 249, 255, 0.74)",
			cardInk: "#1e253d",
		},
		{
			id: "final-verdict",
			label: "倒悬终章",
			sideTag: "VERDICT",
			panorama: "/assets/images/arcaea/wbg-final-verdict.webp",
			sky: "#111322",
			accent: "#6da9e4",
			highlight: "#c69cf4",
			shutterA: "#181829",
			shutterB: "#10101d",
			shutterTrim: "#7db5ec",
			cardBg: "rgba(22, 23, 39, 0.72)",
			cardInk: "#f3f4fb",
		},
		{
			id: "luminous-sky",
			label: "光之圣堂",
			sideTag: "LUMINOUS",
			panorama: "/assets/images/arcaea/wbg-luminous-sky.webp",
			sky: "#f4eef3",
			accent: "#8f7ae0",
			highlight: "#f0a9c8",
			shutterA: "#f5f2f9",
			shutterB: "#e6e0f2",
			shutterTrim: "#9985e3",
			cardBg: "rgba(250, 248, 254, 0.76)",
			cardInk: "#25213a",
		},
	] satisfies IntroPreset[],
};

export const homePortfolioIntroPresetIds: readonly string[] =
	homePortfolioIntroSettings.presets.map((preset) => preset.id);

import type { ProfileConfig } from "../types/profileConfig";
import { personalConfig, personalLinks } from "./personalConfig";
// 个人信息在 personalConfig.ts 编辑；此文件只负责适配主题。
export const profileConfig: ProfileConfig = {
 avatar: personalConfig.avatar,
 name: personalConfig.name,
 bio: personalConfig.bio,
 links: personalLinks,
};
